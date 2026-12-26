import type { VercelRequest, VercelResponse } from "./_lib/http.js";
import { neon } from "@neondatabase/serverless";
import { notifyAfterSave } from "./_lib/notify.js";
import { z } from "zod";
import { escapeHtml, guardPublicPost, isHoneypotHit, requireEnv } from "./_lib/security.js";

const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Valid email is required").max(254),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!guardPublicPost(req, res, { route: "newsletter", limit: 10 })) return;
  if (isHoneypotHit(req.body)) return res.status(200).json({ success: true });

  const parsed = newsletterSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Valid email is required" });
  }

  const { email } = parsed.data;

  try {
    const sql = neon(requireEnv("NEON_DATABASE_URL"));

    // Upsert — don't fail on duplicates
    const inserted = await sql`
      INSERT INTO newsletter_subscribers (email)
      VALUES (${email})
      ON CONFLICT (email) DO NOTHING
      RETURNING 1 AS inserted
    `;
    if (!inserted.length) return res.status(200).json({ success: true });

    // Notify principals
    await notifyAfterSave("newsletter alert", {
      from: "Thane & Reeve <notifications@thaneandreeve.com>",
      to: process.env.NOTIFICATION_EMAIL || "acquisitions@thaneandreeve.com",
      subject: `New Newsletter Subscriber: ${email}`,
      html: `<p>New newsletter subscriber: <strong>${escapeHtml(email)}</strong></p><p>Subscribed at ${new Date().toISOString()}</p>`,
    });

    return res.status(200).json({ success: true });
  } catch {
    console.error("Newsletter signup error");
    return res.status(500).json({ error: "Internal server error" });
  }
}
