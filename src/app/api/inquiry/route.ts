import { NextResponse } from "next/server";

const TARGET_EMAIL = "piyushpatan2003@gmail.com";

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

    const response = await fetch(
      `https://formsubmit.co/ajax/${TARGET_EMAIL}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Kankotri Crafts Inquiry from ${name}`,
          name,
          email: email || "Not provided",
          weddingDate: eventDate || "Flexible",
          preferredTheme: theme || "Not specified",
          message,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to send inquiry right now. Please try again.",
          detail: errorText,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong while sending your inquiry." },
      { status: 500 }
    );
  }
}
