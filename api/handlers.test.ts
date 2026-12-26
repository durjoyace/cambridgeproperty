// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { VercelRequest, VercelResponse } from "./_lib/http";

const { send, sql } = vi.hoisted(() => ({ send: vi.fn(), sql: vi.fn() }));
vi.mock("resend", () => ({ Resend: class { emails = { send }; } }));
vi.mock("@neondatabase/serverless", () => ({ neon: () => sql }));

import contact from "./contact";
import newsletter from "./newsletter";
import submit from "./submit";

let ip = 0;

async function post(handler: (req: VercelRequest, res: VercelResponse) => unknown, body: unknown) {
  const res = {
    statusCode: 200,
    setHeader: vi.fn(),
    status(code: number) { this.statusCode = code; return this; },
    json: vi.fn(),
  };
  const req = {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${++ip}` },
    socket: {},
    body,
  };
  await handler(req as unknown as VercelRequest, res as unknown as VercelResponse);
  return res.statusCode;
}

const property = {
  assetType: "Other", unitCount: 4, market: "Boston", state: "MA",
  dealStructure: "Open to Discussion", ownerName: "Example", email: "owner@example.com",
};
const message = { name: "Example", email: "a@example.com", subject: "Q & A", message: "Hello" };

beforeEach(() => {
  send.mockReset().mockResolvedValue({ error: null });
  sql.mockReset().mockResolvedValue([{ inserted: 1 }]);
  process.env.RESEND_API_KEY = "test";
  process.env.NEON_DATABASE_URL = "test";
});

describe("property submission", () => {
  it("escapes asking price and phone in the alert email", async () => {
    const link = '<a href="x">y</a>';
    expect(await post(submit, { ...property, askingPrice: link, phone: link })).toBe(200);
    const html = send.mock.calls[0][0].html;
    expect(html).not.toContain(link);
    expect(html).toContain("&lt;a href=&quot;x&quot;&gt;");
  });

  it("rejects links in fields echoed to the submitter", async () => {
    expect(await post(submit, { ...property, ownerName: "Visit https://spam.example" })).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });
});

describe("honeypot", () => {
  it.each([
    ["submit", submit, property],
    ["contact", contact, message],
    ["newsletter", newsletter, { email: "a@example.com" }],
  ])("drops filled %s requests without side effects", async (_name, handler, body) => {
    expect(await post(handler, { ...body, website: "http://bot.example" })).toBe(200);
    expect(send).not.toHaveBeenCalled();
    expect(sql).not.toHaveBeenCalled();
  });
});

describe("contact", () => {
  it("keeps the subject as plain text", async () => {
    expect(await post(contact, message)).toBe(200);
    expect(send.mock.calls[0][0].subject).toBe("Contact Form: Q & A");
  });

  it("reports a failed delivery", async () => {
    send.mockResolvedValue({ error: { message: "bounced" } });
    expect(await post(contact, message)).toBe(502);
  });
});

describe("newsletter", () => {
  it("stores the address and alerts", async () => {
    expect(await post(newsletter, { email: "a@example.com" })).toBe(200);
    expect(sql).toHaveBeenCalledOnce();
    expect(send).toHaveBeenCalledOnce();
  });
});


describe("delivery after storage", () => {
  it("tries the confirmation even if the partner alert throws", async () => {
    send.mockRejectedValueOnce(new Error("transport down"));
    expect(await post(submit, property)).toBe(200);
    expect(sql).toHaveBeenCalledOnce();
    expect(send).toHaveBeenCalledTimes(2);
    expect(send.mock.calls[1][0].to).toBe(property.email);
  });

  it("keeps a stored property successful when confirmation throws", async () => {
    send.mockResolvedValueOnce({ error: null }).mockRejectedValueOnce(new Error("offline"));
    expect(await post(submit, property)).toBe(200);
    expect(sql).toHaveBeenCalledOnce();
  });

  it("keeps a saved subscription successful when notification throws", async () => {
    send.mockRejectedValueOnce(new Error("offline"));
    expect(await post(newsletter, { email: "a@example.com" })).toBe(200);
  });

  it("does not send another new subscriber alert for an existing address", async () => {
    sql.mockResolvedValueOnce([]);
    expect(await post(newsletter, { email: "a@example.com" })).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it("keeps the saved lead when the notification key is unavailable", async () => {
    delete process.env.RESEND_API_KEY;
    expect(await post(submit, property)).toBe(200);
    expect(sql).toHaveBeenCalledOnce();
    expect(send).not.toHaveBeenCalled();
  });

  it.each([
    ["property", submit, property],
    ["newsletter", newsletter, { email: "a@example.com" }],
  ])("reports a failed %s insert without sending email", async (_name, handler, body) => {
    sql.mockRejectedValueOnce(new Error("not stored"));
    expect(await post(handler, body)).toBe(500);
    expect(send).not.toHaveBeenCalled();
  });
});
