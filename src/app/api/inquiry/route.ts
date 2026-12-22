import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getMongoDatabase } from "@/lib/mongodb";

const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER =
  process.env.SMTP_USER || process.env.GMAIL_USER || "piyushpatan2003@gmail.com";
const SMTP_PASS =
  process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || "";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || SMTP_USER;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function sendViaNodemailer(payload: {
  name: string;
  email: string;
  eventDate: string;
  theme: string;
  message: string;
}): Promise<{ sent: boolean; error?: string }> {
  if (!SMTP_PASS) {
    return {
      sent: false,
      error: "SMTP_PASS (or GMAIL_APP_PASSWORD) is not configured in .env.local.",
    };
  }

  const { name, email, eventDate, theme, message } = payload;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email || "Not provided");
  const safeDate = escapeHtml(eventDate || "Flexible");
  const safeTheme = escapeHtml(theme || "Not specified");
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  await transporter.sendMail({
    from: `"Kankotri Crafts Studio" <${SMTP_USER}>`,
    to: NOTIFY_EMAIL,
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

  return { sent: true };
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

    // 1. Save inquiry to MongoDB if MONGODB_URI is configured
    let savedToDb = false;
    let insertedId: unknown = null;
    const db = await getMongoDatabase();
    if (db) {
      const result = await db.collection("inquiries").insertOne({
        name,
        email: email || null,
        eventDate: eventDate || "Flexible",
        theme: theme || "Not specified",
        message,
        emailStatus: "pending",
        createdAt: new Date(),
      });
      savedToDb = true;
      insertedId = result.insertedId;
    }

    // 2. Send email via Nodemailer (Gmail SMTP)
    let emailResult: { sent: boolean; error?: string } = { sent: false };
    try {
      emailResult = await sendViaNodemailer({
        name,
        email,
        eventDate,
        theme,
        message,
      });
    } catch (err) {
      console.error("Nodemailer error:", err);
      const code = (err as { code?: string })?.code;
      emailResult = {
        sent: false,
        error:
          code === "ETIMEDOUT" || code === "ECONNREFUSED"
            ? "Outbound SMTP (port 465) is blocked on this network."
            : "Nodemailer delivery failed.",
      };
    }

    if (db && insertedId) {
      await db
        .collection("inquiries")
        .updateOne(
          { _id: insertedId },
          { $set: { emailStatus: emailResult.sent ? "sent" : "failed" } }
        );
    }

    if (!savedToDb && !emailResult.sent) {
      return NextResponse.json(
        {
          ok: false,
          error:
            emailResult.error ||
            "Configure MONGODB_URI and GMAIL_APP_PASSWORD in .env.local.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      savedToDb,
      emailSent: emailResult.sent,
    });
  } catch (err) {
    console.error("Inquiry route error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to process inquiry right now." },
      { status: 500 }
    );
  }
}
