import { Resend } from "resend";
import { NextResponse } from "next/server";
import { PROFILE } from "@/lib/data";
import { escapeHtml, validateContactPayload } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;

const ipBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable.");
    return NextResponse.json(
      { error: "Email service is not configured yet. Please email me directly." },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a few minutes or email me directly." },
      { status: 429 }
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const result = validateContactPayload(parsedBody);
  if (!result.ok || !result.data) {
    return NextResponse.json(
      { error: result.error || "Invalid form data." },
      { status: 400 }
    );
  }

  if (result.data.isBot) {
    return NextResponse.json({ success: true });
  }

  const { email, subject, body } = result.data;
  const recipient = process.env.CONTACT_TO_EMAIL || PROFILE.email;
  const fromAddress =
    process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeBody = escapeHtml(body).replaceAll("\n", "<br />");

  try {
    const resend = new Resend(apiKey);
    const response = await resend.emails.send({
      from: fromAddress,
      to: [recipient],
      replyTo: email,
      subject: `Portfolio Message: ${subject}`,
      text: `From: ${email}\nSubject: ${subject}\n\n${body}`,
      html: `
        <div style="font-family: Georgia, 'Times New Roman', serif; max-width: 600px; margin: 0 auto; background: #f4f1ea; color: #1c1a16; border: 1px solid #ddd6c8; border-radius: 10px; overflow: hidden;">
          <div style="padding: 20px 24px; background: #0e0f12; color: #ece7dc; border-bottom: 2px solid #e8b64c;">
            <div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #e8b64c; font-family: ui-monospace, monospace;">New Transmission</div>
            <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 500;">${safeSubject}</h2>
          </div>
          <div style="padding: 24px;">
            <p style="margin: 0 0 16px; font-size: 14px; color: #5e584e;">
              From: <a href="mailto:${safeEmail}" style="color: #1c1a16; text-decoration: underline;">${safeEmail}</a>
            </p>
            <div style="background: #ffffff; border: 1px solid #ddd6c8; border-radius: 8px; padding: 16px; font-size: 15px; line-height: 1.65; color: #1c1a16;">
              ${safeBody}
            </div>
          </div>
        </div>
      `,
    });

    if (response.error) {
      console.error("Resend API Error:", response.error);
      return NextResponse.json(
        { error: "Unable to send your message right now. Please email me directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, id: response.data?.id });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      { error: "Something went wrong while sending your message. Please try again." },
      { status: 500 }
    );
  }
}
