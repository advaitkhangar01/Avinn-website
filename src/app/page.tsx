import { Suspense } from "react";
import { headers } from "next/headers";
import HomePageClient from "@/components/HomePageClient";
import { regionForCookie, regionForCountryCode } from "@/data/regionalPricing";
import { countryFromTrustedHeaders } from "@/lib/geolocation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <Suspense fallback={<main className="regional-price-loading" aria-live="polite">Checking regional pricing…</main>}>
      <RequestAwareHomePage />
    </Suspense>
  );
}

async function RequestAwareHomePage() {
  const requestHeaders = await headers();
  const detectedCountry = countryFromTrustedHeaders(requestHeaders);
  const savedRegion = regionForCookie(requestHeaders.get("cookie"));
  const initialRegionId = savedRegion ?? regionForCountryCode(detectedCountry);

  return <HomePageClient initialRegionId={initialRegionId} />;
}
