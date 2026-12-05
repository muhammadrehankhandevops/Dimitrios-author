/**
 * Outgoing email through the SMTP2GO HTTP API (no SMTP client needed).
 *
 * Env:
 * - SMTP2GO_API_KEY     "api-..." key from SMTP2GO → Settings → API Keys
 * - CONTACT_FROM_EMAIL  verified sender, e.g. "Dimitrios Laskaris <noreply@example.com>"
 * - CONTACT_TO_EMAIL    recipient(s), comma-separated
 *
 * SMTP2GO answers 200 even when delivery fails, so `data.failed` is checked too.
 */

const ENDPOINT = "https://api.smtp2go.com/v3/email/send";

export type MailConfig = {
  apiKey: string;
  from: string;
  to: string[];
};

export function mailConfig(): MailConfig | null {
  const apiKey = process.env.SMTP2GO_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = (process.env.CONTACT_TO_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!apiKey || !from || to.length === 0) return null;
  return { apiKey, from, to };
}

type Smtp2goResponse = {
  request_id?: string;
  data?: {
    succeeded?: number;
    failed?: number;
    failures?: unknown[];
    email_id?: string;
    error?: string;
    error_code?: string;
  };
  error?: string;
  error_code?: string;
};

export async function sendMail(
  config: MailConfig,
  message: { subject: string; text: string; html: string; replyTo?: string },
): Promise<{ emailId?: string }> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Smtp2go-Api-Key": config.apiKey,
    },
    body: JSON.stringify({
      sender: config.from,
      to: config.to,
      subject: message.subject,
      text_body: message.text,
      html_body: message.html,
      ...(message.replyTo
        ? { custom_headers: [{ header: "Reply-To", value: message.replyTo }] }
        : {}),
    }),
    signal: AbortSignal.timeout(15_000),
  });

  const body = (await res.json().catch(() => ({}))) as Smtp2goResponse;
  const error = body.data?.error ?? body.error;
  if (!res.ok || error) {
    throw new Error(
      `SMTP2GO ${res.status}: ${error ?? "request failed"}${body.data?.error_code || body.error_code ? ` (${body.data?.error_code ?? body.error_code})` : ""}`,
    );
  }
  if ((body.data?.failed ?? 0) > 0 || (body.data?.succeeded ?? 0) < 1) {
    throw new Error(`SMTP2GO did not accept the message: ${JSON.stringify(body.data?.failures ?? body)}`);
  }
  return { emailId: body.data?.email_id };
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
