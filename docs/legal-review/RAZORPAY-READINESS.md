# Avinn Website — Razorpay Readiness Report

**Date:** 10 December 2026  
**Merchant / Legal Entity:** W4Y (Individual Proprietorship · Proprietor: Advait Avinash Khangar) · Udyam: `UDYAM-MH-20-0316030`

## 1. Existing vs. Current Razorpay Integration Status
- **Prior state:** No Razorpay SDK, API route, checkout flow, or webhook handler existed in the repository.
- **Current state:** A secure server-side Razorpay architecture has been implemented in code (`src/lib/razorpay.ts`, `/api/checkout/create-order`, `/api/checkout/verify`, `/api/webhooks/razorpay`, and `/purchase`), while remaining cleanly in a **non-production state** until Razorpay merchant credentials and durable storage are provisioned.

## 2. Server-Side Order Creation (`/api/checkout/create-order`)
- Validates customer billing fields, platform (`windows` | `macos`), region ID, all 4 mandatory policy consents, policy version identifiers, and UTC consent timestamp via `src/lib/purchaseValidation.ts`.
- **Trusted pricing:** Resolves amount (`500000` paise = ₹5,000 INR) and currency (`INR`) strictly from `src/data/regionalPricing.ts` on the server. Browser-supplied amounts or currencies are never accepted.
- **Unapproved regions:** International regions (`US`, `GB`, `EU`, `CA`, `AU`, `AE`, `SG`, `OTHER`) have `amountMinor: null` and are rejected with `400 REGION_PRICE_UNAPPROVED`.
- **Credential guard:** If `RAZORPAY_KEY_ID` or `RAZORPAY_KEY_SECRET` is absent, returns `503 PAYMENT_GATEWAY_NOT_CONFIGURED` without simulating a fake order.

## 3. Payment Verification (`/api/checkout/verify`)
- Verifies `razorpay_order_id|razorpay_payment_id` against `razorpay_signature` using Web Crypto API HMAC-SHA256 (`crypto.subtle`) and constant-time hex comparison.
- Fetches payment details from Razorpay Payments API (`GET /v1/payments/{id}`) and verifies `order_id`, `amount`, `currency`, and `status` (`captured` or `authorized`).
- Protects against replay/duplicate verification. Never grants paid download access prior to server-side verification.

## 4. Webhook Implementation (`/api/webhooks/razorpay`)
- Reads the exact raw request body (`await request.text()`) before JSON parsing.
- Verifies `X-Razorpay-Signature` using `RAZORPAY_WEBHOOK_SECRET` (separate from API key secret) via HMAC-SHA256.
- Uses `X-Razorpay-Event-Id` for duplicate-delivery idempotency.

## 5. Security Controls Implemented
- Zero Razorpay secrets in client bundles (`import "server-only"` on `src/lib/razorpay.ts`).
- No logging of secret keys, full payment credentials, or unnecessary PII.
- Idempotency key support on order creation to prevent duplicate orders.
- All 4 mandatory legal consents start unchecked and must be independently selected before checkout can be initiated.

## 6. Remaining External Razorpay & Infrastructure Actions
1. **Merchant KYC & Activation:** Complete Razorpay merchant onboarding for **W4Y** (Proprietor: Advait Avinash Khangar, `UDYAM-MH-20-0316030`, `avinn.site`).
2. **Environment Variables:** Configure `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` in Cloudflare Workers secrets (Test Mode first, then Live Mode).
3. **Webhook Registration:** Register `https://avinn.site/api/webhooks/razorpay` in the Razorpay Dashboard for `payment.captured`, `payment.failed`, `order.paid`, and `refund.created`.
4. **Durable Database:** Replace the in-memory idempotency/verification maps in `src/lib/razorpay.ts` with durable storage (e.g., Cloudflare D1 or PostgreSQL) so orders, consent records, and webhook events persist across Worker isolates and restarts.
5. **Fulfilment Hook:** Connect verified payments to signed binary download links / licence provisioning.
6. **International Activation:** Only enable international currencies in `src/data/regionalPricing.ts` after Razorpay international payments are approved on the merchant account.
