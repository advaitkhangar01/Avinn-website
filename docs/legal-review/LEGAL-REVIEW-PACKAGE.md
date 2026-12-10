# Avinn legal review package

**Status:** Internal drafting and audit package. Not approved for publication or reliance.  
**Prepared:** 10 December 2026  
**Draft document version:** 0.1  
**Proposed first review horizon:** 10 December 2026–10 December 2027, subject to law and operational change  
**Site routes:** `/terms-and-conditions` and `/privacy-policy`

This is a source-based implementation package for review by qualified Indian technology, consumer and data-protection counsel. It is not a legal opinion or certification. No proprietor name, registration, tax number, address, checkout provider, refund policy, app architecture or third-party model was supplied or inferred. The site pages are visibly marked **Publication hold / Not effective** until the open items below are resolved.

## 1. Code and product audit

Audit scope: source tree under `src/`, `public/`, package manifest and project configuration in this repository, inspected 10 December 2026. The deployed hosting account, DNS/CDN, desktop application, backend services, distribution platform, support mailbox and business records were not accessible. Findings describe only the inspected repository.

| Surface | Observation in inspected code | Data / flow conclusion | Required verification |
| --- | --- | --- | --- |
| Website forms | The audit found a client-only newsletter field that falsely showed successful subscription. This implementation removes it and now says sign-up is unavailable. No request, backend, list or unsubscribe endpoint exists in the inspected repo. | Current branch does not ask for or submit an email address. The prior UI mismatch is fixed in source; deployed output still needs verification. | Inspect deployed code and any tag-manager injection. Before adding sign-up, identify controller, provider, notice, consent, confirmation, unsubscribe and deletion. |
| Contact/support | No contact form. Footer displays `support@avinn.ai`. | The address is a published contact claim, not evidence of mailbox ownership, delivery, monitoring or storage. | Verify mailbox, processor, access, retention and grievance owner. |
| Purchase/payment | Purchase buttons open a status modal. No Razorpay dependency, checkout link, order/verification/webhook API, database or delivery action exists. | No payment data flow exists. User brief confirms a ₹5,000 one-time India base price; no international amount was approved. All payment remains disabled. | Confirm Razorpay merchant activation, test/live keys via server environment, trusted hosting, durable transactional storage, purchase terms, tax/invoice, refunds, and actual software fulfilment/activation. Do not launch before these exist. |
| Geolocation/pricing | Server page reads a country header only when `AVINN_GEO_PROVIDER` is set to `vercel`, `cloudflare` or `cloudfront`; otherwise it defaults to INR. Visitor selection persists in `avinn_region` for one year. No external IP lookup is called. | Country-region is request-time data from the configured edge header; manual selection is a first-party functional preference cookie. Production host, header trust and origin bypass protections are unknown. | Choose/verify the actual host. Configure a header that the trusted edge overwrites, block direct origin requests, confirm retention/logging and test proxy/VPN behaviour. The selection is not proof of residence or tax location. |
| Analytics/cookies | No analytics dependency or tracker found. This implementation adds only the first-party `avinn_region` preference cookie; no `localStorage` or `sessionStorage` reference. | The region preference is stored for up to one year. This does not cover platform/server logs, injected scripts or deployed infrastructure. | Inspect production requests, cookies, CDN/WAF/host logs, tag manager and consent state. |
| Downloads/accounts/activation | Modal has no download action, account flow or activation request. | No identity, activation or licence telemetry flow is visible here. | Audit shipped desktop builds, installer, updater, licence server, download host and distribution platform. |
| Desktop AI, files and prompts | Desktop application source is absent. | Cannot verify inference location, file access, chat history, search indexes, model directory, prompts sent off-device, telemetry, crash reports or cloud integrations. | Perform source/build/network audit by workflow; document defaults, endpoints, opt-ins, storage, retention, deletion and model licences. |
| Hosting and external parties | No environment/deployment manifests or provider contracts were included. | Provider identity, geographic processing, log retention and security controls are unknown. | Identify host/CDN/DNS, email/support, payment, analytics (if any), downloads, model sources and processors; review DPAs and transfer terms. |

### Data inventory (verified vs. unresolved)

| Data / event | Source | Destination and purpose | Persistence / retention | Status |
| --- | --- | --- | --- | --- |
| Newsletter email | None in current branch | None | None | Sign-up field removed; confirm deployed build matches |
| Prior newsletter demo address | Newsletter field in earlier audited code | React component state only; no server destination | Cleared after simulated submit; otherwise browser memory until page state ends | Historical source finding; control removed in this implementation |
| Network request to submit newsletter | None in inspected code | None | None via this handler | Verified absent in source |
| Purchase, payment, billing, order ID | No checkout in inspected code | None identifiable | Unknown outside repo | No flow in source; future flow unresolved |
| Website access IP/request headers | Browser/network infrastructure | Hosting/security/logging purpose and provider unknown | Unknown | Infrastructure audit required; do not claim no collection |
| Country code from edge header | Configured host header selected by `AVINN_GEO_PROVIDER` | Initial pricing region selection | Request-time; provider logs unknown | No external lookup in app. Header provider/origin trust not configured or verified. |
| `avinn_region` preference | Visitor changes country/region selector | Preserve displayed pricing region across requests | First-party cookie, max age one year; clearable in browser | Source verified. It is a preference, not verified residence or tax location. |
| Support message/attachment | Email to address shown in footer | Mailbox/provider/recipients unknown | Unknown | Address displayed; actual processing unresolved |
| App version, OS, activation, crash diagnostic | Desktop product not in repo | Unknown | Unknown | Unresolved |
| Prompts, documents, images, chat/output, local index | Desktop product not in repo | Device, remote service and any onward recipient unknown | Unknown | Unresolved |
| Cookies, analytics IDs, local browser storage | `avinn_region` is set when selection changes; no analytics IDs found | Keep selected regional price preference | Cookie max age one year; no local/session storage | Cookie code verified; audit deployed cookies/infrastructure |

### Data-flow diagram

```mermaid
flowchart LR
  V -. newsletter sign-up unavailable; no email field .-> B[Website UI]
  B -. no submit request or list integration .-> X[Newsletter backend / provider]
  V -->|page request and selected-region cookie| W[Production website / host]
  W -->|optional configured edge country header| G[Server-side country-to-region mapping]
  G -->|country or INR fallback| R[Central fixed-price configuration]
  V -->|manual region selection| C[avinn_region first-party cookie · 1 year]
  C -->|saved preference| R
  W -. host, CDN and access-log flow not inspected .-> U[Unknown infrastructure providers]
  V -->|support email| S[support@avinn.ai displayed in footer]
  S -. mailbox owner, provider, access and retention unverified .-> M[Unknown mail system]
  V -. payment and delivery disabled; no Razorpay flow exists .-> P[Payment / order processing not present in repo]
  A[Desktop application not supplied] -. prompts, files, models, telemetry and network flows unknown .-> D[Unknown local and remote destinations]
```

## 2. Legal research source register

Research snapshot date: 10 December 2026. Counsel must verify amendments, commencement notices and authoritative consolidated text again on the actual publication/sale date. “Applicability” is conditional on the actual operator, product, customer location, data flow and sales model.

| Source | Relevant provisions / effective point | Preliminary relevance to Avinn |
| --- | --- | --- |
| [Digital Personal Data Protection Act, 2023 — India Code](https://www.indiacode.nic.in/indiacode/handle/123456789/22037?view_type=browse) and [official commencement notification / timeline listed by MeitY](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa) | Section 1(2) permits staggered commencement. G.S.R. 843(E), 13 Nov 2025, commenced specified institutional/administrative provisions on publication; section 6(9) and section 27(1)(d) after 12 months; sections 3–5, 6(1)–(8),(10), 7–17, most of 27, 28–34, 36, 37 and section 44(2) after 18 months (13 May 2027). Recheck later Gazette changes. | Future website, purchase, support and app data flows may be within the Act where digital personal data is processed in India or otherwise within section 3. Substantive duties are not all operative on this snapshot date. Section 44(2) makes the transition from IT Act section 43A / SPDI rules a specific review trigger. Do not imply every DPDP obligation is already effective. |
| [Digital Personal Data Protection Rules, 2025 — MeitY/Gazette G.S.R. 846(E)](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) | Rules 1–2 and 17–21 commenced 13 Nov 2025; Rule 4 after 12 months; Rules 3, 5–16, 22–23 after 18 months. MeitY lists a 16 Dec 2025 corrigendum; include it in counsel’s consolidated review. | Notice, consent, reasonable security, breach handling, retention, children and Data Protection Board procedure must be mapped to the applicable commencement date and final operational practices. Rule 4 commencement is distinct from the principal 18-month group. |
| [IT Act, 2000 — India Code](https://www.indiacode.nic.in/indiacode/handle/123456789/1999?locale=en); [official updated Act](https://www.indiacode.nic.in/bitstream/123456789/13116/1/it_act_2000_updated.pdf) | Sections 4–5 recognise electronic records/signatures; section 10A recognises contracts formed electronically; section 43A transition and section 79 intermediary safe-harbour require current-text review. | Electronic terms acceptance may be used with a clear, attributable acceptance flow and retained version. Do not assume Avinn is an intermediary: a direct software seller is not automatically one. Evaluate safe harbour only if Avinn stores/transmits third-party information as a qualifying intermediary. |
| [MeitY IT Rules 2021 (updated 22 Oct 2025)](https://www.meity.gov.in/documents/gazettes-notifications/information-technology-intermediary-guidelines-and-digital-media-ethics-code-rules-2021-it-rules-2021-IjM5QjMtQWa) and [IT Act/Rules notification register](https://www.meity.gov.in/documents/orders-and-notices/notifications-on-information-technology-act-2000-its-rules-AOzATOtQWa) | Includes intermediary due-diligence / grievance provisions if the statutory intermediary classification applies. Also assess the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 while the relevant IT Act transition remains effective. | Product appears marketed as standalone software, not a user-content intermediary. No user platform or hosting of user content found in site code. Classification and transitional SPDI applicability require counsel review against app and deployment. |
| [Consumer Protection Act, 2019 — India Code](https://www.indiacode.nic.in/indiacode/handle/123456789/16103?view_type=browse) | Commenced in phases in July 2020; includes consumer rights, unfair trade practices, misleading ads, product liability, consumer commissions and mediation. | Applies to qualifying consumer transactions and representations. A consumer licence/installation/defect and marketing claims require review. Terms cannot waive mandatory remedies or permit unfair contract terms. |
| [Consumer Protection (E-Commerce) Rules, 2020 — Department of Consumer Affairs](https://consumeraffairs.nic.in/sites/default/files/E%20commerce%20rules_0.pdf) | Rule 2 covers goods/services bought/sold over digital networks including digital products and marketplace/inventory models; provides a foreign-entity limb for systematic India offers. Rules impose information, grievance and conduct duties depending on model. | No checkout exists in inspected site source. If Avinn accepts sales over a digital network, a direct-inventory e-commerce entity analysis is likely needed. Do not classify as marketplace absent sellers/platform facts. Confirm territorial reach and all required operator/customer-care/grievance disclosures. |
| [Consumer Protection (E-Commerce) (Amendment) Rules, 2026 — Gazette G.S.R. 789(E), notification 9 Sep 2026](https://egazette.gov.in/WriteReadData/2026/276125.pdf) and [PIB summary](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759&lang=2&reg=48) | Effective 1 Jan 2027. Changes ranking definition; e-commerce entity legal name, geographic address and contact disclosures; acknowledgement within 48 hours, recorded complaint copy and resolution within one month; National Consumer Helpline convergence; search manipulation, sponsored listing identification, price-reduction prior-price display, invoice seller prominence, dark-pattern compliance and annual self-audit/certificate. Adds marketplace seller/ranking disclosures and restrictions on marketplace data use / bundled fees. | Must be tested before 1 Jan 2027 **if** Avinn is an e-commerce entity in scope. E-commerce entity obligations apply by role; marketplace-specific rules do not attach to a simple direct sale unless facts make Avinn a marketplace. Current code has no sales or complaint system, so launch must be held until the applicable disclosures and processes exist. |
| [Indian Contract Act, 1872 — India Code](https://www.indiacode.nic.in/bitstream/123456789/2187/2/A187209.pdf) | Sections 10–19 cover contract/competence/free consent; section 23 lawful objects; section 28 restraint of legal proceedings; sections 73–75 breach compensation. | Review contract formation, acceptance evidence, licence restrictions, indemnity and forum/arbitration language; preserve mandatory consumer remedies and avoid an arbitration clause without informed/legal drafting. |
| [Copyright Act, 1957 — India Code](https://www.indiacode.nic.in/indiacode/handle/123456789/1367?col=123456789%2F1362&view_type=search); [Trade Marks Act, 1999 — India Code](https://www.indiacode.nic.in/bitstream/123456789/1993/1/a199947.pdf) | Copyright protects qualifying original software, text, art and other works subject to statute and ownership chain. Trademark rights and registration scope depend on facts; unregistered mark rights differ. | Confirm chain of title and open-source notices for the software, visual assets, fonts and models. Do not claim ownership over third-party assets or every AI output. Verify Avinn mark/logo rights and registration claims. |
| [CGST Act section 31 and invoice rules — CBIC](https://cbic-gst.gov.in/pdf/CGST-Act-Updated-01082021.pdf) and [CBIC invoice rules](https://cbic-gst.gov.in/gst-invoice-rules.html) | Tax invoice obligations and required particulars depend on supplier registration, taxable supply, place-of-supply and transaction facts. | Confirm GST treatment, place of supply, tax-inclusive/exclusive displayed price, registration and invoice form with tax counsel/accountant before payment is enabled. A marketing price alone is not a tax disclosure. |
| [GDPR, Regulation (EU) 2016/679, Article 3 — EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679) | Territorial scope is establishment or non-EU offering to people in the EU or monitoring their behaviour in the EU (Article 3). | Global marketing alone is not a compliance determination. Establish whether EU sales are targeted or EU behaviour monitored; if yes, assess representative, notice, lawful basis, rights, DPIA, transfers and other duties. No EU customer/analytics facts supplied. |
| [UK GDPR scope — ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/personal-information-what-is-it/who-does-the-uk-gdpr-apply-to/), [Data (Use and Access) Act 2025 commencement plan — GOV.UK](https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement), and [Commencement No. 9 Regulations 2026](https://www.legislation.gov.uk/uksi/2026/1015/made) | UK establishment, targeting of UK people or monitoring behaviour may bring processing within scope. DUAA 2025 has commenced in stages: most Part 5 data-protection/privacy provisions came into force 5 Feb 2026; regulator transition to the Information Commission took effect 30 Sep 2026. Recheck the particular provision and later regulations. | Verify UK targeting/customer and monitoring facts. If in scope, assess UK GDPR and Data Protection Act 2018 as amended, current regulator name/contact, transfer rules, representative and UK consumer/digital-content requirements. ICO guidance may be under review following DUAA. |
| [California Consumer Privacy Act — California Privacy Protection Agency](https://cppa.ca.gov/regulations/pdf/cppa_act) and [current adjusted thresholds](https://cppa.ca.gov/regulations/cpi_adjustment.html) | Applies to for-profit businesses doing business in California and meeting a statutory threshold or other statutory test; threshold amounts are adjusted. | Revenue, volume, sale/sharing, control and California customer facts are not provided. Do not make a CCPA “covered/not covered” or “do not sell/share” claim until assessed. Screen other U.S. state laws independently based on nexus, thresholds and data practice. |

### Razorpay technical source register

These sources describe gateway capabilities and integration controls; they do not verify Avinn’s merchant-account approval, production keys or actual contract with Razorpay.

| Source | Verified point | Avinn status |
| --- | --- | --- |
| [Razorpay Orders API](https://hdfcbank-collectnow-docs.razorpay.com/api/orders/create/) | Create an order server-side with integer amount in currency subunits and ISO currency; Razorpay returns an order ID. | No order endpoint or credentials are present. The configured INR base amount would be 500000 paise; never accept amount/currency from the browser. |
| [Razorpay Standard Checkout integration](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) | Server must verify the payment signature using the server-created order ID, payment ID and secret before treating callback as authentic. | No Checkout integration or callback verification exists. |
| [Razorpay webhook validation](https://hdfcbank-collectnow-docs.razorpay.com/webhooks/validate-test/) and [webhook setup](https://hdfcbank-collectnow-docs.razorpay.com/payments/dashboard/account-settings/webhooks/) | Verify `X-Razorpay-Signature` with HMAC-SHA256 over the exact raw body before parsing; use the event ID for duplicate-delivery handling. Webhook secret is separate from API key secret. | No webhook route, webhook secret, durable inbox, payment-state reconciliation or idempotent activation exists. |
| [Razorpay international payment support](https://d6xcmfyh68wv8.cloudfront.net/docs/payments/payments/international-payments/) and [currency list](https://github.com/razorpay/markdown-docs/blob/master/payments/international-payments.md#supported-currencies) | Gateway documentation lists USD, GBP, EUR, CAD, AUD, AED and SGD, but the merchant must request/obtain international payment activation; platform-wide currency support does not establish merchant approval. | No international currency is enabled in Avinn’s price config. Regional price amounts are `null`; international checkout must remain disabled until approved prices and account approval are verified. |

### Pricing configuration and launch rules

- `src/data/regionalPricing.ts` is the single source of truth. India is INR 500000 minor units (₹5,000); each international amount is `null` until the owner approves it. The UI shows a pending-price state and all online payments remain disabled.
- Supported regions are India, US, UK, Eurozone, Canada, Australia, UAE, Singapore and an Other/USD fallback. The Eurozone country list includes Bulgaria following its euro adoption on 1 January 2026 ([ECB confirmation](https://www.ecb.europa.eu/euro/changeover/bulgaria/html/index.en.html)). Review the country mapping as the EU changes.
- To turn on automatic preselection, set `AVINN_GEO_PROVIDER` to `vercel`, `cloudflare` or `cloudfront` only after confirming the actual host sets the corresponding country header from the request IP, overwrites any client-supplied version and the origin cannot be accessed to spoof it. If unset, the app uses the saved region preference or INR fallback. Do not cache a request-specific page as shared content.
- Manual region choice is a customer preference stored in the first-party `avinn_region` cookie for up to one year. A region preference is not proof of tax residence. Any later order endpoint must take only a validated region/product identifier, then select amount and currency from this server configuration. Never accept a browser-provided amount or currency.
- Before Razorpay order creation is implemented, configure API key ID/secret and a separate webhook secret in server-only environment variables; verify international activation and each currency in the merchant dashboard; choose a durable transaction/event store and connect a real one-time product delivery/activation workflow. None of these items is present in this repo.

### Requested pricing and payment scenario status

| Scenario | Expected behavior | Current status |
| --- | --- | --- |
| India country header or no header | INR ₹5,000 | Configured; server defaults INR if geo is absent |
| US / UK / Eurozone / Canada / Australia / UAE / Singapore | Region currency; no amount until approved | Mapping implemented; amounts null; checkout disabled |
| Other country | USD fallback | Fallback configured; amount null; checkout disabled |
| Failed / unavailable geolocation | INR; visitor can manually choose a region | Implemented in server mapping and selector |
| Manual region selection | Immediate site-wide displayed-price update and one-year preference cookie | Implemented; price only changes to an approved amount (currently India only) |
| Refresh / navigation | Reuse saved preference; otherwise use configured edge country, then INR | Implemented; requires deployment header configuration for automatic geo |
| Tampered browser amount/currency | Reject; server uses configured price | No order endpoint exists, so no payment request can be tampered with; server checkout validation remains unimplemented |
| Failed/successful/duplicate payment and fulfilment | No activation on failure; one durable activation on verified success, including duplicate webhook delivery | Not implemented or testable; no gateway, durable store or delivery workflow exists |

Razorpay’s documentation describes order creation, server-side checkout-signature verification, raw-body webhook HMAC, event deduplication and merchant approval for international payments. This project does not have credentials or infrastructure to execute payment tests. Do not describe the website as production-ready for paid orders until these scenarios are implemented and tested in Razorpay Test Mode, then revalidated with a controlled live transaction.

### Applicability decision (current evidence only)

- India is the intended primary jurisdiction based on the supplied brief’s Nagpur location; the legal operator itself remains unidentified.
- No checkout, order or collection backend is present in the inspected repository. Consumer sale/e-commerce obligations must be completed before sale; there is no current source-code basis to draft exact gateway, price, delivery or refund statements.
- E-Commerce Rules are broad enough to encompass digital products offered/sold online, but whether this actual site/business is an “e-commerce entity” and whether direct or marketplace provisions apply needs a counsel determination after the sales path is known.
- Avinn is not classified as an intermediary solely because it is software or has a website. Reassess if a user-content hosting, transmission, marketplace or platform feature is added.
- GDPR/UK GDPR/CCPA and other state laws are not presumed applicable or inapplicable from global accessibility alone. Determine targeting, customer locations, monitoring, legal entity, scale/revenue and data practices.

## 3. Compliance gap report and unresolved business information

### Publication blockers

1. **Legal seller identity:** confirm proprietor’s full legal name or entity name, business/trade name, constitution, principal business address, service/legal notice address, PAN/GSTIN where required, registered status and authority to use Avinn brand.
2. **Actual offer:** confirm whether paid product is available, release status, price/currency, GST/tax-inclusive display, supported platforms/hardware, models and capabilities per build, delivery, device/user limits, commercial-use scope, updates/support period, cancellations/refunds and payment provider.
3. **Privacy architecture:** provide desktop application/installer/updater source and network trace; document prompts/files/chat/index storage, inference endpoints, model download host, activation, telemetry, diagnostics/crash reporting, cloud functions, default/optional behaviour and deletion controls.
4. **Infrastructure and providers:** identify production host/CDN/security logs, DNS, email/support mailbox, payment, analytics, download/distribution, customer support and all subprocessors; locations, purposes, categories, retention, access and contract/transfer mechanisms.
5. **Grievance/contact:** verify a monitored customer-care email/phone and address; name and contact of required grievance officer; complaint intake, acknowledgement, copy, tracking/escalation and resolution workflow. Confirm support@avinn.ai actually routes to an accountable operator.
6. **E-commerce go-live by 1 Jan 2027:** decide direct inventory vs marketplace vs other channel; assess scope, publish amended required disclosures, implement grievance workflow and 48-hour acknowledgement / one-month resolution, National Consumer Helpline convergence, sponsored/price/ranking/search disclosures, applicable marketplace audits and invoice provisions.
7. **Consumer checkout:** present required terms, seller details, total price/taxes/charges, payment and cancellation details before payment; capture affirmative acceptance; issue durable confirmation and invoice; provide applicable digital-content withdrawal/cancellation remedies.
8. **Age and international markets:** choose age requirement, child-data safeguards and country launch/targeting plan; perform EU, UK, California and other relevant U.S. state screening, including representative and transfer needs where triggered.
9. **Newsletter:** the client-only demo control and its false success/unsubscribe claims were removed in this implementation. Keep sign-up unavailable until a real consented list, confirmation, unsubscribe and deletion pipeline exists; verify the deployed site reflects this change.
10. **Security / retention:** verify controls, incident owner and breach runbook; set purpose-based retention and legal-record schedules; document user and backup deletion, access controls and incident notification decision tree without unverified certification claims.
11. **Intellectual property / model notices:** confirm software, logo, copy, font, image and dependency ownership; inventory every shipped model/library and applicable licence; confirm whether output policies permit the stated uses.
12. **Tax and consumer disclosures:** obtain Indian GST treatment and destination-market tax advice; confirm invoice fields and seller identity display.
13. **Razorpay integration:** no pre-existing integration was found to preserve. Do not add a live order endpoint until Razorpay credentials are installed server-side, webhook secret is configured, merchant activation is verified, and a durable order/event store plus a real delivery/activation workflow are selected.

### Legal and operational gaps in draft terms

- Current terms intentionally set no final effective date, seller identity, payment processor, tax amount, refund schedule, device cap, warranty length or liability cap because those facts are missing.
- A robust clickwrap acceptance and proof of version acceptance do not exist in this repo. A footer link alone is not acceptance to an app licence.
- Consumer refund/withdrawal treatment for a downloadable AI product, including immediate supply consent, needs counsel analysis for each market.
- Proposed Nagpur forum and Indian governing law must remain subject to jurisdiction and mandatory consumer rights. No arbitration clause has been added.
- Confirm an indemnity is proportionate and fair for consumer users before publication.

### Legal and operational gaps in draft privacy notice

- The notice cannot identify controller/data fiduciary or establish privacy/grievance contacts until the operator is verified.
- Host/network records, email provider data, desktop software data and any production tags are unknown. Absence of code here must not be converted into a blanket “we collect nothing” promise.
- No lawful basis/purpose should be stated for unverified future collection. Complete a processing record and cookie scan before activating forms or analytics.
- DPDP Act/Rules obligations are staggered. Track the notification schedule and recheck each commencement milestone; do not describe uncommenced duties as presently operative or postpone readiness until they start.
- EU/UK/California and other U.S. state applicability is unresolved because no customer geography, targeting, monitoring, volume or revenue data is available.

## 4. Review checklist and version control

### Before publication

- [ ] Legal entity, proprietor, business name, principal/service address and required identifiers verified against records.
- [ ] Actual build, sales channel, features and model/library licence notices matched to the proposed terms.
- [ ] Current price, GST, fees, payment provider, checkout, delivery, cancellation/refund/withdrawal terms tested end-to-end.
- [ ] Terms acceptance is affirmative, readable, versioned, timestamped and retained; no forced arbitration or unfair waiver.
- [ ] All forms, cookies, third-party scripts, production requests, host logs and support systems scanned.
- [ ] Desktop app, installer, updater and connected workflows inspected with network capture; local/remote boundaries confirmed.
- [ ] Provider inventory, processor contracts, data locations, transfer mechanism, retention and deletion schedule approved.
- [ ] Privacy contact, grievance officer, consumer care details and complaint workflow tested.
- [ ] Age rule, children’s flows and launch market list confirmed.
- [ ] India GST and destination-market tax treatment verified by tax professional.
- [ ] DPDP commencement state checked against latest Gazette; staged readiness owner assigned.
- [ ] If in scope, 1 Jan 2027 E-Commerce Amendment duties operational and audited before effective date.
- [ ] Counsel reviews final pages, site marketing claims and clickwrap flow together; approves effective date and version.
- [ ] Remove “Publication hold / Not effective” only after all blockers close and counsel/business sign-off are recorded.

### Ongoing review

- Review every **90 days during initial launch**. Thereafter review at least annually and whenever a trigger below occurs.
- Mandatory triggers: new legislation, amendment or commencement; new country/market; sales channel, payment or pricing change; new provider or personal-data category; cloud, account, activation or telemetry feature; new model or licence; material change to data storage/deletion/security; licence, refund or warranty change; material product functionality or hardware change; incident, complaint trend or regulator direction.
- Keep approved current and prior versions, change summary, approver, publication/effective dates and review date. A page’s `last updated` date is not a substitute for review records.
- Scheduled recommendation: initial review no later than 10 March 2027 (90 days from this draft), plus a separate pre-launch review and an e-commerce amendment readiness check before 1 January 2027 if online Indian sales are in scope. Reconcile this package with any later commencement in the meantime.

### Version register

| Version | Prepared / effective | Scope and status | Legal review |
| --- | --- | --- | --- |
| 0.1 | Prepared 10 Dec 2026 / no effective date | Terms and Privacy review draft; not operative; publication hold | Not performed; pending qualified counsel and business verification |

## 5. Legal review questions

1. What is the seller’s legal form and which e-commerce provisions apply to the exact planned checkout and distribution channel?
2. For Avinn’s downloadable product, what refund/withdrawal rights and immediate-supply consent are required in India and each intended export market?
3. How should the 2026 E-Commerce Amendment’s amended definitions and provisions apply to a direct digital software seller, and which pre-launch steps must be complete on 1 January 2027?
4. What is the correct transition treatment for IT Act section 43A / SPDI Rules and DPDP section 44(2), considering the latest notifications and the actual collection of sensitive data?
5. Which DPDP notice, consent, rights, children, breach and retention duties are operative at the publication date and what readiness deadline applies to each?
6. Is an Indian or foreign representative required for any targeted EU/UK processing? Which transfer safeguard applies to each provider and destination?
7. Do California or other U.S. state privacy laws apply based on verified sales, revenue, volume and tracking data?
8. Are proposed licence restrictions, one-time purchase scope, indemnity, limitation language and Nagpur forum fair and enforceable for consumer users?
9. What consumer and GST disclosures, invoice format, tax display and seller details are required for the actual transaction type?
10. What permissions/ownership apply to every software component, model, font, image and generated-content workflow?
