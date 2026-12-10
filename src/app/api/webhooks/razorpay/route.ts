import { NextResponse } from "next/server";
import { verifyRazorpayWebhookEvent } from "@/lib/razorpay";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature");
  const eventId = request.headers.get("x-razorpay-event-id");

  const verification = await verifyRazorpayWebhookEvent({
    rawBody,
    signature,
    eventId,
  });

  if (!verification.ok) {
    return NextResponse.json(
      { ok: false, code: verification.code, message: verification.message },
      { status: verification.status }
    );
  }

  if (verification.duplicate) {
    return NextResponse.json({ ok: true, duplicate: true });
  }

  let eventName = "unknown";
  try {
    const parsed = JSON.parse(rawBody) as { event?: string };
    if (typeof parsed.event === "string") {
      eventName = parsed.event;
    }
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_WEBHOOK_JSON", message: "Webhook payload was not valid JSON." },
      { status: 400 }
    );
  }

  // Supported events: payment.captured, payment.failed, order.paid, refund.created
  return NextResponse.json({
    ok: true,
    received: true,
    event: eventName,
  });
}
