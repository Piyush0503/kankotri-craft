import { NextResponse } from "next/server";
import { getMongoDatabase } from "@/lib/mongodb";
import { sendInquiryNotification } from "@/lib/mailer";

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

    // 2. Send email notification via Nodemailer (src/lib/mailer.ts)
    let emailResult: { sent: boolean; error?: string } = { sent: false };
    try {
      emailResult = await sendInquiryNotification({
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
            ? "Outbound SMTP is blocked on this local network."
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
            "Configure MONGODB_URI and SMTP credentials in .env.local.",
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
