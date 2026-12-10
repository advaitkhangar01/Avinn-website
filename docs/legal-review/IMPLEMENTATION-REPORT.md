# Avinn Website — Implementation Report

**Date:** 10 December 2026  
**Repository:** `d:\avinn\website` (`https://avinn.site`)  
**Business Identity:** Brand: Avinn · Enterprise: W4Y (Individual Proprietorship) · Proprietor: Advait Avinash Khangar · Udyam: `UDYAM-MH-20-0316030` · GST: Not GST Registered

## 1. Pages Created
- `src/app/refund-policy/page.tsx` (`/refund-policy`) — Refund & Cancellation Policy with proposed 14-day review framework and explicit owner-approval items.
- `src/app/delivery-policy/page.tsx` (`/delivery-policy`) — Digital Delivery Policy explaining electronic delivery, server-verified download gating, and pending fulfilment status.
- `src/app/grievance-redressal/page.tsx` (`/grievance-redressal`) — Grievance Redressal page using confirmed proprietor identity, Nagpur address, and `support@avinn.ai` without inventing external officers.
- `src/app/purchase/page.tsx` (`/purchase`) — Dedicated checkout page with platform selection (Windows, macOS), regional pricing integration, customer billing form, 4 independently selectable mandatory consent checkboxes, order summary, and Razorpay Checkout integration.
- `src/app/contact/page.tsx` (`/contact`) — Dedicated support page with business identity card, policy links, and validated support enquiry form.

## 2. Pages & API Routes Updated / Created
- `src/app/terms-and-conditions/page.tsx` (`/terms-and-conditions`) — Updated with confirmed W4Y / Advait Avinash Khangar identity, Udyam number, Nagpur address, non-GST status, and one-time lifetime-use licence boundaries (without promising lifetime updates/support/unlimited devices).
- `src/app/privacy-policy/page.tsx` (`/privacy-policy`) — Updated with confirmed data fiduciary identity, website/purchase/Razorpay data disclosures, `avinn_region` cookie details, and local-AI vs. network-connected workflow distinctions.
- `src/app/sitemap.ts` — Added `/contact`, `/terms-and-conditions`, `/privacy-policy`, `/refund-policy`, `/delivery-policy`, and `/grievance-redressal` (kept `/purchase` out of sitemap and marked `noindex` until production checkout is live).
- `src/app/api/checkout/create-order/route.ts` — Server-side validation, server-only price resolution from `REGIONAL_PRICES`, consent version/timestamp capture, and Razorpay Orders API creation (returns `503` when credentials are absent).
- `src/app/api/checkout/verify/route.ts` — Server-side HMAC-SHA256 signature verification and Razorpay payment lookup validation.
- `src/app/api/webhooks/razorpay/route.ts` — Raw-body HMAC-SHA256 `X-Razorpay-Signature` verification and `X-Razorpay-Event-Id` deduplication.
- `src/app/api/contact/route.ts` — Server-side form validation, honeypot spam check, and honest `503` response when `CONTACT_WEBHOOK_URL` is not configured.

## 3. Components & Modules Created / Modified
- `src/data/businessConfig.ts` (new) — Centralized typed business, product, tax, platform, consent, and policy publication-status (`PENDING_LEGAL_REVIEW` / `PENDING_BUSINESS_INFORMATION`) configuration.
- `src/lib/purchaseValidation.ts` (new) — Shared client/server validation for customer billing fields, platform, region, and mandatory consents.
- `src/lib/razorpay.ts` (new) — Server-only Razorpay integration using Web Crypto API (`crypto.subtle`) for Cloudflare Workers compatibility.
- `src/components/PurchasePageClient.tsx` (new) — Interactive purchase flow with inline validation, independent mandatory checkboxes, disabled-until-valid payment CTA, and Razorpay Checkout handler.
- `src/components/ContactPageClient.tsx` (new) — Interactive contact form with character limits, inline validation, loading/error/warning states, and direct `mailto:support@avinn.ai` fallback.
- `src/components/LegalDocument.tsx` (modified) — Extended to support all 5 legal/compliance routes with centralized `BUSINESS_CONFIG` status banners and metadata.
- `src/components/Footer.tsx` (modified) — Organized into Business summary, Company, Policies, and Purchase link columns.
- `src/components/Navbar.tsx` (modified) — Added `Contact` and `Buy Avinn` links in desktop and mobile navigation.
- `src/components/DownloadModal.tsx` (modified) — Added direct navigation link to `/purchase`.

## 4. Tests Executed & Results
- **TypeScript (`npx tsc --noEmit`):** Passed with 0 errors.
- **ESLint (`npx eslint src`):** Passed with 0 errors and 0 warnings.
- **Production Build (`npm run build`):** Passed; all 17 static/dynamic routes compiled cleanly.
- **Live Server Route & API Verification (`node node_modules/next/dist/bin/next start -p 3099`):**
  - `GET /`, `/terms-and-conditions`, `/privacy-policy`, `/refund-policy`, `/delivery-policy`, `/grievance-redressal`, `/purchase`, `/contact`, `/sitemap.xml`: all returned `200`.
  - `POST /api/checkout/create-order` (missing consent): returned `400 VALIDATION_ERROR`.
  - `POST /api/checkout/create-order` (unapproved `US` region): returned `400 VALIDATION_ERROR`.
  - `POST /api/checkout/create-order` (valid `IN` payload, no Razorpay keys): returned `503 PAYMENT_GATEWAY_NOT_CONFIGURED`.
  - `POST /api/checkout/verify` (no Razorpay keys): returned `503 PAYMENT_GATEWAY_NOT_CONFIGURED`.
  - `POST /api/webhooks/razorpay` (no webhook secret): returned `503 WEBHOOK_SECRET_NOT_CONFIGURED`.
  - `POST /api/contact` (invalid fields): returned `400 VALIDATION_ERROR`.
  - `POST /api/contact` (valid payload, no `CONTACT_WEBHOOK_URL`): returned `503 CONTACT_DELIVERY_NOT_CONFIGURED`.

## 5. Known Issues & Pre-Launch Blockers
- Live Razorpay Test/Live credentials (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`) are not configured.
- Durable database persistence (e.g., Cloudflare D1 / PostgreSQL) for orders, consent audit logs, and webhook event deduplication is not connected (current `src/lib/razorpay.ts` uses in-memory maps).
- Automated binary hosting/download delivery and `CONTACT_WEBHOOK_URL` email forwarding are not connected.
- Note: Running bare `npm run lint` (`eslint` without path) also scans `.open-next/` generated build artifacts; run `npx eslint src` for source linting.
