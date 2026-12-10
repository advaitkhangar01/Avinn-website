import { NextResponse } from "next/server";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

export const CONTACT_CATEGORIES = [
  "General enquiry",
  "Purchase enquiry",
  "Payment issue",
  "Refund request",
  "Installation assistance",
  "Technical support",
  "Privacy-related request",
  "Other",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot spam trap
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, code: "SPAM_DETECTED", message: "Submission rejected." },
      { status: 400 }
    );
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};
  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = "Full name must be between 2 and 120 characters.";
  }
  if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 160) {
    errors.subject = "Subject must be between 3 and 160 characters.";
  }
  if (!CONTACT_CATEGORIES.includes(category as (typeof CONTACT_CATEGORIES)[number])) {
    errors.category = "Please select a valid inquiry category.";
  }
  if (message.length < 10 || message.length > 2500) {
    errors.message = "Message must be between 10 and 2500 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please check the highlighted fields.",
        errors,
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "CONTACT_DELIVERY_NOT_CONFIGURED",
        message: `Automated web-form email delivery is not connected yet. Please email your enquiry directly to ${BUSINESS_CONFIG.supportEmail} so it reaches our support inbox.`,
      },
      { status: 503 }
    );
  }

  try {
    const forwardResp = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        email,
        subject,
        category,
        message,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!forwardResp.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: "CONTACT_DELIVERY_FAILED",
          message: `We could not deliver your message automatically. Please email ${BUSINESS_CONFIG.supportEmail} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your enquiry has been received. We will respond to your email address.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "CONTACT_DELIVERY_ERROR",
        message: `Unable to send your message right now. Please email ${BUSINESS_CONFIG.supportEmail} directly.`,
      },
      { status: 502 }
    );
  }
}
