import { Resend, type CreateEmailOptions } from "resend";
import { requireEnv } from "./security.js";

// Only for notifications after a successful insert. The contact form relies
// on delivery itself and must continue to report failures to the sender.
export async function notifyAfterSave(label: string, message: CreateEmailOptions) {
  try {
    const resend = new Resend(requireEnv("RESEND_API_KEY"));
    const { error } = await resend.emails.send(message);
    if (!error) return;
  } catch {
    // Treat transport failures like provider rejections. Don't log the payload.
  }
  console.error("Notification failed after storage:", label);
}
