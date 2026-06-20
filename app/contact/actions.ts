"use server";

import { sendContactEmail } from "@/lib/mail";

export type ContactFormState = {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<
    Record<"name" | "email" | "subject" | "message", string>
  >;
};

export const initialContactState: ContactFormState = { ok: false, message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Server Action: runs only on the server, so nodemailer + secrets stay safe.
export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  // Honeypot — bots fill hidden fields; humans don't. Silently succeed.
  if (String(formData.get("company") ?? "") !== "") {
    return { ok: true, message: "Thanks! Your message is on its way." };
  }

  const fieldErrors: ContactFormState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  if (!email) fieldErrors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "That email looks off.";
  if (!subject) fieldErrors.subject = "Add a subject.";
  if (!message || message.length < 10)
    fieldErrors.message = "Tell me a little more (10+ characters).";

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors };
  }

  try {
    await sendContactEmail({ name, email, subject, message });
    return { ok: true, message: "Thanks! Your message is on its way." };
  } catch (error) {
    console.error("Contact form send failed:", error);
    return {
      ok: false,
      message:
        "Something went wrong sending your message. Please email me directly.",
    };
  }
}
