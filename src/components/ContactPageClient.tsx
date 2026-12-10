"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

const INQUIRY_CATEGORIES = [
  "General enquiry",
  "Purchase enquiry",
  "Payment issue",
  "Refund request",
  "Installation assistance",
  "Technical support",
  "Privacy-related request",
  "Other",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_CHARS = 2500;

export default function ContactPageClient({
  contactDeliveryConfigured,
}: {
  contactDeliveryConfigured: boolean;
}) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState<string>(INQUIRY_CATEGORIES[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "warning" | "error";
    title: string;
    detail: string;
  } | null>(null);

  const validateClient = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";
    if (subject.trim().length < 3) next.subject = "Please enter a subject (at least 3 characters).";
    if (!category) next.category = "Please select an inquiry category.";
    if (message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    } else if (message.trim().length > MAX_MESSAGE_CHARS) {
      next.message = `Message must be ${MAX_MESSAGE_CHARS} characters or fewer.`;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          category,
          message: message.trim(),
          website: honeypot,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        code?: string;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setResult({
          type: res.status === 503 ? "warning" : "error",
          title:
            data.code === "CONTACT_DELIVERY_NOT_CONFIGURED"
              ? "Direct Email Required"
              : "Submission Failed",
          detail:
            data.message ??
            `Please email ${BUSINESS_CONFIG.supportEmail} directly with your enquiry.`,
        });
        return;
      }

      setResult({
        type: "success",
        title: "Enquiry Sent",
        detail: data.message ?? "Thank you for contacting Avinn.",
      });
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setResult({
        type: "error",
        title: "Network Error",
        detail: `Could not submit the form. Please email ${BUSINESS_CONFIG.supportEmail} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar onOpenDownload={() => router.push("/purchase")} />
      <main className="legal-page">
        <div className="legal-wrap">
          <div className="legal-breadcrumb">
            <Link href="/">Avinn</Link>
            <span>/</span>
            <span>Contact</span>
          </div>

          <header className="legal-heading" style={{ paddingBottom: "24px" }}>
            <div className="legal-kicker">
              {BUSINESS_CONFIG.brandName.toUpperCase()} · {BUSINESS_CONFIG.enterpriseName} · SUPPORT
            </div>
            <h1>Contact Avinn</h1>
            <p className="legal-intro">
              Have a question about Avinn, your purchase, installation, or technical support? Get in touch
              with us.
            </p>
          </header>

          {!contactDeliveryConfigured && (
            <aside className="legal-review-banner mb-8" aria-label="Support delivery status">
              <span className="legal-status-dot" aria-hidden="true" />
              <div>
                <strong>Support form backend integration pending</strong>
                <p>
                  Automated web-form email forwarding is not connected in this environment. For fastest
                  assistance, email{" "}
                  <a
                    href={`mailto:${BUSINESS_CONFIG.supportEmail}`}
                    className="underline text-[#f5c978]"
                  >
                    {BUSINESS_CONFIG.supportEmail}
                  </a>{" "}
                  directly. Submitting the form below runs full validation without faking email delivery.
                </p>
              </div>
            </aside>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-8 items-start">
            {/* Business Information Card */}
            <aside className="border border-[var(--border-strong)] bg-[#0E131D] p-6 space-y-5">
              <div className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                Business &amp; Support Details
              </div>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[var(--muted)]">Brand</dt>
                  <dd className="text-[var(--text)] font-medium">{BUSINESS_CONFIG.brandName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--muted)]">Enterprise</dt>
                  <dd className="text-[var(--text)] font-medium">
                    {BUSINESS_CONFIG.enterpriseName} ({BUSINESS_CONFIG.businessStructure})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--muted)]">Proprietor</dt>
                  <dd className="text-[var(--text)] font-medium">{BUSINESS_CONFIG.proprietorName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--muted)]">Udyam Registration</dt>
                  <dd className="text-[var(--text)] font-medium">{BUSINESS_CONFIG.udyamNumber}</dd>
                </div>
                <div className="flex items-start gap-2 pt-1">
                  <MapPin size={15} className="text-[var(--accent)] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[var(--muted)]">Business Address</dt>
                    <dd className="text-[var(--lead)] text-xs leading-relaxed">
                      {BUSINESS_CONFIG.address.formatted}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2 pt-1">
                  <Mail size={15} className="text-[var(--accent)] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs text-[var(--muted)]">Customer Support Email</dt>
                    <dd>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.supportEmail}`}
                        className="text-[var(--accent)] underline underline-offset-2"
                      >
                        {BUSINESS_CONFIG.supportEmail}
                      </a>
                    </dd>
                  </div>
                </div>
                <div>
                  <dt className="text-xs text-[var(--muted)]">Website</dt>
                  <dd>
                    <a
                      href={BUSINESS_CONFIG.websiteUrl}
                      className="text-[var(--lead)] hover:text-[var(--accent)]"
                    >
                      {BUSINESS_CONFIG.websiteUrl}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[var(--border)] space-y-2">
                <div className="text-xs font-semibold text-[var(--lead)]">Related Policies</div>
                <ul className="space-y-1.5 text-xs text-[var(--accent)]">
                  <li>
                    <Link href="/terms-and-conditions" className="hover:underline">
                      Terms and Conditions ↗
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy" className="hover:underline">
                      Privacy Policy ↗
                    </Link>
                  </li>
                  <li>
                    <Link href="/refund-policy" className="hover:underline">
                      Refund Policy ↗
                    </Link>
                  </li>
                  <li>
                    <Link href="/delivery-policy" className="hover:underline">
                      Delivery Policy ↗
                    </Link>
                  </li>
                  <li>
                    <Link href="/grievance-redressal" className="hover:underline">
                      Grievance Redressal ↗
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[var(--border-strong)] bg-[#0E131D] p-6 sm:p-7 space-y-5"
            >
              <div className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                Send an Enquiry
              </div>

              {/* Honeypot field hidden from screen readers and keyboard users */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-fullName" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                    Full name <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                    placeholder="Your name"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[var(--red)] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                    Email address <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-[var(--red)] mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-category" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                    Inquiry category <span className="text-[var(--accent)]">*</span>
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                  >
                    {INQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="text-xs text-[var(--red)] mt-1">{errors.category}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-[var(--lead)] mb-1.5">
                    Subject <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                    placeholder="Brief summary of your question"
                  />
                  {errors.subject && (
                    <p className="text-xs text-[var(--red)] mt-1">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--lead)]">
                    Message <span className="text-[var(--accent)]">*</span>
                  </label>
                  <span className="text-xs text-[var(--muted)]">
                    {message.length}/{MAX_MESSAGE_CHARS}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  maxLength={MAX_MESSAGE_CHARS}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 border border-[var(--border-strong)] bg-[#111824] text-sm text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                  placeholder="Describe your question, order reference (if any), or technical issue..."
                />
                {errors.message && (
                  <p className="text-xs text-[var(--red)] mt-1">{errors.message}</p>
                )}
              </div>

              {result && (
                <div
                  role="alert"
                  className={`p-4 border text-sm flex items-start gap-3 ${
                    result.type === "success"
                      ? "border-[#4ade80]/40 bg-[#4ade80]/10 text-[#d1fae5]"
                      : result.type === "warning"
                      ? "border-[#f5b752]/40 bg-[#f5b752]/10 text-[#f5c978]"
                      : "border-[var(--red)]/40 bg-[var(--red)]/10 text-[#fecaca]"
                  }`}
                >
                  {result.type === "success" ? (
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-semibold">{result.title}</div>
                    <p className="text-xs mt-1 opacity-90">{result.detail}</p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-white disabled:opacity-50"
                >
                  <Send size={16} />
                  <span>{submitting ? "Sending…" : "Send Message"}</span>
                </button>
                <a
                  href={`mailto:${BUSINESS_CONFIG.supportEmail}`}
                  className="text-xs text-[var(--accent)] underline underline-offset-2"
                >
                  Or email {BUSINESS_CONFIG.supportEmail} directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
