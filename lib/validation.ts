export const MAX_EMAIL_LENGTH = 254;
export const MAX_SUBJECT_LENGTH = 140;
export const MAX_BODY_LENGTH = 3000;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return value.length <= MAX_EMAIL_LENGTH && EMAIL_REGEX.test(value);
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export interface ContactPayload {
  email: string;
  subject: string;
  body: string;
  website?: string; // honeypot
}

export interface ValidationResult {
  ok: boolean;
  error?: string;
  data?: {
    email: string;
    subject: string;
    body: string;
    isBot: boolean;
  };
}

export function validateContactPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const input = raw as Partial<ContactPayload>;
  const website = typeof input.website === "string" ? input.website.trim() : "";
  if (website.length > 0) {
    // Honeypot triggered — pretend success without sending email
    return {
      ok: true,
      data: { email: "", subject: "", body: "", isBot: true },
    };
  }

  const email = typeof input.email === "string" ? input.email.trim() : "";
  const subject = typeof input.subject === "string" ? input.subject.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";

  if (!email || !subject || !body) {
    return { ok: false, error: "Please fill in your email, subject, and message." };
  }
  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (subject.length > MAX_SUBJECT_LENGTH) {
    return { ok: false, error: `Subject must be ${MAX_SUBJECT_LENGTH} characters or fewer.` };
  }
  if (body.length > MAX_BODY_LENGTH) {
    return { ok: false, error: `Message must be ${MAX_BODY_LENGTH} characters or fewer.` };
  }

  return {
    ok: true,
    data: { email, subject, body, isBot: false },
  };
}
