import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import LegalPageChrome from "@/components/LegalPageChrome";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Avinn",
  description:
    "Refund and Cancellation Policy for Avinn (avinn.site), operated by W4Y (Proprietor: Advait Avinash Khangar), including proposed 14-day review terms and open owner approvals.",
  alternates: { canonical: "/refund-policy" },
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Refund & Cancellation Policy | Avinn",
    description:
      "Refund and Cancellation Policy for Avinn Offline AI Suite by W4Y (Proprietor: Advait Avinash Khangar).",
    url: "https://avinn.site/refund-policy",
  },
  twitter: { card: "summary", title: "Refund & Cancellation Policy | Avinn" },
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview and seller identity",
    body: (
      <>
        <p>
          This Refund and Cancellation Policy applies to purchases of the <b>{BUSINESS_CONFIG.brandName}</b>{" "}
          desktop software offered by <b>{BUSINESS_CONFIG.enterpriseName}</b> (Proprietor:{" "}
          <b>{BUSINESS_CONFIG.proprietorName}</b>; Udyam Registration Number:{" "}
          <b>{BUSINESS_CONFIG.udyamNumber}</b>; Address: {BUSINESS_CONFIG.address.formatted}).
        </p>
        <p>
          <b>Current policy status:</b> The business intention is to consider eligible refund requests within{" "}
          <b>{BUSINESS_CONFIG.refundPolicy.proposedWindowDays} days</b>. This page sets out the proposed
          framework and explicitly identifies operational rules that still require owner and legal approval
          before live payments are enabled.
        </p>
      </>
    ),
  },
  {
    id: "fourteen-day-window",
    title: "Proposed 14-day refund consideration window",
    body: (
      <>
        <p>
          {BUSINESS_CONFIG.enterpriseName} intends to evaluate eligible refund requests submitted within{" "}
          <b>14 days</b>. This intention is not yet a finalized unconditional guarantee. Before commercial
          checkout is activated, the proprietor must confirm:
        </p>
        <p>
          (a) <b>When the 14-day period begins:</b> Whether the 14-day window starts from the date of
          verified payment or from the date the digital download/licence is made available;<br />
          (b) <b>Eligibility criteria:</b> Whether refunds apply to unused licences, verified technical
          incompatibility on supported hardware, or broader change-of-mind requests;<br />
          (c) <b>Troubleshooting or replacement first:</b> Whether customers are asked to allow reasonable
          support troubleshooting or a replacement installer before a refund is approved for technical issues.
        </p>
      </>
    ),
  },
  {
    id: "technical-failures",
    title: "Technical failures and hardware compatibility",
    body: (
      <>
        <p>
          If the Software fails to install, launch, or perform its core documented offline functions on a
          supported operating system (Windows or macOS) that meets published minimum hardware specifications,
          customers may contact{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a> or use the{" "}
          <Link href="/contact">Contact page</Link> (selecting “Refund request” or “Technical support”).
        </p>
        <p>
          Whether a technical failure qualifies for an immediate refund or undergoes initial support
          diagnostics/replacement first is awaiting owner confirmation and will be stated clearly before live
          checkout opens.
        </p>
      </>
    ),
  },
  {
    id: "duplicate-and-unauthorized",
    title: "Duplicate, failed, or unauthorized payments",
    body: (
      <>
        <p>
          <b>Duplicate payments:</b> Our checkout architecture includes server-side order verification and
          idempotency controls. If a customer is inadvertently charged more than once for the same order due
          to a gateway or network interruption, the duplicate charge will be investigated using the Razorpay
          order ID and payment ID and refunded upon verification.
        </p>
        <p>
          <b>Failed payments:</b> If an amount is debited from your bank/card/UPI account while the order
          remains unconfirmed, payment gateways typically reverse unsettled debits automatically; if not
          reversed, contact us with your transaction reference so we can verify the status with Razorpay.
        </p>
        <p>
          <b>Unauthorized payments:</b> Suspected unauthorized transactions should be reported immediately to
          your bank/card issuer and to{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a> with the
          transaction reference.
        </p>
      </>
    ),
  },
  {
    id: "cancellations",
    title: "Order cancellations",
    body: (
      <>
        <p>
          Because {BUSINESS_CONFIG.brandName} is a digital software product delivered electronically, once
          delivery or licence provisioning has occurred, cancellation is handled through the refund request
          process above rather than physical return. If an order has not yet been fulfilled or payment has not
          been captured, you may request cancellation by emailing{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a> with your
          order reference.
        </p>
      </>
    ),
  },
  {
    id: "processing-timelines",
    title: "Refund processing timelines",
    body: (
      <>
        <p>
          <b>Awaiting owner confirmation:</b> Exact internal review turnaround times (for example, how many
          business days after a request is submitted) and Razorpay settlement timelines (typically several
          business days depending on bank/UPI/card issuer once initiated) will be confirmed and published
          before live checkout is enabled. Approved refunds will be issued to the original payment method
          used at checkout.
        </p>
      </>
    ),
  },
  {
    id: "statutory-rights",
    title: "Statutory consumer rights",
    body: (
      <>
        <p>
          Nothing in this Refund and Cancellation Policy excludes, restricts, or waives any mandatory
          consumer right, remedy, or statutory protection available to you under the Consumer Protection Act,
          2019 or other applicable law.
        </p>
      </>
    ),
  },
  {
    id: "how-to-request",
    title: "How to submit a refund request",
    body: (
      <>
        <p>
          To submit a refund or cancellation enquiry, please contact us with your full name, purchase email
          address, Razorpay order ID / payment ID, and reason for the request:
        </p>
        <p>
          <b>Email:</b> <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>
          <br />
          <b>Web form:</b> <Link href="/contact">Contact page</Link> (select “Refund request”)
          <br />
          <b>Escalation:</b> <Link href="/grievance-redressal">Grievance Redressal</Link>
        </p>
      </>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageChrome>
      <LegalDocument
        kind="refund"
        title="Refund & Cancellation Policy"
        intro="How refund, cancellation, duplicate-payment, and technical-failure requests are intended to be handled for Avinn purchases."
        sections={sections}
      />
    </LegalPageChrome>
  );
}
