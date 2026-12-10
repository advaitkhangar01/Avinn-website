"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  MessageSquare,
  Mic,
  Search,
  Code2,
  Image as ImageIcon,
  Menu,
  X,
  Laptop,
  ShieldCheck,
  Terminal,
} from "lucide-react";

interface NavbarProps {
  onOpenDownload: () => void;
}

const ECOSYSTEM_ITEMS = [
  {
    title: "Conversational AI",
    sub: "Private local chat workspace",
    href: "/#capabilities",
    icon: MessageSquare,
  },
  {
    title: "AI Image Interpretation",
    sub: "Local image understanding",
    href: "/#capabilities",
    icon: ImageIcon,
  },
  {
    title: "Voice Interaction",
    sub: "Local speech mode",
    href: "/#how",
    icon: Mic,
  },
  {
    title: "Intelligent PC Search",
    sub: "Local file search",
    href: "/#how",
    icon: Search,
  },
  {
    title: "Coding Assistance",
    sub: "Offline code & debug",
    href: "/#steps",
    icon: Code2,
  },
];

const CAPABILITY_ITEMS = [
  { title: "Offline AI", href: "/#what-is-offline" },
  { title: "Image Interpretation", href: "/#capabilities" },
  { title: "Voice Mode", href: "/#how" },
  { title: "PC Search", href: "/#how" },
  { title: "Coding Assistant", href: "/#steps" },
  { title: "Compare Apps", href: "/#compare" },
  { title: "FAQ", href: "/#faq" },
];

const PLATFORM_ITEMS = [
  { title: "Avinn for Windows", href: "/#platforms" },
  { title: "Avinn for macOS", href: "/#platforms" },
  { title: "Avinn for Linux", href: "/#platforms" },
];

export default function Navbar({ onOpenDownload }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMounted, setMobileMounted] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMobileMounted(false), 180);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (mobileOpen) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileOpen]);

  useEffect(() => () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeMobileMenu, mobileOpen]);

  const toggleMobileSection = (key: string) => {
    setMobileSection((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <nav id="nav" className={`header ${scrolled ? "up" : ""}`}>
        <Link href="/" className="logo" aria-label="Avinn Home">
          <Image
            src="/avinn-logo.png"
            alt="Avinn Logo"
            width={48}
            height={48}
            className="logo-mark"
            priority
          />
          <span className="logo-name">Avinn</span>
        </Link>

        <div className="nav-center">
          <div className="nav-dd">
            <button type="button" className="nav-link">
              Ecosystem <ChevronDown size={16} />
            </button>
            <div className="nav-dd-panel is-eco">
              {ECOSYSTEM_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.title} href={item.href} className="nav-dd-item">
                    <div className="nav-dd-icon">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="nav-dd-title">{item.title}</div>
                      <div className="nav-dd-sub">{item.sub}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="nav-dd">
            <button type="button" className="nav-link active">
              Capabilities <ChevronDown size={16} />
            </button>
            <div className="nav-dd-panel is-features">
              <div className="nav-dd-grid">
                {CAPABILITY_ITEMS.map((item) => (
                  <Link key={item.title} href={item.href} className="nav-dd-item">
                    <div className="nav-dd-title">{item.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="nav-dd">
            <button type="button" className="nav-link">
              Platforms <ChevronDown size={16} />
            </button>
            <div className="nav-dd-panel is-products">
              {PLATFORM_ITEMS.map((item) => (
                <Link key={item.title} href={item.href} className="nav-dd-item">
                  <div className="nav-dd-title">{item.title}</div>
                </Link>
              ))}
            </div>
          </div>

          <Link href="/#compare" className="nav-link">
            Compare
          </Link>
          <Link href="/#faq" className="nav-link">
            FAQ
          </Link>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
          <Link href="/purchase" className="nav-link">
            Buy Avinn
          </Link>
        </div>

        <div className="nav-right">
          <button
            type="button"
            onClick={onOpenDownload}
            className="btn-header"
          >
            Download
          </button>
          <div className="nav-socials">
            <Link
              href="/#capabilities"
              className="nav-social-btn"
              aria-label="Conversational AI"
              title="Conversational AI"
            >
              <Terminal size={20} />
            </Link>
            <Link
              href="/#how"
              className="nav-social-btn"
              aria-label="Offline Privacy"
              title="Offline Privacy"
            >
              <ShieldCheck size={20} />
            </Link>
            <Link
              href="/#platforms"
              className="nav-social-btn"
              aria-label="Desktop Platforms"
              title="Desktop Platforms"
            >
              <Laptop size={20} />
            </Link>
            <Link
              href="/#capabilities"
              className="nav-social-btn"
              aria-label="AI Image Interpretation"
              title="AI Image Interpretation"
            >
              <ImageIcon size={20} />
            </Link>
          </div>
        </div>

        <button
          id="amBurger"
          ref={menuButtonRef}
          type="button"
          className="burger-btn"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
            setMobileMounted(true);
            setMobileOpen(true);
          }}
        >
          <Menu size={22} />
        </button>
      </nav>

      {mobileMounted && (
        <div
          id="mobile-navigation"
          className={`mobile-drawer fixed inset-0 z-[300] flex flex-col overflow-y-auto p-6 ${mobileOpen ? "is-open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-hidden={!mobileOpen}
          aria-label="Avinn navigation"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="logo"
            >
              <Image
                src="/avinn-logo.png"
                alt="Avinn Logo"
                width={40}
                height={40}
                className="logo-mark mobile-logo-mark"
              />
              <span className="logo-name">Avinn</span>
            </Link>
            <button
              type="button"
              className="burger-btn"
              style={{ display: "inline-flex" }}
              aria-label="Close navigation menu"
              onClick={() => {
                closeMobileMenu();
                menuButtonRef.current?.focus();
              }}
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-col gap-3 py-6">
            <button
              type="button"
              aria-expanded={mobileSection === "eco"}
              aria-controls="mobile-ecosystem-links"
              onClick={() => toggleMobileSection("eco")}
              className="flex items-center justify-between py-3 text-left text-xl font-semibold text-[var(--text)]"
            >
              <span>Ecosystem</span>
              <ChevronDown
                size={20}
                className={`transition-transform ${
                  mobileSection === "eco" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileSection === "eco" && (
              <div id="mobile-ecosystem-links" className="flex flex-col gap-2 pl-3 pb-3">
                {ECOSYSTEM_ITEMS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="py-2 text-base text-[var(--muted)]"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}

            <button
              type="button"
              aria-expanded={mobileSection === "cap"}
              aria-controls="mobile-capability-links"
              onClick={() => toggleMobileSection("cap")}
              className="flex items-center justify-between py-3 text-left text-xl font-semibold text-[var(--text)]"
            >
              <span>Capabilities</span>
              <ChevronDown
                size={20}
                className={`transition-transform ${
                  mobileSection === "cap" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileSection === "cap" && (
              <div id="mobile-capability-links" className="flex flex-col gap-2 pl-3 pb-3">
                {CAPABILITY_ITEMS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="py-2 text-base text-[var(--muted)]"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}

            <button
              type="button"
              aria-expanded={mobileSection === "plat"}
              aria-controls="mobile-platform-links"
              onClick={() => toggleMobileSection("plat")}
              className="flex items-center justify-between py-3 text-left text-xl font-semibold text-[var(--text)]"
            >
              <span>Platforms</span>
              <ChevronDown
                size={20}
                className={`transition-transform ${
                  mobileSection === "plat" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileSection === "plat" && (
              <div id="mobile-platform-links" className="flex flex-col gap-2 pl-3 pb-3">
                {PLATFORM_ITEMS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="py-2 text-base text-[var(--muted)]"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/#compare"
              onClick={closeMobileMenu}
              className="py-3 text-xl font-semibold text-[var(--text)]"
            >
              Compare
            </Link>
            <Link
              href="/#faq"
              onClick={closeMobileMenu}
              className="py-3 text-xl font-semibold text-[var(--text)]"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="py-3 text-xl font-semibold text-[var(--text)]"
            >
              Contact
            </Link>
            <Link
              href="/purchase"
              onClick={closeMobileMenu}
              className="py-3 text-xl font-semibold text-[var(--accent)]"
            >
              Buy Avinn
            </Link>
          </div>

          <div className="mt-auto pt-6 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                onOpenDownload();
              }}
              className="btn-white w-full"
            >
              Download Avinn
            </button>
          </div>
        </div>
      )}
    </>
  );
}
