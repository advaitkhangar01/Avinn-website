import { NextResponse } from "next/server";
import { parseRegionId } from "@/data/regionalPricing";
import { verifyRazorpayCheckoutPayment } from "@/lib/razorpay";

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

  const orderId = typeof body.razorpay_order_id === "string" ? body.razorpay_order_id.trim() : "";
  const paymentId = typeof body.razorpay_payment_id === "string" ? body.razorpay_payment_id.trim() : "";
  const signature = typeof body.razorpay_signature === "string" ? body.razorpay_signature.trim() : "";
  const regionId = parseRegionId(typeof body.regionId === "string" ? body.regionId : null);

  if (!orderId || !paymentId || !signature || !regionId) {
    return NextResponse.json(
      {
        ok: false,
        code: "MISSING_PAYMENT_FIELDS",
        message: "Order ID, payment ID, signature, and region ID are required.",
      },
      { status: 400 }
    );
  }

  const result = await verifyRazorpayCheckoutPayment({
    orderId,
    paymentId,
    signature,
    expectedRegionId: regionId,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, code: result.code, message: result.message },
      { status: result.status }
    );
  }

  return NextResponse.json({
    ok: true,
    verified: true,
    orderId: result.orderId,
    paymentId: result.paymentId,
    alreadyVerified: result.alreadyVerified,
    deliveryStatus: "PENDING_FULFILMENT_CONNECTION",
    message:
      "Payment verified server-side. Automated software download delivery is pending final release-hosting connection; contact support@avinn.ai with your order reference if needed.",
  });
}
