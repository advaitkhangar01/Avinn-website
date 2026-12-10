import { NextResponse } from "next/server";
import { validatePurchasePayload } from "@/lib/purchaseValidation";
import { createServerRazorpayOrder } from "@/lib/razorpay";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const validation = validatePurchasePayload(rawBody);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: validation.message,
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const { data } = validation;
  const orderResult = await createServerRazorpayOrder({
    regionId: data.regionId,
    platform: data.platform,
    customerEmail: data.customer.email,
    consentTimestampIso: data.consentTimestampIso,
    policyVersions: data.policyVersions,
    idempotencyKey: data.idempotencyKey,
  });

  if (!orderResult.ok) {
    return NextResponse.json(
      {
        ok: false,
        code: orderResult.code,
        message: orderResult.message,
      },
      { status: orderResult.status }
    );
  }

  return NextResponse.json({
    ok: true,
    keyId: orderResult.keyId,
    orderId: orderResult.order.id,
    amount: orderResult.order.amount,
    currency: orderResult.order.currency,
    receipt: orderResult.order.receipt,
    deduplicated: orderResult.deduplicated,
    consentRecorded: {
      timestampIso: data.consentTimestampIso,
      policyVersions: data.policyVersions,
    },
  });
}
