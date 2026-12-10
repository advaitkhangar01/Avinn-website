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
  title: "Offline AI Assistant for Your Device | Avinn — Private Desktop AI",
  description:
    "Avinn is an offline-first local AI chatbot and private desktop AI assistant for Windows and macOS. Interact with your local AI assistant and use offline image interpretation for local image understanding without cloud AI services.",
  openGraph: {
    type: "website",
    siteName: "Avinn",
    title: "Offline AI Assistant for Your Device | Avinn",
    description:
      "A private desktop AI and offline AI assistant with local image interpretation.",
    url: "https://avinn.site/",
  },
  twitter: {
    card: "summary",
    title: "Offline AI Assistant for Your Device | Avinn",
    description:
      "A private desktop AI and offline AI assistant with local image interpretation.",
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
