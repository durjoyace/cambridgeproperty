import type { IncomingMessage, ServerResponse } from "node:http";

// Only the Node function helpers used by our handlers.
export interface VercelRequest extends IncomingMessage {
  body: unknown;
}
export interface VercelResponse extends ServerResponse {
  status(code: number): this;
  json(value: unknown): void;
}
