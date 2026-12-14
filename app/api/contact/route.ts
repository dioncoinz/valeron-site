import { NextResponse } from "next/server";
import { Resend } from "resend";
import { resolveDemoInterest } from "@/lib/demo-interest";
import { validSubmissionKey } from "@/lib/enquiry-contract";

export const runtime = "nodejs";

type Payload = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  message: string;
  website?: string; // honeypot
  interest?: string;
  submissionKey?: string;
};

function isEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    if (raw.length > 20000) return NextResponse.json({ ok: false, error: "Enquiry is too long." }, { status: 413 });
    const body = JSON.parse(raw) as Payload;
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Invalid payload");
    for (const field of ["name", "company", "email", "phone", "message", "website", "interest", "submissionKey"] as const) {
      if (body[field] !== undefined && typeof body[field] !== "string") throw new Error("Invalid field");
    }

    // Honeypot: if filled, silently succeed (likely bot)
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, accepted: false });
    }

    const name = (body.name || "").trim();
    const company = (body.company || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const message = (body.message || "").trim();
    const interest = resolveDemoInterest(body.interest);

    if (!name || !email || (!message && !interest)) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    if (!isEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Invalid email address." },
        { status: 400 }
      );
    }

    if (name.length > 200 || company.length > 200 || email.length > 320 || phone.length > 80 || message.length > 10000) {
      return NextResponse.json({ ok: false, error: "Enquiry is too long." }, { status: 400 });
    }
    if (!validSubmissionKey(body.submissionKey)) {
      return NextResponse.json({ ok: false, error: "This enquiry attempt has expired. Please reload the page before trying again." }, { status: 400 });
    }
    // Prevent preview/development credentials from delivering test email. Tests
    // exercise the handler with a mocked provider and explicit production env.
    if (process.env.VERCEL_ENV !== "production") {
      return NextResponse.json({ ok: false, error: "Enquiry delivery is disabled in this environment." }, { status: 503 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!resendKey || !toEmail || !fromEmail) {
      return NextResponse.json(
        { ok: false, error: "Server is not configured (missing env vars)." },
        { status: 500 }
      );
    }

    const resend = new Resend(resendKey);

    const subject = `Valeron enquiry — ${name}${company ? ` (${company})` : ""}`;

    const text = [
      `New enquiry from Valeron website`,
      ``,
      `Name: ${name}`,
      `Company: ${company || "-"}`,
      `Email: ${email}`,
      `Phone: ${phone || "-"}`,
      ...(interest ? [`Solution interest: ${interest.label}`, `Source page: ${interest.sourcePath}`] : []),
      ``,
      `Message:`,
      message || `${interest?.label ?? "Demo"} requested; no additional details provided.`,
      ``,
      `---`,
      `Reply directly to: ${email}`,
    ].join("\n");

    let delivery;
    try {
      delivery = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject,
        text,
      }, { idempotencyKey: `valeron-enquiry/${body.submissionKey}` });
    } catch {
      return NextResponse.json({ ok: false, error: "We could not confirm delivery. Please try again." }, { status: 503 });
    }
    const { data, error } = delivery;

    if (error) {
      return NextResponse.json({ ok: false, error: "We could not confirm delivery. Please try again." }, { status: 503 });
    }

    if (!data?.id) return NextResponse.json({ ok: false, error: "We could not confirm delivery. Please try again." }, { status: 503 });
    return NextResponse.json({ ok: true, accepted: true, receipt: data.id });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
