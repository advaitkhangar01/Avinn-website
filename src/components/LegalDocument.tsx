import Link from "next/link";
import type { ReactNode } from "react";
import { BUSINESS_CONFIG, type PolicyStatusRecord } from "@/data/businessConfig";

export type LegalSection = { id: string; title: string; body: ReactNode };

const RELATED_POLICIES: readonly { id: PolicyStatusRecord["id"]; href: string; label: string }[] = [
  { id: "terms", href: "/terms-and-conditions", label: "Terms & Conditions" },
  { id: "privacy", href: "/privacy-policy", label: "Privacy Policy" },
  { id: "refund", href: "/refund-policy", label: "Refund Policy" },
  { id: "delivery", href: "/delivery-policy", label: "Delivery Policy" },
  { id: "grievance", href: "/grievance-redressal", label: "Grievance Redressal" },
];

export default function LegalDocument({
  kind,
  title,
  intro,
  sections,
}: {
  kind: PolicyStatusRecord["id"];
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  const policyMeta = BUSINESS_CONFIG.policies[kind];
  const otherPolicies = RELATED_POLICIES.filter((p) => p.id !== kind);

  return (
    <main className="legal-page">
      <div className="legal-wrap">
        <div className="legal-breadcrumb">
          <Link href="/">Avinn</Link>
          <span>/</span>
          <span>Legal</span>
          <span>/</span>
          <span>{title}</span>
        </div>
        <header className="legal-heading">
          <div className="legal-kicker">
            {BUSINESS_CONFIG.brandName.toUpperCase()} · {BUSINESS_CONFIG.enterpriseName} · LEGAL DOCUMENTATION
          </div>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          <div className="legal-meta">
            <span>
              <b>Version</b> {policyMeta.version}
            </span>
            <span>
              <b>Last updated</b> {policyMeta.lastUpdated}
            </span>
            <span>
              <b>Effective date</b> {policyMeta.effectiveDate}
            </span>
            <span>
              <b>Status</b> {policyMeta.statusLabel} ({policyMeta.status})
            </span>
          </div>
        </header>

        <aside className="legal-review-banner" aria-label="Publication status">
          <span className="legal-status-dot" aria-hidden="true" />
          <div>
            <strong>{policyMeta.statusLabel}</strong>
            <p>{policyMeta.statusNote}</p>
          </div>
        </aside>

        <div className="legal-layout">
          <details className="legal-toc" open>
            <summary>
              On this page <span aria-hidden="true">⌄</span>
            </summary>
            <nav aria-label={`${title} contents`}>
              <ol>
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>
          <div className="legal-copy">
            <div className="legal-document-note">
              <span>RELATED POLICIES</span>
              <div className="flex flex-wrap gap-4">
                {otherPolicies.map((policy) => (
                  <Link key={policy.id} href={policy.href}>
                    {policy.label} ↗
                  </Link>
                ))}
              </div>
            </div>
            {sections.map((section, index) => (
              <section className="legal-section" id={section.id} key={section.id}>
                <div className="legal-section-number">{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <h2>{section.title}</h2>
                  <div className="legal-prose">{section.body}</div>
                </div>
              </section>
            ))}
            <div className="legal-crosslink">
              <span>
                Need help? <Link href="/contact">Contact {BUSINESS_CONFIG.brandName} ↗</Link>
              </span>
              <span>
                Ready to review purchase terms? <Link href="/purchase">Purchase page ↗</Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
