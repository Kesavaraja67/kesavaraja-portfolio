import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  // Honeypot rejection: return silent success without dispatching email.
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests. Please wait a few minutes or email directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL || "krkesavaraja67@gmail.com";

  if (!apiKey || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_UNCONFIGURED",
        error: "Email delivery is not configured right now. Please email directly.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const { name, email, need, message } = parsed.data;

  try {
    const sendPromise = resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Project inquiry (${need}) from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, `Need: ${need}`, "", "Message:", message].join(
        "\n"
      ),
    });

    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error("Email request timed out")), 8000);
    });

    const result = await Promise.race([sendPromise, timeoutPromise]);
    if (result.error) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_FAILED",
          error: "Could not send your message right now. Please email directly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_FAILED",
        error: "Could not send your message right now. Please email directly.",
      },
      { status: 503 }
    );
  }
}
