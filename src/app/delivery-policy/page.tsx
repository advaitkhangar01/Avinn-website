import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import LegalPageChrome from "@/components/LegalPageChrome";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

export const metadata: Metadata = {
  title: "Digital Delivery Policy | Avinn",
  description:
    "Digital Delivery Policy for Avinn (avinn.site), operated by W4Y (Proprietor: Advait Avinash Khangar), explaining electronic software delivery and support.",
  alternates: { canonical: "/delivery-policy" },
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Digital Delivery Policy | Avinn",
    description:
      "Digital Delivery Policy for Avinn Offline AI Suite by W4Y (Proprietor: Advait Avinash Khangar).",
    url: "https://avinn.site/delivery-policy",
  },
  twitter: { card: "summary", title: "Digital Delivery Policy | Avinn" },
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "digital-product",
    title: "Electronic digital software delivery",
    body: (
      <>
        <p>
          <b>{BUSINESS_CONFIG.brandName}</b> is a digital desktop software product distributed electronically
          by <b>{BUSINESS_CONFIG.enterpriseName}</b> (Proprietor:{" "}
          <b>{BUSINESS_CONFIG.proprietorName}</b>; Udyam Registration Number:{" "}
          <b>{BUSINESS_CONFIG.udyamNumber}</b>). No physical box, USB drive, or printed media is shipped.
        </p>
        <p>
          <b>Current technical status:</b> Live payment processing and automated binary download hosting are
          not yet connected in this repository. Do not expect instant automated delivery until Razorpay
          merchant activation and verified release hosting are completed and announced on the{" "}
          <Link href="/purchase">Purchase page</Link>.
        </p>
      </>
    ),
  },
  {
    id: "what-you-receive",
    title: "What the customer receives",
    body: (
      <>
        <p>Upon a verified purchase, the customer is intended to receive:</p>
        <p>
          (a) Access to the {BUSINESS_CONFIG.brandName} installer package for the selected supported platform
          (<b>Windows</b> or <b>macOS</b>);<br />
          (b) A server-verified purchase confirmation and order reference; and<br />
          (c) Release/installation instructions and applicable third-party model notices.
        </p>
      </>
    ),
  },
  {
    id: "where-available",
    title: "Where the download is available",
    body: (
      <>
        <p>
          Download access is only provided <b>after</b> server-side verification of payment (signature,
          amount, currency, and order identity). Unverified or failed payments never unlock paid download
          access.
        </p>
        <p>
          The final delivery channel—whether a time-limited signed download link on the post-payment
          confirmation screen, an email delivery link sent to the purchase email address, or both—is pending
          final infrastructure confirmation by the proprietor.
        </p>
      </>
    ),
  },
  {
    id: "licence-key",
    title: "Licence keys and activation",
    body: (
      <>
        <p>
          <b>Pending confirmation:</b> Whether a commercial release requires a unique licence key or online
          activation step, or ships as a signed offline installer without online activation, is awaiting
          business and engineering confirmation. Any activation requirement and device limit will be clearly
          disclosed on the <Link href="/purchase">Purchase page</Link> before checkout is enabled.
        </p>
      </>
    ),
  },
  {
    id: "delivery-time",
    title: "Expected delivery time after successful payment",
    body: (
      <>
        <p>
          Once automated fulfilment and Razorpay webhooks are connected in production, electronic delivery is
          intended to occur promptly after server-side payment verification. Because automated fulfilment is
          not yet wired to live binaries, this policy does not guarantee instant delivery at this stage.
        </p>
      </>
    ),
  },
  {
    id: "download-failure",
    title: "If a download fails or link expires",
    body: (
      <>
        <p>
          If your payment is verified but your download fails, times out, becomes corrupted, or a download
          link expires before you complete installation, please contact support with your full name, purchase
          email address, and Razorpay order/payment reference so we can verify your order and reissue access.
        </p>
      </>
    ),
  },
  {
    id: "support-contact",
    title: "Delivery support contact",
    body: (
      <>
        <p>
          <b>Email:</b> <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>
          <br />
          <b>Contact form:</b> <Link href="/contact">Contact page</Link> (select “Installation assistance” or
          “Purchase enquiry”)
          <br />
          <b>Address:</b> {BUSINESS_CONFIG.address.formatted}
        </p>
      </>
    ),
  },
];

export default function DeliveryPolicyPage() {
  return (
    <LegalPageChrome>
      <LegalDocument
        kind="delivery"
        title="Digital Delivery Policy"
        intro="How Avinn software installers, purchase confirmations, and any licence credentials are delivered electronically after verified payment."
        sections={sections}
      />
    </LegalPageChrome>
  );
}
