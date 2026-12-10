# Avinn Website — Business Decisions Required

**Date:** 10 December 2026  
**Business:** W4Y (Proprietor: Advait Avinash Khangar) · Brand: Avinn · Udyam: `UDYAM-MH-20-0316030`

These unresolved operational, legal, and commercial decisions require explicit confirmation from the business owner (and qualified legal/tax counsel where noted) before enabling live Razorpay checkout and publishing policies as `APPROVED` / `PUBLISHED`.

## 1. Refund Eligibility & Timelines
- Confirm when the proposed **14-day** refund consideration window begins (date of verified payment vs. date download/licence is made available).
- Confirm exact eligibility criteria (unused licences, hardware incompatibility on supported OS, vs. change-of-mind).
- Confirm whether technical troubleshooting or a replacement installer is required before approving a technical-failure refund.
- Confirm internal review turnaround time and communicate standard Razorpay/bank settlement timelines.

## 2. Exact Licence & Device Limits
- Confirm the maximum number of device activations permitted per one-time ₹5,000 purchase.
- Confirm hardware-change / device-deactivation transfer rules.
- Confirm whether minor/security updates are included for a fixed period (e.g., 1.x) vs. paid major upgrades (2.0), as a one-time purchase does not automatically grant lifetime updates or lifetime support.

## 3. Digital Delivery Process & Supported Platforms
- Confirm the exact post-payment fulfilment mechanism (signed time-limited download URL, email delivery, or customer portal).
- Confirm whether a licence key or online activation check is required at first launch, or if the build ships as an offline-activated installer.
- Confirm which platforms have verified production builds at launch: `/purchase` currently lists **Windows** and **macOS**; confirm whether Linux (listed on the homepage platform tiles) is included at launch or deferred.
- Connect actual release artifact hosting (e.g., Cloudflare R2 signed URLs) and durable order persistence (e.g., Cloudflare D1 / PostgreSQL) before enabling live sales.

## 4. Tax Presentation (GST & Invoices)
- Confirm with a qualified Indian Chartered Accountant / tax counsel that **not charging GST** and displaying `Not GST Registered (₹0 GST)` is compliant for W4Y's current turnover and digital-software supply model.
- Confirm invoice format and required particulars under Indian rules for an unregistered micro enterprise.
- Confirm tax treatment before enabling any international sales.

## 5. Support Commitments & Contact Backend
- Confirm expected support response times (SLA) for `support@avinn.ai` and supported-version maintenance windows.
- Configure `CONTACT_WEBHOOK_URL` (or an email delivery provider such as Resend/Postmark) so `/api/contact` delivers web-form enquiries to `support@avinn.ai`. Currently `/api/contact` returns `503 CONTACT_DELIVERY_NOT_CONFIGURED` rather than faking delivery.

## 6. Grievance Handling
- Confirm the accountable Grievance Officer designation (currently listed as Advait Avinash Khangar, Proprietor, W4Y, without inventing an employee).
- Confirm whether Consumer Protection (E-Commerce) Rules, 2020 and the 2026 Amendment Rules (effective 1 January 2027) apply to W4Y's direct software sales, and implement ticket-tracking / 48-hour acknowledgement / 1-month resolution workflows if applicable.

## 7. Privacy & Diagnostics Disclosures
- Audit the actual desktop application binary (outside this website repo) with a network-capture trace to verify:
  - Whether any model download, update check, activation call, or crash diagnostic leaves the device.
  - Exact local storage paths and deletion controls.
- Confirm production hosting/CDN log retention (Cloudflare Workers) and support mailbox retention periods.
