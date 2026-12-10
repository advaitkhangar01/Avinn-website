import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="section-footer">
      <div className="foot-copy">
        Support mail:{" "}
        <a href="mailto:support@avinn.ai" className="hover:text-[var(--accent)]">
          support@avinn.ai
        </a>
      </div>
      <div className="foot-links">
        <Link href="/#capabilities" className="foot-link">
          Capabilities
        </Link>
        <Link href="/#compare" className="foot-link">
          Compare
        </Link>
        <Link href="/#platforms" className="foot-link">
          Platforms
        </Link>
        <Link href="/#faq" className="foot-link">
          FAQ
        </Link>
        <Link href="/terms-and-conditions" className="foot-link">
          Terms
        </Link>
        <Link href="/privacy-policy" className="foot-link">
          Privacy
        </Link>
      </div>
    </footer>
  );
}
