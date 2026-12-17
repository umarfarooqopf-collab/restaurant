import "server-only";
import { siteConfig } from "@/config/site";

type SendInput = {
  subject: string;
  text: string;
  replyTo?: string;
};

export type SendResult = { ok: true } | { ok: false; error: string };

/**
 * Sends a notification email to the restaurant via the Resend API.
 * Settings come from .env (see .env.example):
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 *
 * In development, if RESEND_API_KEY is missing the message is printed
 * to the terminal instead so forms can be tested without an account.
 */
export async function sendEmail({ subject, text, replyTo }: SendInput): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[email:dev] RESEND_API_KEY or CONTACT_TO_EMAIL not set — not sent.\nSubject: ${subject}\n${text}\n`);
      return { ok: true };
    }
    console.error("[email] RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return { ok: false, error: "The form isn't set up yet. Please contact us by phone or email." };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error("[email] Resend error", res.status, await res.text());
      return { ok: false, error: "Sorry, we couldn't send your message. Please try again or call us." };
    }
    return { ok: true };
  } catch (err) {
    console.error("[email] Network error", err);
    return { ok: false, error: "Sorry, we couldn't send your message. Please try again or call us." };
  }
}
