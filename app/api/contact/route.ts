import { NextResponse } from "next/server";
import { escapeHtml, mailConfig, sendMail } from "@/lib/mail";

/**
 * Contact form. Delivers the message by email through SMTP2GO (`lib/mail.ts`).
 * Without SMTP2GO env vars the message is only logged in development and
 * refused with 503 in production.
 */

type Payload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
  /** Honeypot: hidden field real visitors never fill. */
  company?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Payload | null;
  const firstName = text(body?.firstName, 80);
  const lastName = text(body?.lastName, 80);
  const email = text(body?.email, 120);
  const subject = text(body?.subject, 150);
  const message = text(body?.message, 5000);

  if (!firstName || !EMAIL.test(email) || !message) {
    return NextResponse.json(
      { ok: false, error: "Please add your name, a valid email address and a message." },
      { status: 400 },
    );
  }

  // Bots fill every field; pretend it worked and drop the message.
  if (text(body?.company, 10)) return NextResponse.json({ ok: true });

  const config = mailConfig();
  if (!config) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] SMTP2GO_API_KEY / CONTACT_FROM_EMAIL / CONTACT_TO_EMAIL are not set");
      return NextResponse.json(
        { ok: false, error: "Sorry, messages cannot be sent right now. Please try again later." },
        { status: 503 },
      );
    }
    console.warn("[contact] SMTP2GO not configured; message logged only (development)");
    console.log("Contact message", { firstName, lastName, email, subject, message });
    return NextResponse.json({ ok: true });
  }

  const fullName = [firstName, lastName].filter(Boolean).join(" ");
  const topic = subject || "New message from the website";
  const lines = [
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Subject: ${subject || "(none)"}`,
    "",
    message,
  ];
  const html = `
    <p><strong>Name:</strong> ${escapeHtml(fullName)}<br>
    <strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><br>
    <strong>Subject:</strong> ${escapeHtml(subject || "(none)")}</p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
    <p style="color:#888;font-size:12px">Sent from the contact form on the Dimitrios Laskaris website. Reply to this email to answer ${escapeHtml(firstName)}.</p>
  `;

  try {
    const { emailId } = await sendMail(config, {
      subject: `[Website contact] ${topic} — ${fullName}`,
      text: lines.join("\n"),
      html,
      replyTo: `${fullName} <${email}>`,
    });
    console.log("[contact] delivered", { emailId, from: email });
  } catch (error) {
    console.error("[contact] delivery failed:", error);
    return NextResponse.json(
      { ok: false, error: "Sorry, your message could not be sent right now. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
