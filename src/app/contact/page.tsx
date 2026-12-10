import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Avinn | Avinn",
  description:
    "Contact Avinn and W4Y (Proprietor: Advait Avinash Khangar) for purchase enquiries, installation assistance, technical support, or privacy requests.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Contact Avinn | Avinn",
    description: "Get in touch with Avinn customer support (support@avinn.ai).",
    url: "https://avinn.site/contact",
  },
  twitter: { card: "summary", title: "Contact Avinn | Avinn" },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  const contactDeliveryConfigured = Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());
  return <ContactPageClient contactDeliveryConfigured={contactDeliveryConfigured} />;
}
