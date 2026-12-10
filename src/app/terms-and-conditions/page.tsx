import type { Metadata } from "next";
import Link from "next/link";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import LegalPageChrome from "@/components/LegalPageChrome";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions | Avinn",
  description:
    "Terms and Conditions governing the Avinn website (avinn.site) and Avinn Offline AI Suite, operated by W4Y (Proprietor: Advait Avinash Khangar).",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Terms & Conditions | Avinn",
    description:
      "Terms and Conditions for Avinn Offline AI Suite by W4Y (Proprietor: Advait Avinash Khangar).",
    url: "https://avinn.site/terms-and-conditions",
  },
  twitter: { card: "summary", title: "Terms & Conditions | Avinn" },
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    id: "seller-identity",
    title: "Seller, proprietor and enterprise identity",
    body: (
      <>
        <p>
          These Terms &amp; Conditions (“Terms”) govern your access to the website at{" "}
          <a href={BUSINESS_CONFIG.websiteUrl}>{BUSINESS_CONFIG.websiteUrl}</a> (“Website”) and, when
          commercially offered, your purchase and use of the <b>{BUSINESS_CONFIG.brandName}</b> desktop
          software (“Software” or “Application”).
        </p>
        <p>
          <b>{BUSINESS_CONFIG.brandName}</b> is the product and public-facing brand operated by{" "}
          <b>{BUSINESS_CONFIG.enterpriseName}</b>, an {BUSINESS_CONFIG.businessStructure.toLowerCase()} owned
          and operated by <b>{BUSINESS_CONFIG.proprietorName}</b> (Proprietor). {BUSINESS_CONFIG.enterpriseName}{" "}
          is registered under Udyam Registration Number <b>{BUSINESS_CONFIG.udyamNumber}</b> (
          {BUSINESS_CONFIG.businessClassification}; major activity: {BUSINESS_CONFIG.majorActivity}).{" "}
          {BUSINESS_CONFIG.brandName} and {BUSINESS_CONFIG.enterpriseName} are not a private limited company,
          limited liability partnership, or separately incorporated corporate entity.
        </p>
        <p>
          <b>Principal business address:</b> {BUSINESS_CONFIG.address.formatted}.<br />
          <b>Customer support email:</b>{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>.<br />
          <b>Tax registration status:</b> {BUSINESS_CONFIG.gst.statusLabel}.
        </p>
      </>
    ),
  },
  {
    id: "product-description",
    title: "Product description and intended functionality",
    body: (
      <>
        <p>
          {BUSINESS_CONFIG.brandName} is designed as an offline-first local AI workspace intended to provide
          conversational AI and local AI image interpretation (where supported by an installed vision model) on
          compatible user hardware. Avinn does not offer AI image generation.
        </p>
        <p>
          “Offline-first” describes local AI inference and local file processing after the Software and any
          required local model files are installed on your device. Initial software download, model downloads,
          software updates, purchase/checkout, optional diagnostics (if enabled), licence activation (if
          implemented), and customer support communications require an internet connection. Feature
          availability may vary by release version, operating system, and device hardware.
        </p>
      </>
    ),
  },
  {
    id: "system-requirements",
    title: "System requirements and supported platforms",
    body: (
      <>
        <p>
          The purchase page currently lists <b>Windows</b> and <b>macOS</b> as target desktop platforms.
          Specific minimum hardware requirements (CPU, RAM, GPU/VRAM, available disk storage, and OS version
          levels) depend on the final release build and selected local AI models and will be published with
          each release before commercial checkout is enabled.
        </p>
        <p>
          Local AI performance, memory usage, and generation quality depend directly on your hardware
          configuration and the size/quantisation of the models you run. You are responsible for verifying
          hardware compatibility before completing a purchase.
        </p>
      </>
    ),
  },
  {
    id: "purchase-and-payment",
    title: "Purchase process and payment",
    body: (
      <>
        <p>
          Commercial purchases are initiated exclusively through the dedicated{" "}
          <Link href="/purchase">Purchase page</Link>. Before proceeding to payment, you must provide accurate
          billing and contact details and affirmatively accept these Terms, the{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>, the{" "}
          <Link href="/refund-policy">Refund and Cancellation Policy</Link>, and the{" "}
          <Link href="/delivery-policy">Digital Delivery Policy</Link>.
        </p>
        <p>
          Online payments, when enabled, are intended to be processed through Razorpay. Order totals and
          currencies are determined and validated server-side. No order is confirmed or fulfilled until
          payment is verified server-side. Currently, live Razorpay merchant credentials and automated binary
          fulfilment are pending configuration, so live transactions are disabled when gateway credentials are
          absent.
        </p>
      </>
    ),
  },
  {
    id: "pricing-and-taxes",
    title: "Pricing and applicable taxes",
    body: (
      <>
        <p>
          The configured base price for India is <b>₹5,000 INR</b> as a one-time purchase. International
          regional prices remain unconfigured (pending business approval and Razorpay international payment
          activation) and are not enabled for checkout.
        </p>
        <p>
          <b>GST and tax notice:</b> {BUSINESS_CONFIG.gst.taxTreatmentNote} If tax registration status or
          applicable indirect tax rules change in the future, applicable taxes will be clearly itemized before
          payment confirmation.
        </p>
      </>
    ),
  },
  {
    id: "lifetime-use-licence",
    title: "One-time purchase and lifetime-use licence",
    body: (
      <>
        <p>
          Upon verified payment, {BUSINESS_CONFIG.enterpriseName} grants you a limited, non-exclusive,
          non-transferable, revocable (only for material breach as stated below) licence to install and use the
          purchased version of the {BUSINESS_CONFIG.brandName} Software for personal or internal business
          purposes, with <b>lifetime-use rights</b> for that purchased version.
        </p>
        <p>
          <b>Important licence distinction:</b> A one-time purchase with lifetime-use rights does{" "}
          <b>not</b> automatically include or promise:
        </p>
        <p>
          (a) lifetime software updates or patches;<br />
          (b) lifetime technical support;<br />
          (c) unlimited future feature releases or major version upgrades; or<br />
          (d) unlimited device installations.
        </p>
        <p>
          <b>Unresolved licence details awaiting business approval:</b> The exact permitted device count per
          licence, hardware-change/deactivation transfer rules, and the duration of included minor updates
          must be confirmed by the proprietor and stated on the purchase offer before live commercial launch.
        </p>
      </>
    ),
  },
  {
    id: "licence-restrictions",
    title: "Licence restrictions and prohibited activities",
    body: (
      <>
        <p>
          Except to the extent expressly permitted by mandatory applicable law or an applicable open-source
          licence, you may not:
        </p>
        <p>
          (a) sell, rent, lease, sublicense, redistribute, or host the Software as a commercial cloud or
          multi-tenant service;<br />
          (b) remove or alter copyright, trademark, or proprietary notices;<br />
          (c) bypass, disable, or circumvent any licence verification or technical protection mechanism; or<br />
          (d) reverse engineer, decompile, or disassemble proprietary Avinn components, except where
          non-waivable law permits interoperability or security research.
        </p>
      </>
    ),
  },
  {
    id: "installation-and-activation",
    title: "Software installation and activation",
    body: (
      <>
        <p>
          The delivery and installation workflow—including whether the purchased build uses a licence key,
          online activation check, or signed installer package—is described in the{" "}
          <Link href="/delivery-policy">Digital Delivery Policy</Link>. Where activation is implemented, an
          internet connection may be required for initial verification.
        </p>
      </>
    ),
  },
  {
    id: "updates-and-upgrades",
    title: "Updates and upgrades",
    body: (
      <>
        <p>
          Any maintenance updates, security patches, or feature upgrades are provided at the discretion of{" "}
          {BUSINESS_CONFIG.enterpriseName} unless a specific update period is expressly stated in the
          purchase offer. Major new versions or separately packaged modules may be offered separately.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property rights",
    body: (
      <>
        <p>
          As between you and {BUSINESS_CONFIG.enterpriseName}, all rights, title, and interest in the{" "}
          {BUSINESS_CONFIG.brandName} name, logo, Website design, documentation, and Avinn-authored Software
          remain with {BUSINESS_CONFIG.proprietorName} / {BUSINESS_CONFIG.enterpriseName}. Third-party
          models, runtimes, fonts, and open-source libraries bundled with or used alongside the Software remain
          the property of their respective licensors and are governed by their own licence terms.
        </p>
        <p>
          You retain all rights you hold in your own prompts, files, source code, and inputs. Output ownership
          and legal protectability depend on applicable law and the terms of any underlying third-party AI
          model.
        </p>
      </>
    ),
  },
  {
    id: "user-responsibilities",
    title: "User responsibilities",
    body: (
      <>
        <p>
          You are responsible for maintaining backups of your important files, ensuring you have the legal
          right to process any documents or code you feed into local models, and reviewing AI-generated
          outputs before relying on them. AI outputs may be inaccurate, incomplete, or unsuitable for
          high-stakes legal, medical, financial, or safety-critical decisions.
        </p>
        <p>
          You agree not to use the Website or Software for unlawful purposes, malware creation, infringement of
          third-party rights, or abuse of payment or support systems.
        </p>
      </>
    ),
  },
  {
    id: "limitations-and-compatibility",
    title: "Product limitations and compatibility",
    body: (
      <>
        <p>
          Operating-system updates, driver changes, insufficient memory, or third-party model limitations may
          affect Software behaviour. {BUSINESS_CONFIG.enterpriseName} does not guarantee that every model or
          feature will operate identically across all hardware configurations.
        </p>
      </>
    ),
  },
  {
    id: "refund-and-cancellation",
    title: "Refund and cancellation policy",
    body: (
      <>
        <p>
          Refunds, cancellations, duplicate payments, and statutory consumer remedies are governed by the{" "}
          <Link href="/refund-policy">Refund and Cancellation Policy</Link>. Nothing in these Terms waives
          non-waivable consumer rights under Indian law.
        </p>
      </>
    ),
  },
  {
    id: "technical-support",
    title: "Technical support",
    body: (
      <>
        <p>
          Support enquiries may be submitted via our <Link href="/contact">Contact page</Link> or by emailing{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a>. Specific
          support response times and supported-version windows are pending business approval and are not
          guaranteed as lifetime commitments.
        </p>
      </>
    ),
  },
  {
    id: "warranties",
    title: "Warranty disclaimers, subject to applicable law",
    body: (
      <>
        <p>
          To the fullest extent permitted by applicable law, and subject to any express written commitment on
          the final purchase offer, the Website and Software are provided “as is” and “as available” without
          implied warranties of merchantability, fitness for a particular purpose, or uninterrupted operation.
        </p>
        <p>
          Nothing in these Terms excludes, restricts, or modifies any consumer guarantee, warranty, or remedy
          that cannot lawfully be excluded under the Consumer Protection Act, 2019 or other mandatory law.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability, subject to applicable law",
    body: (
      <>
        <p>
          Nothing in these Terms excludes or limits liability for fraud, wilful misconduct, death or personal
          injury caused by negligence, or any liability that cannot lawfully be excluded or limited.
        </p>
        <p>
          Subject to mandatory law, {BUSINESS_CONFIG.enterpriseName} and {BUSINESS_CONFIG.proprietorName}{" "}
          shall not be liable for indirect, incidental, or consequential losses, loss of data resulting from
          failure to maintain backups, or reliance on unverified AI outputs. Any aggregate monetary liability
          cap is subject to legal counsel review prior to commercial publication.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Privacy and data handling",
    body: (
      <>
        <p>
          Our collection, use, and protection of personal data in connection with the Website, purchases, and
          support are described in our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Dispute resolution, governing law and consumer rights",
    body: (
      <>
        <p>
          These Terms are governed by the laws of India, without displacing any mandatory consumer-protection
          rights applicable to you. Before initiating formal proceedings, we encourage you to contact us
          through our <Link href="/grievance-redressal">Grievance Redressal</Link> channel so we can attempt
          to resolve the matter promptly.
        </p>
        <p>
          Subject to mandatory consumer-forum jurisdiction, courts at Nagpur, Maharashtra, India shall have
          jurisdiction over disputes arising out of these Terms. Nothing in these Terms restricts your right
          to approach a competent Consumer Disputes Redressal Commission or statutory authority.
        </p>
      </>
    ),
  },
  {
    id: "grievance-contact",
    title: "Contact and grievance redressal information",
    body: (
      <>
        <p>
          For general enquiries, purchase support, or formal grievances, please contact{" "}
          <b>{BUSINESS_CONFIG.proprietorName}</b> ({BUSINESS_CONFIG.enterpriseName} /{" "}
          {BUSINESS_CONFIG.brandName}) at{" "}
          <a href={`mailto:${BUSINESS_CONFIG.supportEmail}`}>{BUSINESS_CONFIG.supportEmail}</a> or{" "}
          {BUSINESS_CONFIG.address.formatted}. See our{" "}
          <Link href="/grievance-redressal">Grievance Redressal</Link> and{" "}
          <Link href="/contact">Contact</Link> pages for full submission details.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageChrome>
      <LegalDocument
        kind="terms"
        title="Terms & Conditions"
        intro="Terms governing the Avinn website and the proposed one-time purchase licence for the Avinn Offline AI Suite, operated by W4Y (Proprietor: Advait Avinash Khangar)."
        sections={sections}
      />
    </LegalPageChrome>
  );
}
