export type LegalPublicationStatus =
  | "DRAFT"
  | "PENDING_BUSINESS_INFORMATION"
  | "PENDING_LEGAL_REVIEW"
  | "APPROVED"
  | "PUBLISHED";

export interface PolicyStatusRecord {
  id: "terms" | "privacy" | "refund" | "delivery" | "grievance";
  title: string;
  route: string;
  version: string;
  lastUpdated: string;
  effectiveDate: string;
  status: LegalPublicationStatus;
  statusLabel: string;
  statusNote: string;
}

export interface SupportedPlatformOption {
  id: "windows" | "macos";
  label: string;
  architectureNote: string;
  buildAvailable: boolean;
}

export const BUSINESS_CONFIG = {
  brandName: "Avinn",
  enterpriseName: "W4Y",
  proprietorName: "Advait Avinash Khangar",
  businessStructure: "Individual proprietorship",
  udyamNumber: "UDYAM-MH-20-0316030",
  businessClassification: "Micro enterprise",
  majorActivity: "Services",
  address: {
    line1: "Plot No. 7, Khangar House",
    line2: "Wardha Road",
    city: "Nagpur",
    state: "Maharashtra",
    postalCode: "440015",
    country: "India",
    formatted: "Plot No. 7, Khangar House, Wardha Road, Nagpur, Maharashtra – 440015, India",
  },
  websiteUrl: "https://avinn.site",
  supportEmail: "support@avinn.ai",
  gst: {
    registered: false,
    statusLabel: "Not GST Registered",
    taxTreatmentNote:
      "W4Y (Proprietor: Advait Avinash Khangar) is not GST registered. No GST is charged or claimed as included in the displayed ₹5,000 INR price. Final tax treatment and invoice formatting are subject to tax-counsel review before live checkout.",
  },
  product: {
    name: "Avinn",
    edition: "Avinn Offline AI Suite — Standard Edition",
    shortDescription:
      "An offline-first local AI desktop assistant for conversational AI and local AI image interpretation (where supported by an installed vision model).",
    indiaPriceInr: 5000,
    indiaPriceMinor: 500000,
    currency: "INR",
    licenceSummary:
      "One-time purchase with lifetime-use rights for the purchased software version, subject to the Terms and Conditions. Does not automatically include lifetime updates, lifetime technical support, unlimited future feature releases, or unlimited device installations.",
    unresolvedLicenceDetails: [
      "Maximum number of permitted device activations per purchase",
      "Device transfer and deactivation rules when hardware changes",
      "Scope and duration of minor vs. major version updates",
      "Technical support response SLAs and support window",
    ],
  },
  supportedPlatforms: [
    {
      id: "windows",
      label: "Windows",
      architectureNote: "Windows 10/11 (x64) · Pending release verification",
      buildAvailable: false,
    },
    {
      id: "macos",
      label: "macOS",
      architectureNote: "Apple Silicon & Intel · Pending release verification",
      buildAvailable: false,
    },
  ] as readonly SupportedPlatformOption[],
  refundPolicy: {
    proposedWindowDays: 14,
    statusNote:
      "Intended 14-day consideration window; exact start trigger, technical eligibility, troubleshooting-first rules, and processing timelines require owner and legal approval.",
  },
  delivery: {
    method: "Electronic digital delivery (pending fulfilment integration)",
    expectedWindow: "Pending verified payment gateway and release-hosting connection",
    licenceKeyIncluded: null as boolean | null,
  },
  grievance: {
    accountablePerson: "Advait Avinash Khangar (Proprietor, W4Y)",
    designationNote:
      "Formal Grievance Officer designation, dedicated intake tracking, and statutory 48-hour acknowledgement / 1-month resolution workflow are pending owner confirmation.",
    email: "support@avinn.ai",
  },
  policies: {
    terms: {
      id: "terms",
      title: "Terms & Conditions",
      route: "/terms-and-conditions",
      version: "0.2.0-review",
      lastUpdated: "10 December 2026",
      effectiveDate: "Pending legal & business approval",
      status: "PENDING_LEGAL_REVIEW",
      statusLabel: "Pending legal review",
      statusNote:
        "Updated with confirmed proprietor identity (Advait Avinash Khangar, Proprietor of W4Y, UDYAM-MH-20-0316030). Licence device limits, update scope, warranty duration, and liability cap remain subject to owner and legal counsel approval.",
    },
    privacy: {
      id: "privacy",
      title: "Privacy Policy",
      route: "/privacy-policy",
      version: "0.2.0-review",
      lastUpdated: "10 December 2026",
      effectiveDate: "Pending legal & business approval",
      status: "PENDING_LEGAL_REVIEW",
      statusLabel: "Pending legal review",
      statusNote:
        "Updated with confirmed business identity and website/purchase data flows. Desktop application telemetry, updater endpoints, and production hosting log retention require technical verification before launch.",
    },
    refund: {
      id: "refund",
      title: "Refund & Cancellation Policy",
      route: "/refund-policy",
      version: "0.1.0-draft",
      lastUpdated: "10 December 2026",
      effectiveDate: "Pending business & legal approval",
      status: "PENDING_BUSINESS_INFORMATION",
      statusLabel: "Pending business confirmation",
      statusNote:
        "Reflects the current intention to consider eligible refund requests within 14 days. Specific eligibility rules, troubleshooting-first requirements, and timelines await owner approval.",
    },
    delivery: {
      id: "delivery",
      title: "Digital Delivery Policy",
      route: "/delivery-policy",
      version: "0.1.0-draft",
      lastUpdated: "10 December 2026",
      effectiveDate: "Pending technical & business approval",
      status: "PENDING_BUSINESS_INFORMATION",
      statusLabel: "Pending fulfilment integration",
      statusNote:
        "Explains the planned electronic software delivery workflow. Automated post-payment download links and licence-key provisioning are not yet connected.",
    },
    grievance: {
      id: "grievance",
      title: "Grievance Redressal",
      route: "/grievance-redressal",
      version: "0.1.0-draft",
      lastUpdated: "10 December 2026",
      effectiveDate: "Pending owner confirmation",
      status: "PENDING_BUSINESS_INFORMATION",
      statusLabel: "Pending process confirmation",
      statusNote:
        "Lists confirmed proprietor contact details. Formal grievance officer designation and statutory SLA tracking require owner confirmation before commercial launch.",
    },
  } satisfies Record<PolicyStatusRecord["id"], PolicyStatusRecord>,
} as const;

export const MANDATORY_PURCHASE_CONSENTS = [
  {
    id: "terms",
    labelPrefix: "I have read and agree to the ",
    linkText: "Terms and Conditions",
    linkHref: "/terms-and-conditions",
    labelSuffix: ".",
    policyVersion: BUSINESS_CONFIG.policies.terms.version,
  },
  {
    id: "privacy",
    labelPrefix: "I have read and understood the ",
    linkText: "Privacy Policy",
    linkHref: "/privacy-policy",
    labelSuffix: ".",
    policyVersion: BUSINESS_CONFIG.policies.privacy.version,
  },
  {
    id: "refund",
    labelPrefix: "I have read and agree to the ",
    linkText: "Refund and Cancellation Policy",
    linkHref: "/refund-policy",
    labelSuffix: ".",
    policyVersion: BUSINESS_CONFIG.policies.refund.version,
  },
  {
    id: "delivery",
    labelPrefix:
      "I understand that Avinn is a digital software product delivered electronically after successful payment, according to the ",
    linkText: "Delivery Policy",
    linkHref: "/delivery-policy",
    labelSuffix: ".",
    policyVersion: BUSINESS_CONFIG.policies.delivery.version,
  },
] as const;

export type MandatoryConsentId = (typeof MANDATORY_PURCHASE_CONSENTS)[number]["id"];
