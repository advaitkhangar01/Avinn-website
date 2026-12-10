import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import LegalPageChrome from "@/components/LegalPageChrome";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

export const metadata: Metadata = {
  title: "Privacy Policy | Avinn",
  description:
    "Privacy Policy for Avinn (avinn.site), operated by W4Y (Proprietor: Advait Avinash Khangar), explaining website, purchase, payment, and local-AI data boundaries.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Privacy Policy | Avinn",
    description:
      "Privacy Policy for Avinn (avinn.site) by W4Y (Proprietor: Advait Avinash Khangar).",
    url: "https://avinn.site/privacy-policy",
  },
  twitter: { card: "summary", title: "Privacy Policy | Avinn" },
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "fiduciary",
    title: "Data fiduciary and scope",
    body: (
      <>
        <p>
          This Privacy Policy explains how <b>{BUSINESS_CONFIG.enterpriseName}</b> (Proprietor:{" "}
          <b>{BUSINESS_CONFIG.proprietorName}</b>; Udyam Registration Number:{" "}
          <b>{BUSINESS_CONFIG.udyamNumber}</b>), operating the <b>{BUSINESS_CONFIG.brandName}</b> brand at{" "}
          <a href={BUSINESS_CONFIG.websiteUrl}>{BUSINESS_CONFIG.websiteUrl}</a>, handles personal data when
          you visit the Website, submit a support enquiry, or initiate a software purchase.
        </p>
        <p>
          <b>Business address:</b> {BUSINESS_CONFIG.address.formatted}.<br />
          <b>Privacy &amp; support contact:</b>{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>.
        </p>
      </>
    ),
  },
  {
    id: "website-visits",
    title: "Information collected during website visits",
    body: (
      <>
        <p>
          When you access <a href={BUSINESS_CONFIG.websiteUrl}>{BUSINESS_CONFIG.websiteUrl}</a>, our
          hosting, CDN, and edge network infrastructure (configured for Cloudflare Workers) may automatically
          process standard technical request metadata such as your IP address, browser user-agent, requested
          URL, timestamp, and—when configured—an edge country header used solely to select the initial
          display pricing region.
        </p>
        <p>
          We do not run third-party advertising trackers or behavioural analytics SDKs in the inspected
          website source code. Server/CDN access log retention is governed by the hosting provider’s
          operational configuration.
        </p>
      </>
    ),
  },
  {
    id: "purchase-info",
    title: "Information collected during purchase",
    body: (
      <>
        <p>
          When you use the <Link href="/purchase">Purchase page</Link>, we collect only the information
          necessary to validate your order, record legal consent, comply with accounting/tax obligations, and
          deliver your software licence:
        </p>
        <p>
          (a) <b>Identity &amp; contact:</b> Full name and email address;<br />
          (b) <b>Billing details:</b> Country, state/region, billing address, postal code, and optional
          organisation name;<br />
          (c) <b>Order &amp; consent metadata:</b> Selected platform (Windows or macOS), server-determined
          currency and amount, Razorpay order ID, payment ID, payment status, consent checkboxes accepted,
          policy version identifiers, and UTC timestamp.
        </p>
      </>
    ),
  },
  {
    id: "razorpay",
    title: "Payment processing by Razorpay",
    body: (
      <>
        <p>
          Online payments, when enabled, are processed through <b>Razorpay</b>. When you proceed to payment,
          payment instrument details (such as UPI ID, card details, net-banking credentials, or wallet tokens)
          are collected and processed directly by Razorpay within Razorpay’s checkout environment.{" "}
          {BUSINESS_CONFIG.enterpriseName} does not receive or store your full card numbers, CVV, or banking
          passwords.
        </p>
        <p>
          Razorpay independently processes and retains transaction records, fraud-prevention telemetry, and
          payment metadata in accordance with Razorpay’s own privacy policy, RBI/payment-network rules, and
          applicable law. We receive and store transaction references (order ID, payment ID, verification
          signature status, and payment status) to verify and fulfil your order.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and regional pricing preferences",
    body: (
      <>
        <p>
          When you manually select a country or currency in the regional pricing selector, the Website sets a
          first-party functional cookie named <code>avinn_region</code> (Path=<code>/</code>,{" "}
          <code>SameSite=Lax</code>, <code>Secure</code> over HTTPS, max age 1 year) to remember your
          display preference across page loads.
        </p>
        <p>
          You can clear or block cookies through your browser settings at any time. No third-party
          advertising cookies are set by the Website application code.
        </p>
      </>
    ),
  },
  {
    id: "local-vs-network",
    title: "Local AI inference vs. network-connected workflows",
    body: (
      <>
        <p>
          Avinn is designed as an offline-first local-LLM product. However, it is important to distinguish
          clearly between workflows that are intended to run on-device and workflows that involve network
          communication:
        </p>
        <p>
          <b>Intended local workflows:</b> Local AI inference, local prompt processing, local AI image
          interpretation (when a supported vision model is installed), and local user-file indexing/search
          inside the desktop application are designed to execute on your own computer without sending prompts
          or image attachments to cloud-based AI services.<br />
          <b>Image attachment handling:</b> Image interpretation requires an installed vision model on your
          device. Local retention, temporary caching, or deletion of attached images inside the desktop
          application depends on the desktop release&apos;s local storage implementation.<br />
          <b>Network-connected workflows:</b> Website visits, purchasing and payment processing via Razorpay,
          downloading software installers or model packages, checking for or downloading software updates,
          licence activation (if implemented in a release), optional diagnostics (if ever enabled), and
          customer support emails involve network transmissions.
        </p>
        <p>
          Because the desktop application binary and its updater/activation endpoints are outside this Website
          repository, this policy does not claim that zero bytes are transmitted across all desktop features
          until the shipped desktop build has undergone independent network-trace verification.
        </p>
      </>
    ),
  },
  {
    id: "diagnostics",
    title: "Optional diagnostics and telemetry",
    body: (
      <>
        <p>
          The Website contains no third-party telemetry or crash-reporting SDK. If optional crash diagnostics
          or update checks are included in any desktop release of Avinn, they will be documented in the
          release-specific notice and, where required by law, made opt-in with clear disclosure of what is
          transmitted.
        </p>
      </>
    ),
  },
  {
    id: "support-comms",
    title: "Customer support communications",
    body: (
      <>
        <p>
          If you contact us through the <Link href="/contact">Contact page</Link> or email{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>, we process
          your name, email address, inquiry category, subject, message, and any attachments you choose to
          send in order to respond to your request, troubleshoot issues, or handle refund/grievance claims.
        </p>
      </>
    ),
  },
  {
    id: "storage-and-retention",
    title: "Data storage and retention",
    body: (
      <>
        <p>
          Purchase records, consent timestamps, policy versions, and payment references are retained only for
          as long as necessary to fulfil the software licence, handle refunds or disputes, and comply with
          applicable Indian accounting, tax, and e-commerce record-keeping obligations. Support communications
          are retained as needed to resolve enquiries and maintain a record of customer-care interactions.
        </p>
        <p>
          Specific retention durations for production order databases and support mailboxes must be finalised
          and documented prior to commercial launch.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Data security",
    body: (
      <>
        <p>
          We implement server-side validation, HTTPS transport, environment-isolated gateway secrets, and
          HMAC-SHA256 cryptographic signature verification for payment callbacks and webhooks. No method of
          electronic transmission or storage is 100% secure, and we maintain an incident-response process to
          investigate and address any suspected personal-data breach as required by law.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Data sharing and third-party providers",
    body: (
      <>
        <p>We do not sell your personal data. Personal data may be shared only with:</p>
        <p>
          (a) <b>Payment processors:</b> Razorpay, to process and verify payments;<br />
          (b) <b>Infrastructure &amp; hosting providers:</b> Cloudflare / hosting providers, to serve the
          Website and protect against abuse;<br />
          (c) <b>Email / support providers:</b> Used to receive and respond to{" "}
          {BUSINESS_CONFIG.supportEmail} communications;<br />
          (d) <b>Legal authorities:</b> Where required by applicable law, court order, or statutory
          obligation.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "User rights and privacy requests",
    body: (
      <>
        <p>
          Subject to applicable law (including India’s Digital Personal Data Protection Act, 2023 as its
          provisions commence, and applicable destination-market laws where triggered), you may request access
          to information about your personal data, correction of inaccurate data, erasure of data no longer
          required for legal or contractual purposes, or grievance redressal.
        </p>
        <p>
          To submit a privacy request, email{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a> with the
          subject “Privacy Request” or use our <Link href="/contact">Contact page</Link> (selecting
          “Privacy-related request”). We may verify your identity before acting on a request.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International data transfers",
    body: (
      <>
        <p>
          Our business operates from Nagpur, Maharashtra, India. Hosting, CDN, or email service providers may
          process technical or communication metadata on servers located outside your region. Where
          applicable law imposes cross-border transfer requirements, we will implement appropriate
          contractual or statutory safeguards before enabling international sales.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children’s privacy",
    body: (
      <>
        <p>
          The Website and Software are not directed at children under 18 years of age (or the applicable age
          of digital consent in your jurisdiction). We do not knowingly collect personal data from children
          without verifiable parental or guardian consent.
        </p>
      </>
    ),
  },
  {
    id: "updates",
    title: "Changes to this Privacy Policy",
    body: (
      <>
        <p>
          We may update this Privacy Policy to reflect changes in our practices, technology, or legal
          requirements. Each update will carry a new version number and updated date. Material changes will be
          communicated appropriately before taking effect.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Privacy contact information",
    body: (
      <>
        <p>
          <b>Proprietor / Data Fiduciary:</b> {BUSINESS_CONFIG.proprietorName} (
          {BUSINESS_CONFIG.enterpriseName} / {BUSINESS_CONFIG.brandName})<br />
          <b>Address:</b> {BUSINESS_CONFIG.address.formatted}
          <br />
          <b>Email:</b>{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>
          <br />
          <b>Grievance channel:</b> <Link href="/grievance-redressal">Grievance Redressal</Link>
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageChrome>
      <LegalDocument
        kind="privacy"
        title="Privacy Policy"
        intro="How W4Y (Proprietor: Advait Avinash Khangar) handles personal data across the Avinn website, purchases, Razorpay payment processing, and support communications."
        sections={sections}
      />
    </LegalPageChrome>
  );
}
