import React from "react";
import Link from "next/link";
import { BUSINESS_CONFIG } from "@/data/businessConfig";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-transparent px-6 sm:px-12 py-10">
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,0.8fr))] gap-8">
        <div className="space-y-2.5">
          <div className="font-display text-lg font-semibold text-[var(--text)]">
            {BUSINESS_CONFIG.brandName}
          </div>
          <p className="text-xs leading-relaxed text-[var(--muted)] max-w-xs">
            Operated by {BUSINESS_CONFIG.enterpriseName} (Proprietor:{" "}
            {BUSINESS_CONFIG.proprietorName}) · {BUSINESS_CONFIG.businessStructure} · Udyam{" "}
            {BUSINESS_CONFIG.udyamNumber}
          </p>
          <p className="text-xs text-[var(--muted)]">
            {BUSINESS_CONFIG.address.formatted}
          </p>
          <p className="text-xs text-[var(--lead)]">
            Support:{" "}
            <a
              href={`mailto:${BUSINESS_CONFIG.supportEmail}`}
              className="text-[var(--accent)] hover:underline"
            >
              {BUSINESS_CONFIG.supportEmail}
            </a>
          </p>
        </div>

        <nav aria-label="Company links" className="space-y-2.5">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--lead)]">
            Company
          </div>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link href="/#what-is-offline" className="hover:text-[var(--accent)] transition-colors">
                About Avinn
              </Link>
            </li>
            <li>
              <Link href="/#capabilities" className="hover:text-[var(--accent)] transition-colors">
                Capabilities
              </Link>
            </li>
            <li>
              <Link href="/#compare" className="hover:text-[var(--accent)] transition-colors">
                Compare
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-[var(--accent)] transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[var(--accent)] transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Policy links" className="space-y-2.5">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--lead)]">
            Policies
          </div>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link href="/terms-and-conditions" className="hover:text-[var(--accent)] transition-colors">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-[var(--accent)] transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-[var(--accent)] transition-colors">
                Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/delivery-policy" className="hover:text-[var(--accent)] transition-colors">
                Delivery Policy
              </Link>
            </li>
            <li>
              <Link href="/grievance-redressal" className="hover:text-[var(--accent)] transition-colors">
                Grievance Redressal
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Purchase links" className="space-y-2.5">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--lead)]">
            Purchase
          </div>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>
              <Link href="/purchase" className="text-[var(--accent)] font-medium hover:underline">
                Buy Avinn
              </Link>
            </li>
            <li>
              <Link href="/#platforms" className="hover:text-[var(--accent)] transition-colors">
                Supported Platforms
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
