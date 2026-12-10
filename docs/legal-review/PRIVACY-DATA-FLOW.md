# Avinn Website — Privacy & Data Flow Inventory

**Date:** 10 December 2026  
**Data Fiduciary:** W4Y (Proprietor: Advait Avinash Khangar), Plot No. 7, Khangar House, Wardha Road, Nagpur, Maharashtra – 440015, India

## 1. Data Collected & Purpose
| Data Category | Source | Purpose | Storage / Recipient | Consent / Legal Basis |
| --- | --- | --- | --- | --- |
| Website request metadata (IP, User-Agent, URL) | Browser HTTP request | Serving pages, security, edge country header (`AVINN_GEO_PROVIDER` if enabled) | Cloudflare Workers / hosting edge | Legitimate operational necessity / infrastructure |
| `avinn_region` cookie | Manual region selector | Preserving selected pricing region (`IN`, `US`, etc.) | First-party browser cookie (`Max-Age=31536000`, `SameSite=Lax`, `Secure` on HTTPS) | Functional preference |
| Customer billing & contact info (`fullName`, `email`, `country`, `stateRegion`, `billingAddress`, `postalCode`, optional `organization`) | `/purchase` form | Order validation, billing record, digital delivery, tax/accounting compliance | Server API (`/api/checkout/create-order`); Razorpay order notes (masked email hint); durable DB required before launch | Contractual necessity + affirmative checkout consent |
| Consent audit record (`terms`, `privacy`, `refund`, `delivery` flags, policy versions, UTC timestamp) | `/purchase` checkboxes | Proof of affirmative clickwrap acceptance | Recorded with Razorpay order notes; durable DB required before launch | Legal compliance / contract formation |
| Payment instrument & transaction refs | Razorpay Checkout | Payment processing & verification | Collected directly by Razorpay; server stores/verifies `order_id`, `payment_id`, signature status | Contractual necessity / payment processing |
| Support enquiry (`fullName`, `email`, `category`, `subject`, `message`) | `/contact` form or `mailto:support@avinn.ai` | Customer support, refund/grievance resolution | Forwarded only if `CONTACT_WEBHOOK_URL` is configured; otherwise `503` instructs direct email | User-initiated support request |

## 2. Retention & Security
- No third-party advertising trackers or analytics SDKs exist in `src/`.
- Secrets (`RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`) are server-only environment variables and are never exposed to client code.
- Production retention schedules for Cloudflare access logs, support mailbox (`support@avinn.ai`), and durable order databases must be finalised before launch.

## 3. Unverified Data Flows (Outside Website Repo)
- **Desktop Application:** Local inference, local file indexing, model downloads, updater checks, optional diagnostics/crash reports, and licence activation endpoints are not present in this repository and must be verified with a network trace before claiming zero-transmission guarantees.
- **Email Provider:** Mailbox hosting, retention, and access controls for `support@avinn.ai` are external to this repository.
