import "server-only";

const COUNTRY_HEADER_BY_PROVIDER = {
  vercel: "x-vercel-ip-country",
  cloudflare: "cf-ipcountry",
  cloudfront: "cloudfront-viewer-country",
} as const;

type GeoProvider = keyof typeof COUNTRY_HEADER_BY_PROVIDER;

/** Uses only an explicitly configured edge header; direct origin bypass must be blocked. */
export function countryFromTrustedHeaders(headers: Headers): string | null {
  const provider = process.env.AVINN_GEO_PROVIDER?.toLowerCase() as GeoProvider | undefined;
  if (!provider || !(provider in COUNTRY_HEADER_BY_PROVIDER)) return null;
  const value = headers.get(COUNTRY_HEADER_BY_PROVIDER[provider]);
  if (!value || !/^[a-z]{2}$/i.test(value.trim())) return null;
  return value.trim().toUpperCase();
}
