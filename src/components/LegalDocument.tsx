import Link from "next/link";
import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

export default function LegalDocument({
  kind,
  title,
  intro,
  sections,
}: {
  kind: "terms" | "privacy";
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  const other = kind === "terms"
    ? { href: "/privacy-policy", label: "Privacy Policy" }
    : { href: "/terms-and-conditions", label: "Terms & Conditions" };

  return (
    <main className="legal-page">
      <div className="legal-wrap">
        <div className="legal-breadcrumb"><Link href="/">Avinn</Link><span>/</span><span>Legal</span></div>
        <header className="legal-heading">
          <div className="legal-kicker">AVINN · LEGAL DOCUMENTATION</div>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          <div className="legal-meta">
            <span><b>Version</b> 0.1 · review draft</span>
            <span><b>Last updated</b> 10 December 2026</span>
            <span><b>Effective date</b> Pending approval</span>
          </div>
        </header>

        <aside className="legal-review-banner" aria-label="Publication status">
          <span className="legal-status-dot" aria-hidden="true" />
          <div><strong>Publication hold</strong><p>This is a drafting package for business verification and review by qualified Indian technology, consumer and data-protection counsel. It is not an operative contract or notice. The operator’s legal identity, sales terms and technical data flows are not verified.</p></div>
        </aside>

        <div className="legal-layout">
          <details className="legal-toc" open>
            <summary>On this page <span aria-hidden="true">⌄</span></summary>
            <nav aria-label={`${title} contents`}>
              <ol>{sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a></li>)}</ol>
            </nav>
          </details>
          <div className="legal-copy">
            <div className="legal-document-note"><span>READ WITH</span><Link href={other.href}>{other.label} ↗</Link></div>
            {sections.map((section, index) => (
              <section className="legal-section" id={section.id} key={section.id}>
                <div className="legal-section-number">{String(index + 1).padStart(2, "0")}</div>
                <div><h2>{section.title}</h2><div className="legal-prose">{section.body}</div></div>
              </section>
            ))}
            <div className="legal-crosslink">Related document <Link href={other.href}>{other.label} <span aria-hidden="true">↗</span></Link></div>
          </div>
        </div>
      </div>
    </main>
  );
}
