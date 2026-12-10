"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { formatRegionalPrice, getRegionalPrice, type RegionId } from "@/data/regionalPricing";

type PricingContextValue = {
  regionId: RegionId;
  currency: string;
  regionLabel: string;
  amountMinor: number | null;
  formattedAmount: string | null;
  priceText: string;
  configured: boolean;
  setRegionId: (regionId: RegionId) => void;
};

const defaultRegion = getRegionalPrice("IN");
const PricingContext = createContext<PricingContextValue>({
  regionId: "IN",
  currency: defaultRegion.currency,
  regionLabel: defaultRegion.label,
  amountMinor: defaultRegion.amountMinor,
  formattedAmount: formatRegionalPrice(defaultRegion),
  priceText: "₹5,000",
  configured: true,
  setRegionId: () => undefined,
});

export function PricingProvider({ initialRegionId, children }: { initialRegionId: RegionId; children: ReactNode }) {
  const [regionId, setRegionIdState] = useState(initialRegionId);
  const value = useMemo(() => {
    const price = getRegionalPrice(regionId);
    const formattedAmount = formatRegionalPrice(price);
    return {
      regionId,
      currency: price.currency,
      regionLabel: price.label,
      amountMinor: price.amountMinor,
      formattedAmount,
      priceText: formattedAmount ?? `${price.currency} price not set`,
      configured: price.amountMinor !== null,
      setRegionId: (nextRegion: RegionId) => {
        setRegionIdState(nextRegion);
        document.cookie = `avinn_region=${encodeURIComponent(nextRegion)}; Max-Age=31536000; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
      },
    };
  }, [regionId]);

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export function usePricing() {
  return useContext(PricingContext);
}

export function useLocalizedPriceText(text: string) {
  const { priceText } = usePricing();
  return useMemo(() => text.replaceAll("₹5,000", priceText), [text, priceText]);
}
