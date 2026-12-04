import { NextResponse } from "next/server";

type Payload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Payload | null;
  const firstName = body?.firstName?.trim() ?? "";
  const lastName = body?.lastName?.trim() ?? "";
  const email = body?.email?.trim() ?? "";
  const subject = body?.subject?.trim() ?? "";
  const message = body?.message?.trim() ?? "";

  if (!firstName || !EMAIL.test(email) || !message) {
    return NextResponse.json(
      { ok: false, error: "Please add your name, a valid email address and a message." },
      { status: 400 },
    );
  }

  // TODO: deliver the message (e.g. Resend, Nodemailer or a CRM webhook).
  // Until then it is only logged on the server.
  console.log("Contact message", { firstName, lastName, email, subject, message });

  return NextResponse.json({ ok: true });
}
