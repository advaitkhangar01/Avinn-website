import type { Metadata } from "next";
import localFont from "next/font/local";
import AsciiBackground from "@/components/AsciiBackground";
import "./globals.css";

const sora = localFont({
  src: "./fonts/sora-latin-wght-normal.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-sora",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://avinn.site"),
  title: "Offline AI for Your Device | Avinn — Intelligence Without Internet",
  description:
    "Avinn is an offline-first local AI workspace with one-time regional pricing. Conversational AI, voice interaction, intelligent PC search, coding assistance, document generation, and AI image generation on your device.",
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Offline AI for Your Device | Avinn",
    description: "A private, offline-first AI workspace for your device.",
    url: "https://avinn.site/",
  },
  twitter: {
    card: "summary",
    title: "Offline AI for Your Device | Avinn",
    description: "A private, offline-first AI workspace for your device.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <AsciiBackground />
        <div className="site-content">{children}</div>
      </body>
    </html>
  );
}
