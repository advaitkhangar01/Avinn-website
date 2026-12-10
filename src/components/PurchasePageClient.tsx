"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PricingProvider, usePricing } from "@/components/PricingProvider";
import {
  BUSINESS_CONFIG,
  MANDATORY_PURCHASE_CONSENTS,
  type MandatoryConsentId,
  type SupportedPlatformOption,
} from "@/data/businessConfig";
import { REGIONAL_PRICES, type RegionId } from "@/data/regionalPricing";
import {
  validateConsents,
  validateCustomerFields,
  type PurchaseConsentInput,
  type PurchaseCustomerInput,
  type PurchaseValidationErrors,
} from "@/lib/purchaseValidation";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (response: unknown) => void) => void;
    };
  }
}

interface PurchasePageClientProps {
  initialRegionId: RegionId;
  razorpayConfigured: boolean;
}

export default function PurchasePageClient({
  initialRegionId,
  razorpayConfigured,
}: PurchasePageClientProps) {
  return (
    <PricingProvider initialRegionId={initialRegionId}>
      <PurchasePageContent razorpayConfigured={razorpayConfigured} />
    </PricingProvider>
  );
}

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function PurchasePageContent({ razorpayConfigured }: { razorpayConfigured: boolean }) {
  const pricing = usePricing();

  const [platform, setPlatform] = useState<SupportedPlatformOption["id"]>("windows");
  const [customer, setCustomer] = useState<PurchaseCustomerInput>({
    fullName: "",
    email: "",
    country: pricing.regionId === "IN" ? "India" : pricing.regionLabel,
    stateRegion: "",
    billingAddress: "",
    postalCode: "",
    organization: "",
  });

  const [consents, setConsents] = useState<PurchaseConsentInput>({
    terms: false,
    privacy: false,
    refund: false,
    delivery: false,
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [serverErrors, setServerErrors] = useState<PurchaseValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "warning" | "success";
    title: string;
    detail: string;
  } | null>(null);

  const clientErrors = useMemo(() => validateCustomerFields(customer), [customer]);
  const consentError = useMemo(() => validateConsents(consents), [consents]);

  const missingRequirements = useMemo(() => {
    const items: string[] = [];
    if (!pricing.configured) {
      items.push(`Select an approved pricing region (currently India · INR ₹5,000)`);
    }
    if (Object.keys(clientErrors).length > 0) {
      items.push("Complete all required customer billing fields");
    }
    const uncheckedCount = MANDATORY_PURCHASE_CONSENTS.filter((c) => !consents[c.id]).length;
    if (uncheckedCount > 0) {
      items.push(`Accept all ${uncheckedCount} remaining mandatory policy checkboxes`);
    }
    return items;
  }, [pricing.configured, clientErrors, consents]);

  const canProceed =
    pricing.configured &&
    Object.keys(clientErrors).length === 0 &&
    consentError === null &&
    !submitting;

  const updateField = (field: keyof PurchaseCustomerInput, value: string) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    setServerErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field as keyof PurchaseValidationErrors];
      return next;
    });
  };

  const toggleConsent = (id: MandatoryConsentId) => {
    setConsents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const fieldError = (field: keyof PurchaseValidationErrors) => {
    if (serverErrors[field]) return serverErrors[field];
    if (touched[field]) return clientErrors[field];
    return undefined;
  };

  const handleContinueToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      country: true,
      stateRegion: true,
      billingAddress: true,
      postalCode: true,
      organization: true,
    });
    setStatusMessage(null);

    if (!canProceed) return;

    setSubmitting(true);
    try {
      const idempotencyKey =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

      const policyVersions = {
        terms: BUSINESS_CONFIG.policies.terms.version,
        privacy: BUSINESS_CONFIG.policies.privacy.version,
        refund: BUSINESS_CONFIG.policies.refund.version,
        delivery: BUSINESS_CONFIG.policies.delivery.version,
      };

      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform,
          regionId: pricing.regionId,
          customer,
          consents,
          policyVersions,
          consentTimestampIso: new Date().toISOString(),
          idempotencyKey,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        code?: string;
        message?: string;
        errors?: PurchaseValidationErrors;
        keyId?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setServerErrors(data.errors);
        setStatusMessage({
          type: res.status === 503 ? "warning" : "error",
          title:
            data.code === "PAYMENT_GATEWAY_NOT_CONFIGURED"
              ? "Live Checkout Not Enabled Yet"
              : "Could Not Initialize Order",
          detail:
            data.message ??
            "Please review your details or contact support@avinn.ai for assistance.",
        });
        return;
      }

      const scriptLoaded = await loadRazorpayCheckoutScript();
      if (!scriptLoaded || !window.Razorpay) {
        setStatusMessage({
          type: "error",
          title: "Checkout Script Unavailable",
          detail:
            "Unable to load Razorpay Checkout in your browser. Please check your connection or ad-blocker and try again.",
        });
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: BUSINESS_CONFIG.brandName,
        description: `${BUSINESS_CONFIG.product.edition} (${platform === "windows" ? "Windows" : "macOS"})`,
        order_id: data.orderId,
        prefill: {
          name: customer.fullName,
          email: customer.email,
        },
        notes: {
          enterprise: BUSINESS_CONFIG.enterpriseName,
          platform,
        },
        theme: {
          color: "#6EC8FF",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              regionId: pricing.regionId,
            }),
          });
          const verifyData = (await verifyRes.json()) as {
            ok: boolean;
            message?: string;
            orderId?: string;
            paymentId?: string;
          };
          if (!verifyRes.ok || !verifyData.ok) {
            setStatusMessage({
              type: "error",
              title: "Payment Verification Failed",
              detail:
                verifyData.message ??
                "Your payment could not be verified server-side. Contact support@avinn.ai with your payment reference.",
            });
            return;
          }
          setStatusMessage({
            type: "success",
            title: "Payment Verified",
            detail: `Order ${verifyData.orderId} (Payment ${verifyData.paymentId}) verified server-side. ${verifyData.message ?? ""}`,
          });
        },
        modal: {
          ondismiss: () => {
            setStatusMessage({
              type: "warning",
              title: "Payment Cancelled",
              detail: "Razorpay Checkout was closed before payment was completed.",
            });
          },
        },
      });

      rzp.on("payment.failed", () => {
        setStatusMessage({
          type: "error",
          title: "Payment Failed",
          detail:
            "The payment attempt was not completed. No software licence has been issued. You may retry or contact support@avinn.ai.",
        });
      });

      rzp.open();
    } catch {
      setStatusMessage({
        type: "error",
        title: "Network Error",
        detail: "Unable to reach the checkout server. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const selectedPlatformObj =
    BUSINESS_CONFIG.supportedPlatforms.find((p) => p.id === platform) ??
    BUSINESS_CONFIG.supportedPlatforms[0];

  return (
    <>
      <Navbar onOpenDownload={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
      <main className="legal-page">
        <div className="legal-wrap">
          <div className="legal-breadcrumb">
            <Link href="/">Avinn</Link>
            <span>/</span>
            <span>Purchase</span>
          </div>

          <header className="legal-heading" style={{ paddingBottom: "24px" }}>
            <div className="legal-kicker">
              {BUSINESS_CONFIG.brandName.toUpperCase()} · {BUSINESS_CONFIG.enterpriseName} · CHECKOUT
            </div>
            <h1>Purchase {BUSINESS_CONFIG.brandName}</h1>
            <p className="legal-intro">{BUSINESS_CONFIG.product.shortDescription}</p>
          </header>

          {!razorpayConfigured && (
            <aside className="legal-review-banner mb-8" aria-label="Checkout integration status">
              <span className="legal-status-dot" aria-hidden="true" />
              <div>
                <strong>Non-production preview · Razorpay credentials not configured</strong>
                <p>
                  Live Razorpay API keys are not configured in this environment. You can complete the
                  billing form, platform selection, and mandatory policy consent checks below; submitting will
                  verify server-side validation and return an honest gateway-unconfigured status without
                  collecting payment or simulating a fake order.
                </p>
              </div>
            </aside>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8 items-start">
            <form onSubmit={handleContinueToPayment} noValidate className="space-y-8">
              {/* Step 1: Product, Platform & Region */}
              <section className="border border-[var(--border-strong)] bg-[#0E131D] p-6 sm:p-7 space-y-6">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                    1 · Product &amp; Platform
                  </div>
                  <h2 className="text-xl font-semibold text-[var(--text)] mt-1">
                    {BUSINESS_CONFIG.product.edition}
                  </h2>
                  <p className="text-sm text-[var(--muted)] mt-1">
                    {BUSINESS_CONFIG.product.licenceSummary}
                  </p>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[var(--lead)] mb-2.5">
                    Select supported platform
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Platform compatibility">
                    {BUSINESS_CONFIG.supportedPlatforms.map((option) => {
                      const active = platform === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setPlatform(option.id)}
                          className={`text-left p-4 border transition-colors ${
                            active
                              ? "border-[var(--accent)] bg-[var(--accent-tint)]"
                              : "border-[var(--border-strong)] bg-[#111824] hover:border-[var(--accent-border)]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[var(--text)]">{option.label}</span>
                            <span className="text-xs text-[var(--accent)]">
                              {active ? "Selected" : "Select"}
                            </span>
                          </div>
                          <div className="text-xs text-[var(--muted)] mt-1">
                            {option.architectureNote}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="purchase-region" className="block text-sm font-medium text-[var(--lead)] mb-2">
                    Pricing region &amp; currency
                  </label>
                  <select
                    id="purchase-region"
                    value={pricing.regionId}
                    onChange={(e) => pricing.setRegionId(e.target.value as RegionId)}
                    className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                  >
                    {REGIONAL_PRICES.map((region) => (
                      <option key={region.id} value={region.id}>
                        {region.label} · {region.currency}
                        {region.amountMinor === null ? " (Checkout disabled — price pending)" : " (₹5,000)"}
                      </option>
                    ))}
                  </select>
                  {!pricing.configured && (
                    <p className="text-xs text-[#f5c978] mt-2">
                      International pricing is pending owner approval and Razorpay international activation.
                      Switch to India (INR) to review the configured ₹5,000 purchase flow.
                    </p>
                  )}
                </div>
              </section>

              {/* Step 2: Customer Information */}
              <section className="border border-[var(--border-strong)] bg-[#0E131D] p-6 sm:p-7 space-y-5">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                    2 · Customer &amp; Billing Information
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Collected solely for order verification, billing records, and software delivery.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                      Full name <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={customer.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                      aria-invalid={Boolean(fieldError("fullName"))}
                      aria-describedby={fieldError("fullName") ? "fullName-error" : undefined}
                      className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                      placeholder="e.g., Aarav Sharma"
                    />
                    {fieldError("fullName") && (
                      <p id="fullName-error" className="text-xs text-[var(--red)] mt-1">
                        {fieldError("fullName")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                      Email address <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={customer.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      aria-invalid={Boolean(fieldError("email"))}
                      aria-describedby={fieldError("email") ? "email-error" : undefined}
                      className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                      placeholder="you@example.com"
                    />
                    {fieldError("email") && (
                      <p id="email-error" className="text-xs text-[var(--red)] mt-1">
                        {fieldError("email")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                      Country <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      autoComplete="country-name"
                      required
                      value={customer.country}
                      onChange={(e) => updateField("country", e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, country: true }))}
                      aria-invalid={Boolean(fieldError("country"))}
                      aria-describedby={fieldError("country") ? "country-error" : undefined}
                      className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                    />
                    {fieldError("country") && (
                      <p id="country-error" className="text-xs text-[var(--red)] mt-1">
                        {fieldError("country")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="stateRegion" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                      State / Region{" "}
                      {/^(india|in)$/i.test(customer.country.trim()) ? (
                        <span className="text-[var(--accent)]">*</span>
                      ) : (
                        <span className="text-xs text-[var(--muted)]">(Optional outside India)</span>
                      )}
                    </label>
                    <input
                      id="stateRegion"
                      name="stateRegion"
                      type="text"
                      autoComplete="address-level1"
                      value={customer.stateRegion}
                      onChange={(e) => updateField("stateRegion", e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, stateRegion: true }))}
                      aria-invalid={Boolean(fieldError("stateRegion"))}
                      aria-describedby={fieldError("stateRegion") ? "stateRegion-error" : undefined}
                      className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                      placeholder="e.g., Maharashtra"
                    />
                    {fieldError("stateRegion") && (
                      <p id="stateRegion-error" className="text-xs text-[var(--red)] mt-1">
                        {fieldError("stateRegion")}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="billingAddress" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                    Billing address <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="billingAddress"
                    name="billingAddress"
                    type="text"
                    autoComplete="street-address"
                    required
                    value={customer.billingAddress}
                    onChange={(e) => updateField("billingAddress", e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, billingAddress: true }))}
                    aria-invalid={Boolean(fieldError("billingAddress"))}
                    aria-describedby={fieldError("billingAddress") ? "billingAddress-error" : undefined}
                    className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                    placeholder="House/Flat No., Street, Area, City"
                  />
                  {fieldError("billingAddress") && (
                    <p id="billingAddress-error" className="text-xs text-[var(--red)] mt-1">
                      {fieldError("billingAddress")}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="postalCode" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                      Postal / PIN code <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="postalCode"
                      name="postalCode"
                      type="text"
                      autoComplete="postal-code"
                      required
                      value={customer.postalCode}
                      onChange={(e) => updateField("postalCode", e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, postalCode: true }))}
                      aria-invalid={Boolean(fieldError("postalCode"))}
                      aria-describedby={fieldError("postalCode") ? "postalCode-error" : undefined}
                      className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                      placeholder="e.g., 440015"
                    />
                    {fieldError("postalCode") && (
                      <p id="postalCode-error" className="text-xs text-[var(--red)] mt-1">
                        {fieldError("postalCode")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="organization" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                      Organization <span className="text-xs text-[var(--muted)]">(Optional)</span>
                    </label>
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      value={customer.organization ?? ""}
                      onChange={(e) => updateField("organization", e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </section>

              {/* Step 3: Mandatory Legal Consents */}
              <section className="border border-[var(--border-strong)] bg-[#0E131D] p-6 sm:p-7 space-y-4">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                    3 · Mandatory Legal Acknowledgements
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Each checkbox must be reviewed and selected individually. Selecting these checkboxes does
                    not waive any statutory consumer rights under applicable law.
                  </p>
                </div>

                <div className="space-y-3">
                  {MANDATORY_PURCHASE_CONSENTS.map((item) => (
                    <label
                      key={item.id}
                      htmlFor={`consent-${item.id}`}
                      className="flex items-start gap-3 p-3.5 border border-[var(--border)] bg-[#111824] cursor-pointer hover:border-[var(--accent-border)]"
                    >
                      <input
                        id={`consent-${item.id}`}
                        type="checkbox"
                        checked={consents[item.id]}
                        onChange={() => toggleConsent(item.id)}
                        className="mt-1 h-4 w-4 accent-[#6EC8FF] shrink-0"
                      />
                      <span className="text-sm leading-relaxed text-[var(--lead)]">
                        {item.labelPrefix}
                        <Link
                          href={item.linkHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent)] underline underline-offset-2"
                        >
                          {item.linkText}
                        </Link>
                        {item.labelSuffix}{" "}
                        <span className="text-[11px] text-[var(--muted)]">
                          (v{item.policyVersion})
                        </span>
                      </span>
                    </label>
                  ))}
                </div>

                {missingRequirements.length > 0 && (
                  <div
                    className="border border-[var(--border-strong)] bg-[#111824] p-4 text-xs text-[var(--muted)] space-y-1"
                    aria-live="polite"
                  >
                    <div className="font-semibold text-[var(--lead)]">
                      Required before continuing to payment:
                    </div>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {missingRequirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {statusMessage && (
                  <div
                    role="alert"
                    className={`p-4 border text-sm flex items-start gap-3 ${
                      statusMessage.type === "success"
                        ? "border-[#4ade80]/40 bg-[#4ade80]/10 text-[#d1fae5]"
                        : statusMessage.type === "warning"
                        ? "border-[#f5b752]/40 bg-[#f5b752]/10 text-[#f5c978]"
                        : "border-[var(--red)]/40 bg-[var(--red)]/10 text-[#fecaca]"
                    }`}
                  >
                    {statusMessage.type === "success" ? (
                      <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-semibold">{statusMessage.title}</div>
                      <p className="text-xs mt-1 opacity-90">{statusMessage.detail}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!canProceed}
                  className="btn-white w-full justify-center disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <Lock size={16} />
                  <span>
                    {submitting
                      ? "Initializing secure checkout…"
                      : pricing.configured
                      ? `Continue to Payment · ${pricing.priceText}`
                      : "Checkout unavailable for selected region"}
                  </span>
                </button>
              </section>
            </form>

            {/* Order Summary Sidebar */}
            <aside className="border border-[var(--accent-border)] bg-[#0E131D] p-6 space-y-5 lg:sticky lg:top-28">
              <div className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                Order Summary
              </div>

              <div className="space-y-3 text-sm border-b border-[var(--border)] pb-4">
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">Product</span>
                  <span className="font-medium text-[var(--text)]">{BUSINESS_CONFIG.product.name}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">Platform</span>
                  <span className="font-medium text-[var(--text)]">{selectedPlatformObj.label}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">Licence</span>
                  <span className="font-medium text-[var(--text)] text-right">
                    One-time purchase (lifetime-use rights)
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">Delivery</span>
                  <span className="font-medium text-[var(--text)] text-right">Electronic digital</span>
                </div>
              </div>

              <div className="space-y-2.5 text-sm border-b border-[var(--border)] pb-4">
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">Product price</span>
                  <span className="text-[var(--text)]">{pricing.priceText}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">GST / Tax</span>
                  <span className="text-[var(--muted)] text-right">
                    {BUSINESS_CONFIG.gst.statusLabel} (₹0)
                  </span>
                </div>
                <div className="flex justify-between gap-3 pt-2 text-base font-semibold text-[var(--text)]">
                  <span>Total payable</span>
                  <span className="text-[var(--accent)]">{pricing.priceText}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[var(--muted)] leading-relaxed">
                <div className="flex items-center gap-2 text-[var(--lead)] font-medium">
                  <ShieldCheck size={15} className="text-[var(--accent)] shrink-0" />
                  <span>Seller: {BUSINESS_CONFIG.enterpriseName} (Proprietor: {BUSINESS_CONFIG.proprietorName})</span>
                </div>
                <p>Udyam: {BUSINESS_CONFIG.udyamNumber} · {BUSINESS_CONFIG.gst.statusLabel}.</p>
                <p>
                  Review our{" "}
                  <Link href="/refund-policy" className="text-[var(--accent)] underline">
                    Refund Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/delivery-policy" className="text-[var(--accent)] underline">
                    Delivery Policy
                  </Link>
                  . Need help?{" "}
                  <Link href="/contact" className="text-[var(--accent)] underline">
                    Contact support
                  </Link>
                  .
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
