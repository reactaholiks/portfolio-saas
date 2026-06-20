import nodemailer from "nodemailer";

// Server-only email helper. Imported only by the contact Server Action,
// so SMTP credentials never reach the client bundle.

export interface ContactEmailInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function getTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } =
    process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error(
      "Missing SMTP env vars. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in .env.local",
    );
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 587),
    secure: SMTP_SECURE === "true", // true for port 465, false for 587
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendContactEmail(input: ContactEmailInput) {
  const transport = getTransport();

  // SAMPLE recipient — replace CONTACT_TO in .env.local with your inbox.
  const to = process.env.CONTACT_TO ?? process.env.SMTP_USER!;
  const from =
    process.env.CONTACT_FROM ?? `"Portfolio Contact" <${process.env.SMTP_USER}>`;

  await transport.sendMail({
    from,
    to,
    // So you can reply straight to the person who filled in the form.
    replyTo: `"${input.name}" <${input.email}>`,
    subject: `New portfolio enquiry — ${input.subject}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Subject: ${input.subject}`,
      "",
      input.message,
    ].join("\n"),
    html: `
      <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#16140f">
        <h2 style="margin:0 0 16px">New portfolio enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(input.subject)}</p>
        <p style="white-space:pre-wrap;margin-top:16px">${escapeHtml(
          input.message,
        )}</p>
      </div>
    `,
  });
}

// Minimal HTML escaping so message content can't inject markup into the email.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
