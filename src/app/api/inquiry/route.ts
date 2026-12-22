import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const TARGET_EMAIL = process.env.GMAIL_USER || "piyushpatan2003@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const eventDate = String(body?.eventDate ?? "").trim();
    const theme = String(body?.theme ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !message) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name and message." },
        { status: 400 }
      );
    }

    // 1. Web3Forms over HTTPS (port 443 — works even when SMTP ports are blocked)
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `New Kankotri Crafts Inquiry — ${name}`,
          from_name: "Kankotri Crafts Studio",
          replyto: email || undefined,
          name,
          email: email || "Not provided",
          wedding_date: eventDate || "Flexible",
          preferred_theme: theme || "Not specified",
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        return NextResponse.json(
          { ok: false, error: data?.message || "Failed to send inquiry." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    }

    // 2. Resend over HTTPS (port 443)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from: "Kankotri Crafts <onboarding@resend.dev>",
          to: [TARGET_EMAIL],
          reply_to: email || undefined,
          subject: `New Kankotri Crafts Inquiry — ${name}`,
          text: `Name: ${name}\nClient Email: ${email || "Not provided"}\nWedding Date: ${eventDate || "Flexible"}\nPreferred Theme: ${theme || "Not specified"}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Failed to send inquiry via Resend." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    }

    // 3. Gmail SMTP fallback (requires outbound port 465)
    const appPassword = process.env.GMAIL_APP_PASSWORD;
    if (!appPassword) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service is not configured yet. Set WEB3FORMS_ACCESS_KEY (recommended) or GMAIL_APP_PASSWORD in .env.local.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
      auth: {
        user: TARGET_EMAIL,
        pass: appPassword,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email || "Not provided");
    const safeDate = escapeHtml(eventDate || "Flexible");
    const safeTheme = escapeHtml(theme || "Not specified");
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    await transporter.sendMail({
      from: `"Kankotri Crafts Studio" <${TARGET_EMAIL}>`,
      to: TARGET_EMAIL,
      replyTo: email || undefined,
      subject: `New Kankotri Crafts Inquiry — ${name}`,
      text: [
        `New Digital Kankotri Inquiry`,
        `Name: ${name}`,
        `Client Email: ${email || "Not provided"}`,
        `Wedding Date: ${eventDate || "Flexible"}`,
        `Preferred Theme: ${theme || "Not specified"}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Georgia, serif; background:#12070d; color:#fbf3ea; padding:28px; border-radius:16px; max-width:560px;">
          <p style="color:#e6c58f; font-size:13px; letter-spacing:2px; text-transform:uppercase; margin:0 0 8px;">Kankotri Crafts</p>
          <h2 style="margin:0 0 16px; color:#fbf3ea;">New Digital Kankotri Inquiry</h2>
          <table style="width:100%; border-collapse:collapse; font-family: Arial, sans-serif; font-size:14px;">
            <tr><td style="padding:6px 0; color:#e6c58f;">Name:</td><td style="padding:6px 0;">${safeName}</td></tr>
            <tr><td style="padding:6px 0; color:#e6c58f;">Client Email:</td><td style="padding:6px 0;">${safeEmail}</td></tr>
            <tr><td style="padding:6px 0; color:#e6c58f;">Wedding Date:</td><td style="padding:6px 0;">${safeDate}</td></tr>
            <tr><td style="padding:6px 0; color:#e6c58f;">Preferred Theme:</td><td style="padding:6px 0;">${safeTheme}</td></tr>
          </table>
          <div style="margin-top:16px; padding:14px; background:#1d0b14; border:1px solid rgba(230,197,143,0.25); border-radius:10px; font-family: Arial, sans-serif; font-size:14px; line-height:1.6;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Inquiry email error:", err);
    const code = (err as { code?: string })?.code;
    if (code === "ETIMEDOUT" || code === "ECONNREFUSED") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Outbound SMTP is blocked on this network. Add WEB3FORMS_ACCESS_KEY to .env.local to send over HTTPS.",
        },
        { status: 502 }
      );
    }
    return NextResponse.json(
      { ok: false, error: "Unable to send inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
