import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import LegalPageChrome from "@/components/LegalPageChrome";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

export const metadata: Metadata = {
  title: "Grievance Redressal | Avinn",
  description:
    "Grievance Redressal information for Avinn (avinn.site), operated by W4Y (Proprietor: Advait Avinash Khangar), including submission instructions and consumer rights.",
  alternates: { canonical: "/grievance-redressal" },
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Grievance Redressal | Avinn",
    description:
      "Grievance Redressal for Avinn by W4Y (Proprietor: Advait Avinash Khangar).",
    url: "https://avinn.site/grievance-redressal",
  },
  twitter: { card: "summary", title: "Grievance Redressal | Avinn" },
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "accountable-entity",
    title: "Responsible business and proprietor identity",
    body: (
      <>
        <p>
          <b>{BUSINESS_CONFIG.brandName}</b> is operated by <b>{BUSINESS_CONFIG.enterpriseName}</b>, an{" "}
          {BUSINESS_CONFIG.businessStructure.toLowerCase()} owned by{" "}
          <b>{BUSINESS_CONFIG.proprietorName}</b> (Udyam Registration Number:{" "}
          <b>{BUSINESS_CONFIG.udyamNumber}</b>).
        </p>
        <p>
          <b>Business address:</b> {BUSINESS_CONFIG.address.formatted}.<br />
          <b>Grievance &amp; support email:</b>{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>.
        </p>
        <p>
          <b>Designation status:</b> {BUSINESS_CONFIG.grievance.designationNote} No separate employee or
          external grievance officer has been appointed or invented.
        </p>
      </>
    ),
  },
  {
    id: "how-to-submit",
    title: "How to submit a grievance or complaint",
    body: (
      <>
        <p>
          If you have an unresolved issue regarding a purchase, payment, refund, digital delivery, privacy
          request, or software defect, please submit a written complaint by emailing{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a> with the
          subject line <b>“Grievance – [Your Order ID / Topic]”</b>, or by writing to the business address
          above.
        </p>
        <p>Please include:</p>
        <p>
          (a) Your full name and reply email address;<br />
          (b) Your Razorpay order ID, payment ID, or support ticket reference (if applicable);<br />
          (c) A clear description of the issue and the resolution requested; and<br />
          (d) Relevant screenshots or error details (do not send full card numbers or banking passwords).
        </p>
      </>
    ),
  },
  {
    id: "acknowledgement-and-resolution",
    title: "Expected acknowledgement and resolution process",
    body: (
      <>
        <p>
          Upon receiving a grievance, the proprietor intends to log the complaint, issue an acknowledgement,
          and investigate the matter using the relevant payment or support records.
        </p>
        <p>
          <b>Pending legal &amp; operational verification:</b> Under Indian consumer protection and e-commerce
          frameworks (including the Consumer Protection (E-Commerce) Rules, 2020 and the 2026 Amendment Rules
          effective 1 January 2027, where applicable), specific statutory timelines—such as acknowledgement
          within 48 hours, issuing a recorded complaint copy/ticket number, and resolution within one
          month—may apply depending on business classification. Professional legal verification and an
          operational complaint-tracking workflow must be completed before commercial launch.
        </p>
      </>
    ),
  },
  {
    id: "consumer-rights-escalation",
    title: "Consumer rights and external escalation",
    body: (
      <>
        <p>
          Using this grievance channel does not limit or waive your statutory rights. If a consumer grievance
          is not resolved satisfactorily, you retain the right to seek remedies under the Consumer Protection
          Act, 2019 before a competent Consumer Disputes Redressal Commission, or through applicable
          statutory consumer helplines (such as the National Consumer Helpline) and data-protection
          authorities where applicable.
        </p>
        <p>
          Related pages: <Link href="/contact">Contact</Link> ·{" "}
          <Link href="/refund-policy">Refund Policy</Link> ·{" "}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link> ·{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
];

export default function GrievanceRedressalPage() {
  return (
    <LegalPageChrome>
      <LegalDocument
        kind="grievance"
        title="Grievance Redressal"
        intro="How customers can submit formal complaints or unresolved issues to W4Y (Proprietor: Advait Avinash Khangar) for Avinn."
        sections={sections}
      />
    </LegalPageChrome>
  );
}
