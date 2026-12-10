export type RegionId = "IN" | "US" | "GB" | "EU" | "CA" | "AU" | "AE" | "SG" | "OTHER";

export type RegionalPrice = {
  id: RegionId;
  label: string;
  currency: string;
  amountMinor: number | null;
  countryCodes: readonly string[];
  razorpayCurrencyListed: boolean;
};

/** Approved prices only. Keep every unapproved amount null; amounts use minor units. */
export const REGIONAL_PRICES: readonly RegionalPrice[] = [
  { id: "IN", label: "India", currency: "INR", amountMinor: 500000, countryCodes: ["IN"], razorpayCurrencyListed: true },
  { id: "US", label: "United States", currency: "USD", amountMinor: null, countryCodes: ["US"], razorpayCurrencyListed: true },
  { id: "GB", label: "United Kingdom", currency: "GBP", amountMinor: null, countryCodes: ["GB"], razorpayCurrencyListed: true },
  { id: "EU", label: "Eurozone", currency: "EUR", amountMinor: null, countryCodes: ["AT", "BE", "BG", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"], razorpayCurrencyListed: true },
  { id: "CA", label: "Canada", currency: "CAD", amountMinor: null, countryCodes: ["CA"], razorpayCurrencyListed: true },
  { id: "AU", label: "Australia", currency: "AUD", amountMinor: null, countryCodes: ["AU"], razorpayCurrencyListed: true },
  { id: "AE", label: "United Arab Emirates", currency: "AED", amountMinor: null, countryCodes: ["AE"], razorpayCurrencyListed: true },
  { id: "SG", label: "Singapore", currency: "SGD", amountMinor: null, countryCodes: ["SG"], razorpayCurrencyListed: true },
  { id: "OTHER", label: "Other country", currency: "USD", amountMinor: null, countryCodes: [], razorpayCurrencyListed: true },
];

export function regionForCountryCode(countryCode?: string | null): RegionId {
  const code = countryCode?.trim().toUpperCase();
  if (!code) return "IN";
  return REGIONAL_PRICES.find((region) => region.countryCodes.includes(code))?.id ?? "OTHER";
}

export function getRegionalPrice(id: RegionId): RegionalPrice {
  return REGIONAL_PRICES.find((region) => region.id === id) ?? REGIONAL_PRICES[0];
}

export function parseRegionId(value?: string | null): RegionId | null {
  return REGIONAL_PRICES.some((region) => region.id === value) ? (value as RegionId) : null;
}

export function formatRegionalPrice(price: RegionalPrice): string | null {
  if (price.amountMinor === null) return null;
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: price.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price.amountMinor / 100);
}

export function regionForCookie(cookieHeader: string | null): RegionId | null {
  const raw = cookieHeader?.split(";").map((part) => part.trim()).find((part) => part.startsWith("avinn_region="))?.slice("avinn_region=".length);
  try {
    return parseRegionId(raw ? decodeURIComponent(raw) : null);
  } catch {
    return null;
  }
}
