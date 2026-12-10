import { Suspense } from "react";
import { headers } from "next/headers";
import type { Metadata } from "next";
import PurchasePageClient from "@/components/PurchasePageClient";
import { regionForCookie, regionForCountryCode } from "@/data/regionalPricing";
import { countryFromTrustedHeaders } from "@/lib/geolocation";
import { getRazorpayConfigStatus } from "@/lib/razorpay";

export const metadata: Metadata = {
  title: "Purchase Avinn | Avinn",
  description:
    "Purchase Avinn Offline AI Suite (one-time ₹5,000 INR in India) from W4Y (Proprietor: Advait Avinash Khangar).",
  alternates: { canonical: "/purchase" },
  robots: { index: false, follow: true },
};

export default function PurchasePage() {
  return (
    <Suspense
      fallback={
        <main className="regional-price-loading" aria-live="polite">
          Loading purchase options…
        </main>
      }
    >
      <RequestAwarePurchasePage />
    </Suspense>
  );
}

async function RequestAwarePurchasePage() {
  const requestHeaders = await headers();
  const detectedCountry = countryFromTrustedHeaders(requestHeaders);
  const savedRegion = regionForCookie(requestHeaders.get("cookie"));
  const initialRegionId = savedRegion ?? regionForCountryCode(detectedCountry);
  const razorpayStatus = getRazorpayConfigStatus();

  return (
    <PurchasePageClient
      initialRegionId={initialRegionId}
      razorpayConfigured={razorpayStatus.checkoutReady}
    />
  );
}
