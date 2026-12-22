import nodemailer from "nodemailer";

export interface InquiryEmailPayload {
  name: string;
  email: string;
  eventDate: string;
  theme: string;
  message: string;
}

/**
 * Send an inquiry notification email via Gmail SMTP (Nodemailer).
 * Matches the configuration pattern from Piyush-Portfolio:
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL
 * (also falls back to GMAIL_USER / GMAIL_APP_PASSWORD if set).
 */
export async function sendInquiryNotification({
  name,
  email,
  eventDate,
  theme,
  message,
}: InquiryEmailPayload): Promise<{ sent: boolean; error?: string }> {
  const smtpUser = (process.env.SMTP_USER || process.env.GMAIL_USER || "").trim();
  const smtpPass = (
    process.env.SMTP_PASS ||
    process.env.GMAIL_APP_PASSWORD ||
    ""
  ).replace(/\s+/g, "");
  const notifyEmail = (process.env.NOTIFY_EMAIL || smtpUser).trim();

  if (!smtpUser || !smtpPass || !notifyEmail) {
    return {
      sent: false,
      error: "Missing SMTP_USER, SMTP_PASS, or NOTIFY_EMAIL in .env.local.",
    };
  }

  const port = Number(process.env.SMTP_PORT ?? 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port,
    secure: port === 465, // false for STARTTLS on port 587
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const htmlBody = `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #12070d; border-radius: 16px; overflow: hidden; border: 1px solid rgba(230, 197, 143, 0.25); color: #fbf3ea;">
      <div style="background: linear-gradient(135deg, #431a2e 0%, #7a1f3d 100%); padding: 28px 32px;">
        <p style="margin: 0 0 6px; color: #e6c58f; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Kankotri Crafts Studio</p>
        <h1 style="margin: 0; color: #fbf3ea; font-size: 22px; font-weight: 700;">New Digital Kankotri Inquiry</h1>
      </div>
      <div style="padding: 28px 32px; font-family: Arial, sans-serif;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); color: #e6c58f; font-size: 13px; width: 120px;">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); font-size: 15px; font-weight: 600;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); color: #e6c58f; font-size: 13px;">Client Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); font-size: 15px;">${escapeHtml(email || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); color: #e6c58f; font-size: 13px;">Wedding Date</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); font-size: 15px;">${escapeHtml(eventDate || "Flexible")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); color: #e6c58f; font-size: 13px;">Preferred Theme</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(230,197,143,0.15); font-size: 15px;">${escapeHtml(theme || "Not specified")}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: #e6c58f; font-size: 13px; vertical-align: top;">Message</td>
            <td style="padding: 12px 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</td>
          </tr>
        </table>
      </div>
      <div style="padding: 14px 32px; background: #0d0509; text-align: center;">
        <p style="margin: 0; color: #dfd0c0; font-size: 12px; opacity: 0.7;">Sent from Kankotri Crafts · ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Kankotri Crafts Studio" <${smtpUser}>`,
    to: notifyEmail,
    replyTo: email || undefined,
    subject: `New Kankotri Crafts Inquiry — ${name}`,
    html: htmlBody,
  });

  return { sent: true };
}

function escapeHtml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
