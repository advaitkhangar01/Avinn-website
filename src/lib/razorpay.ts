import "server-only";

import { BUSINESS_CONFIG } from "@/data/businessConfig";
import { getRegionalPrice, type RegionId } from "@/data/regionalPricing";

export interface RazorpayConfigStatus {
  keyIdConfigured: boolean;
  keySecretConfigured: boolean;
  webhookSecretConfigured: boolean;
  checkoutReady: boolean;
  webhookReady: boolean;
}

export interface RazorpayOrderRecord {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
}

export interface RazorpayPaymentRecord {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string;
}

const processedOrderIdempotency = new Map<string, RazorpayOrderRecord>();
const verifiedPayments = new Map<string, { orderId: string; verifiedAt: string }>();
const processedWebhookEvents = new Set<string>();

export function getRazorpayConfigStatus(): RazorpayConfigStatus {
  const keyIdConfigured = Boolean(process.env.RAZORPAY_KEY_ID?.trim());
  const keySecretConfigured = Boolean(process.env.RAZORPAY_KEY_SECRET?.trim());
  const webhookSecretConfigured = Boolean(process.env.RAZORPAY_WEBHOOK_SECRET?.trim());

  return {
    keyIdConfigured,
    keySecretConfigured,
    webhookSecretConfigured,
    checkoutReady: keyIdConfigured && keySecretConfigured,
    webhookReady: webhookSecretConfigured,
  };
}

function getRazorpayCredentials(): { keyId: string; keySecret: string } | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) return null;
  return { keyId, keySecret };
}

function basicAuthHeader(keyId: string, keySecret: string): string {
  const encoded = btoa(`${keyId}:${keySecret}`);
  return `Basic ${encoded}`;
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function constantTimeEqualHex(a: string, b: string): boolean {
  const normA = a.trim().toLowerCase();
  const normB = b.trim().toLowerCase();
  if (normA.length !== normB.length || normA.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < normA.length; i += 1) {
    diff |= normA.charCodeAt(i) ^ normB.charCodeAt(i);
  }
  return diff === 0;
}

export function resolveTrustedServerPrice(regionId: RegionId): {
  amountMinor: number;
  currency: string;
  regionLabel: string;
} | null {
  const price = getRegionalPrice(regionId);
  if (price.amountMinor === null) return null;
  return {
    amountMinor: price.amountMinor,
    currency: price.currency,
    regionLabel: price.label,
  };
}

export async function createServerRazorpayOrder(params: {
  regionId: RegionId;
  platform: string;
  customerEmail: string;
  consentTimestampIso: string;
  policyVersions: Record<string, string>;
  idempotencyKey?: string;
}): Promise<
  | { ok: true; order: RazorpayOrderRecord; keyId: string; deduplicated: boolean }
  | { ok: false; status: number; code: string; message: string }
> {
  const creds = getRazorpayCredentials();
  if (!creds) {
    return {
      ok: false,
      status: 503,
      code: "PAYMENT_GATEWAY_NOT_CONFIGURED",
      message:
        "Razorpay checkout credentials are not configured on the server yet. Live payments are disabled.",
    };
  }

  const trustedPrice = resolveTrustedServerPrice(params.regionId);
  if (!trustedPrice) {
    return {
      ok: false,
      status: 400,
      code: "REGION_PRICE_UNAPPROVED",
      message: "Checkout is not enabled for the selected pricing region.",
    };
  }

  if (params.idempotencyKey && processedOrderIdempotency.has(params.idempotencyKey)) {
    const existing = processedOrderIdempotency.get(params.idempotencyKey)!;
    return { ok: true, order: existing, keyId: creds.keyId, deduplicated: true };
  }

  const receipt = `avinn_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`.slice(0, 40);

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: basicAuthHeader(creds.keyId, creds.keySecret),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: trustedPrice.amountMinor,
      currency: trustedPrice.currency,
      receipt,
      notes: {
        product: BUSINESS_CONFIG.product.name,
        platform: params.platform,
        region: params.regionId,
        consentTimestampIso: params.consentTimestampIso,
        termsVersion: params.policyVersions.terms ?? BUSINESS_CONFIG.policies.terms.version,
        privacyVersion: params.policyVersions.privacy ?? BUSINESS_CONFIG.policies.privacy.version,
        refundVersion: params.policyVersions.refund ?? BUSINESS_CONFIG.policies.refund.version,
        deliveryVersion: params.policyVersions.delivery ?? BUSINESS_CONFIG.policies.delivery.version,
        customerEmailHashHint: params.customerEmail.slice(0, 3) + "***",
      },
    }),
  });

  if (!response.ok) {
    return {
      ok: false,
      status: 502,
      code: "RAZORPAY_ORDER_CREATION_FAILED",
      message: "Unable to initialize Razorpay order. Please try again or contact support.",
    };
  }

  const order = (await response.json()) as RazorpayOrderRecord;
  if (params.idempotencyKey) {
    processedOrderIdempotency.set(params.idempotencyKey, order);
  }

  return { ok: true, order, keyId: creds.keyId, deduplicated: false };
}

export async function verifyRazorpayCheckoutPayment(params: {
  orderId: string;
  paymentId: string;
  signature: string;
  expectedRegionId: RegionId;
}): Promise<
  | { ok: true; paymentId: string; orderId: string; alreadyVerified: boolean }
  | { ok: false; status: number; code: string; message: string }
> {
  const creds = getRazorpayCredentials();
  if (!creds) {
    return {
      ok: false,
      status: 503,
      code: "PAYMENT_GATEWAY_NOT_CONFIGURED",
      message: "Razorpay server credentials are not configured.",
    };
  }

  const trustedPrice = resolveTrustedServerPrice(params.expectedRegionId);
  if (!trustedPrice) {
    return {
      ok: false,
      status: 400,
      code: "REGION_PRICE_UNAPPROVED",
      message: "Selected region is not enabled for checkout.",
    };
  }

  const expectedSignature = await hmacSha256Hex(
    creds.keySecret,
    `${params.orderId}|${params.paymentId}`
  );
  if (!constantTimeEqualHex(expectedSignature, params.signature)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_PAYMENT_SIGNATURE",
      message: "Payment signature verification failed.",
    };
  }

  const existing = verifiedPayments.get(params.paymentId);
  if (existing && existing.orderId === params.orderId) {
    return {
      ok: true,
      paymentId: params.paymentId,
      orderId: params.orderId,
      alreadyVerified: true,
    };
  }

  const paymentResp = await fetch(
    `https://api.razorpay.com/v1/payments/${encodeURIComponent(params.paymentId)}`,
    {
      headers: {
        Authorization: basicAuthHeader(creds.keyId, creds.keySecret),
      },
    }
  );

  if (!paymentResp.ok) {
    return {
      ok: false,
      status: 502,
      code: "PAYMENT_LOOKUP_FAILED",
      message: "Could not verify payment status with Razorpay.",
    };
  }

  const payment = (await paymentResp.json()) as RazorpayPaymentRecord;
  if (
    payment.order_id !== params.orderId ||
    payment.amount !== trustedPrice.amountMinor ||
    payment.currency !== trustedPrice.currency ||
    (payment.status !== "captured" && payment.status !== "authorized")
  ) {
    return {
      ok: false,
      status: 400,
      code: "PAYMENT_MISMATCH",
      message: "Payment amount, currency, order identity, or capture status did not match.",
    };
  }

  verifiedPayments.set(params.paymentId, {
    orderId: params.orderId,
    verifiedAt: new Date().toISOString(),
  });

  return {
    ok: true,
    paymentId: params.paymentId,
    orderId: params.orderId,
    alreadyVerified: false,
  };
}

export async function verifyRazorpayWebhookEvent(params: {
  rawBody: string;
  signature: string | null;
  eventId: string | null;
}): Promise<
  | { ok: true; duplicate: boolean }
  | { ok: false; status: number; code: string; message: string }
> {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    return {
      ok: false,
      status: 503,
      code: "WEBHOOK_SECRET_NOT_CONFIGURED",
      message: "Razorpay webhook secret is not configured.",
    };
  }

  if (!params.signature) {
    return {
      ok: false,
      status: 400,
      code: "MISSING_WEBHOOK_SIGNATURE",
      message: "Missing X-Razorpay-Signature header.",
    };
  }

  const expected = await hmacSha256Hex(webhookSecret, params.rawBody);
  if (!constantTimeEqualHex(expected, params.signature)) {
    return {
      ok: false,
      status: 401,
      code: "INVALID_WEBHOOK_SIGNATURE",
      message: "Webhook signature verification failed.",
    };
  }

  if (params.eventId) {
    if (processedWebhookEvents.has(params.eventId)) {
      return { ok: true, duplicate: true };
    }
    processedWebhookEvents.add(params.eventId);
  }

  return { ok: true, duplicate: false };
}
