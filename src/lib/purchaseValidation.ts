import {
  BUSINESS_CONFIG,
  MANDATORY_PURCHASE_CONSENTS,
  type MandatoryConsentId,
  type SupportedPlatformOption,
} from "@/data/businessConfig";
import { getRegionalPrice, parseRegionId, type RegionId } from "@/data/regionalPricing";

export interface PurchaseCustomerInput {
  fullName: string;
  email: string;
  country: string;
  stateRegion: string;
  billingAddress: string;
  postalCode: string;
  organization?: string;
}

export interface PurchaseConsentInput {
  terms: boolean;
  privacy: boolean;
  refund: boolean;
  delivery: boolean;
}

export interface PurchaseRequestPayload {
  platform: SupportedPlatformOption["id"];
  regionId: RegionId;
  customer: PurchaseCustomerInput;
  consents: PurchaseConsentInput;
  policyVersions: Record<MandatoryConsentId, string>;
  consentTimestampIso: string;
  idempotencyKey?: string;
}

export type PurchaseFieldErrorKey =
  | "fullName"
  | "email"
  | "country"
  | "stateRegion"
  | "billingAddress"
  | "postalCode"
  | "organization"
  | "platform"
  | "regionId"
  | "consents";

export type PurchaseValidationErrors = Partial<Record<PurchaseFieldErrorKey, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateCustomerFields(customer: PurchaseCustomerInput): PurchaseValidationErrors {
  const errors: PurchaseValidationErrors = {};

  const fullName = customer.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (fullName.length > 120) {
    errors.fullName = "Full name must be 120 characters or fewer.";
  }

  const email = customer.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 160 || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const country = customer.country.trim();
  if (country.length < 2) {
    errors.country = "Please enter your country.";
  } else if (country.length > 80) {
    errors.country = "Country name must be 80 characters or fewer.";
  }

  const stateRegion = customer.stateRegion.trim();
  const isIndia = /^(india|in)$/i.test(country);
  if (isIndia && stateRegion.length < 2) {
    errors.stateRegion = "Please enter your state or union territory.";
  } else if (stateRegion.length > 80) {
    errors.stateRegion = "State or region must be 80 characters or fewer.";
  }

  const billingAddress = customer.billingAddress.trim();
  if (billingAddress.length < 5) {
    errors.billingAddress = "Please enter your billing street address.";
  } else if (billingAddress.length > 240) {
    errors.billingAddress = "Billing address must be 240 characters or fewer.";
  }

  const postalCode = customer.postalCode.trim();
  if (postalCode.length < 3) {
    errors.postalCode = "Please enter your postal or PIN code.";
  } else if (postalCode.length > 20) {
    errors.postalCode = "Postal code must be 20 characters or fewer.";
  }

  const organization = customer.organization?.trim() ?? "";
  if (organization.length > 120) {
    errors.organization = "Organization name must be 120 characters or fewer.";
  }

  return errors;
}

export function validateConsents(consents: PurchaseConsentInput): string | null {
  for (const item of MANDATORY_PURCHASE_CONSENTS) {
    if (!consents[item.id]) {
      return "All four policy and digital delivery acknowledgements are required before continuing to payment.";
    }
  }
  return null;
}

export function validatePurchasePayload(
  raw: unknown
): { ok: true; data: PurchaseRequestPayload } | { ok: false; errors: PurchaseValidationErrors; message: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: {}, message: "Invalid purchase request payload." };
  }

  const body = raw as Record<string, unknown>;
  const customerRaw = (body.customer && typeof body.customer === "object" ? body.customer : {}) as Record<
    string,
    unknown
  >;
  const consentsRaw = (body.consents && typeof body.consents === "object" ? body.consents : {}) as Record<
    string,
    unknown
  >;

  const customer: PurchaseCustomerInput = {
    fullName: typeof customerRaw.fullName === "string" ? customerRaw.fullName.trim() : "",
    email: typeof customerRaw.email === "string" ? customerRaw.email.trim() : "",
    country: typeof customerRaw.country === "string" ? customerRaw.country.trim() : "",
    stateRegion: typeof customerRaw.stateRegion === "string" ? customerRaw.stateRegion.trim() : "",
    billingAddress: typeof customerRaw.billingAddress === "string" ? customerRaw.billingAddress.trim() : "",
    postalCode: typeof customerRaw.postalCode === "string" ? customerRaw.postalCode.trim() : "",
    organization: typeof customerRaw.organization === "string" ? customerRaw.organization.trim() : undefined,
  };

  const consents: PurchaseConsentInput = {
    terms: consentsRaw.terms === true,
    privacy: consentsRaw.privacy === true,
    refund: consentsRaw.refund === true,
    delivery: consentsRaw.delivery === true,
  };

  const errors = validateCustomerFields(customer);

  const platform = body.platform;
  if (platform !== "windows" && platform !== "macos") {
    errors.platform = "Please select a supported platform (Windows or macOS).";
  }

  const parsedRegion = parseRegionId(typeof body.regionId === "string" ? body.regionId : null);
  if (!parsedRegion) {
    errors.regionId = "Invalid pricing region selected.";
  } else {
    const regionalPrice = getRegionalPrice(parsedRegion);
    if (regionalPrice.amountMinor === null) {
      errors.regionId = `Checkout is currently disabled for ${regionalPrice.label} (${regionalPrice.currency} pricing is pending approval).`;
    }
  }

  const consentError = validateConsents(consents);
  if (consentError) {
    errors.consents = consentError;
  }

  if (Object.keys(errors).length > 0 || !parsedRegion || (platform !== "windows" && platform !== "macos")) {
    return {
      ok: false,
      errors,
      message: "Please correct the highlighted fields and accept all required policies.",
    };
  }

  const policyVersionsRaw = (
    body.policyVersions && typeof body.policyVersions === "object" ? body.policyVersions : {}
  ) as Record<string, unknown>;

  const policyVersions: Record<MandatoryConsentId, string> = {
    terms:
      typeof policyVersionsRaw.terms === "string" && policyVersionsRaw.terms
        ? policyVersionsRaw.terms
        : BUSINESS_CONFIG.policies.terms.version,
    privacy:
      typeof policyVersionsRaw.privacy === "string" && policyVersionsRaw.privacy
        ? policyVersionsRaw.privacy
        : BUSINESS_CONFIG.policies.privacy.version,
    refund:
      typeof policyVersionsRaw.refund === "string" && policyVersionsRaw.refund
        ? policyVersionsRaw.refund
        : BUSINESS_CONFIG.policies.refund.version,
    delivery:
      typeof policyVersionsRaw.delivery === "string" && policyVersionsRaw.delivery
        ? policyVersionsRaw.delivery
        : BUSINESS_CONFIG.policies.delivery.version,
  };

  const consentTimestampIso =
    typeof body.consentTimestampIso === "string" && !Number.isNaN(Date.parse(body.consentTimestampIso))
      ? body.consentTimestampIso
      : new Date().toISOString();

  const idempotencyKey =
    typeof body.idempotencyKey === "string" && body.idempotencyKey.trim().length > 0
      ? body.idempotencyKey.trim().slice(0, 64)
      : undefined;

  return {
    ok: true,
    data: {
      platform,
      regionId: parsedRegion,
      customer,
      consents,
      policyVersions,
      consentTimestampIso,
      idempotencyKey,
    },
  };
}
