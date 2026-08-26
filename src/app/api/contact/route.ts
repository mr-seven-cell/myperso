import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, subject, message } = payload;

  if (
    !isNonEmptyString(name) ||
    !isNonEmptyString(email) ||
    !isNonEmptyString(subject) ||
    !isNonEmptyString(message) ||
    !isValidEmail(email) ||
    message.trim().length < 10
  ) {
    return NextResponse.json(
      { error: "Please provide a valid name, email, subject and message." },
      { status: 422 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet. Set RESEND_API_KEY to enable it.",
      },
      { status: 503 }
    );
  }

  const to = process.env.CONTACT_TO_EMAIL ?? "hello@myperso.site";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "MYPERSO Contact <onboarding@resend.dev>",
        to,
        reply_to: email.trim(),
        subject: `[MYPERSO] ${subject.trim()} — ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend responded with ${res.status}`);
    }
  } catch {
    return NextResponse.json(
      { error: "Message could not be delivered right now. Please try again later." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
