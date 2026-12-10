"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  WifiOff,
  ShieldCheck,
  Infinity as InfinityIcon,
  CheckCircle2,
  XCircle,
  Cloud,
  Monitor,
  Apple,
  Mic,
  Image as ImageIcon,
  MessageSquare,
  Search,
  Code2,
  Download,
  Sparkles,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import HeroVisual from "@/components/HeroVisual";
import { HowVisual, StepVisual } from "@/components/SectionVisuals";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import FaqSection from "@/components/FaqSection";
import NewsletterAndCta from "@/components/NewsletterAndCta";
import DownloadModal from "@/components/DownloadModal";
import Footer from "@/components/Footer";
import PricingSelector from "@/components/PricingSelector";
import { PricingProvider, usePricing } from "@/components/PricingProvider";
import {
  AVINN_STATS,
  MARQUEE_ITEMS,
  WHAT_IS_CARDS,
  HOW_IT_WORKS_ROWS,
  AVINN_VS_LIST,
  CLOUD_VS_LIST,
  THREE_STEPS,
  PLATFORM_TILES,
  ECOSYSTEM_STRIP,
  RELATED_FEATURES,
} from "@/data/avinnContent";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage({ initialRegionId = "IN" }: { initialRegionId?: import("@/data/regionalPricing").RegionId }) {
  return <PricingProvider initialRegionId={initialRegionId}><HomePageContent /></PricingProvider>;
}

function HomePageContent() {
  const pricing = usePricing();
  const localizePriceText = (text: string) => text.replaceAll("₹5,000", pricing.priceText);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.85, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar onOpenDownload={() => setDownloadOpen(true)} />

      <main ref={mainRef}>
        {/* 0. Hero Section */}
        <section className="section-hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <h1 className="features-h1">
                  Offline AI for your device
                </h1>
                <p className="hero-lead">
                  Intelligence without internet. Avinn brings conversational AI,
                  voice interaction, intelligent PC search, coding assistance,
                  document generation, and AI image generation directly to your
                  computer for {pricing.priceText} one-time.
                </p>
                <div className="cta-row">
                  <button
                    type="button"
                    onClick={() => setDownloadOpen(true)}
                    className="btn-white"
                  >
                    <Download size={18} />
                    <span>{pricing.configured ? `Get Avinn · ${pricing.priceText}` : "View regional pricing"}</span>
                  </button>
                  <a href="#how" className="btn-ghost">
                    How it works
                  </a>
                </div>
              </div>

              <div>
                <HeroVisual />
              </div>
            </div>
            <PricingSelector />
          </div>
        </section>

        {/* 1. Stats Bar (2x2 Grid) */}
        <section className="section-stats">
          <div className="wrap">
            <div className="stats-box">
              {AVINN_STATS.map((stat) => (
                <div key={stat.label} className="stat-cell">
                  <div className="stat-val">{localizePriceText(stat.value)}</div>
                  <div className="stat-lbl">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Capabilities & Local Engine Marquee */}
        <section id="capabilities" className="section-marquee">
          <div className="wrap">
            <h2 className="features-h2-lbl">
              Intelligence without internet
            </h2>
          </div>
          <div className="marquee-outer">
            <div className="mtrack">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <div key={`${item}-${idx}`} className="m-item">
                  <Sparkles size={18} />
                  <span>{localizePriceText(item)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. What is Offline AI */}
        <section id="what-is-offline" className="section-what reveal-section">
          <div className="wrap">
            <div className="section-head-center">
              <h2 className="features-h2">What is Avinn offline AI?</h2>
              <p className="features-p-18">
                A complete local AI suite that runs directly on your own
                computer instead of a remote server. Install Avinn once, work
                with the internet off, and keep every file and prompt on your
                machine.
              </p>
            </div>

            <div className="cards3">
              {WHAT_IS_CARDS.map((card) => {
                const Icon =
                  card.iconKey === "offline"
                    ? WifiOff
                    : card.iconKey === "shield"
                    ? ShieldCheck
                    : InfinityIcon;
                return (
                  <div key={card.title} className="vcard">
                    <div className="vcard-icon">
                      <Icon
                        size={42}
                        strokeWidth={1.6}
                        className={
                          card.iconKey === "offline"
                            ? "text-[#6EC8FF]"
                            : "text-[#E8F2FF]"
                        }
                      />
                    </div>
                    <h3 className="features-h3">{card.title}</h3>
                  <p className="vcard-p">{localizePriceText(card.description)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. How Offline AI Works */}
        <section id="how" className="section-how reveal-section">
          <div className="wrap">
            <div className="section-head-center">
              <h2 className="features-h2">How Avinn works offline</h2>
              <p className="features-p-18">
                Every part of Avinn runs on your device and computes locally,
                not on a cloud server.
              </p>
            </div>

            {HOW_IT_WORKS_ROWS.map((row) => (
              <div
                key={row.title}
                className={`frow ${row.reversed ? "rev" : ""}`}
              >
                <div>
                  <h3 className="is-frow-h2">{row.title}</h3>
                  <p className="frow-p">{row.description}</p>
                </div>
                <div className="frow-vis">
                  <HowVisual type={row.visualKey} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Offline AI vs Cloud AI */}
        <section className="section-std reveal-section">
          <div className="wrap">
            <div className="section-head-center">
              <h2 className="features-h2">Offline AI vs cloud AI</h2>
              <p className="features-p-18">
                Own your local AI workspace outright for {pricing.priceText} and run it
                privately on your own hardware.
              </p>
            </div>

            <div className="vs2">
              <div className="vscard win">
                <div className="vshead is-win">
                  <div className="w-6 h-6 rounded-md bg-[#E8F2FF] flex items-center justify-center overflow-hidden">
                    <Image
                      src="/avinn-logo.png"
                      alt="Avinn"
                      width={18}
                      height={18}
                      className="object-contain"
                    />
                  </div>
                  <span>Avinn · Offline</span>
                </div>
                <ul className="vslist">
                  {AVINN_VS_LIST.map((item) => (
                    <li key={item}>
                      <CheckCircle2
                        size={18}
                        className="text-[#4ade80] shrink-0"
                      />
                      <span>{localizePriceText(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="vscard">
                <div className="vshead">
                  <Cloud size={22} className="text-[var(--muted)]" />
                  <span>Cloud AI Subscriptions</span>
                </div>
                <ul className="vslist">
                  {CLOUD_VS_LIST.map((item) => (
                    <li key={item}>
                      <XCircle size={18} className="text-[#ff6060] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Three Steps */}
        <section id="steps" className="section-std reveal-section">
          <div className="wrap">
            <div className="section-head-center">
              <h2 className="features-h2">
                Running offline takes three steps
              </h2>
            </div>

            <div className="steps">
              {THREE_STEPS.map((step) => (
                <div key={step.step} className="step">
                  <StepVisual type={step.visualKey} />
                  <div className="step-body">
                    <div className="step-num">{step.step}</div>
                    <h4 className="step-txt-h4">{step.title}</h4>
                    <p className="step-txt-p">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="steps-cta">
              <button
                type="button"
                onClick={() => setDownloadOpen(true)}
                className="btn-white"
              >
                <Download size={18} />
                <span>{pricing.configured ? `Get Avinn · ${pricing.priceText}` : "View regional pricing"}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 7. Competitor Matrix */}
        <ComparisonMatrix />

        {/* 8. Platform Downloads */}
        <section id="platforms" className="section-std reveal-section">
          <div className="wrap">
            <div className="section-head-center">
              <h2 className="features-h2">Download to your device</h2>
              <p className="features-p-18">
                One {pricing.priceText} license. Local conversational AI, voice interaction,
                PC search, coding, documents, and image generation on your own
                hardware.
              </p>
            </div>

            <div className="ptiles">
              {PLATFORM_TILES.filter((tile) => tile.iconKey === "windows" || tile.iconKey === "macos").map((tile) => {
                const Icon = tile.iconKey === "windows" ? Monitor : Apple;
                return (
                  <button
                    key={tile.title}
                    type="button"
                    onClick={() => setDownloadOpen(true)}
                    className="ptile"
                  >
                    <Icon
                      size={40}
                      className={
                          tile.iconKey === "windows"
                          ? "text-[#6EC8FF]"
                          : "text-[#E8F2FF]"
                      }
                    />
                    <div className="ptile-title">{tile.title}</div>
                    <div className="ptile-sub">{tile.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <FaqSection />

        {/* 10. Built for Offline Independence Strip */}
        <section className="section-strip reveal-section">
          <div className="wrap">
            <div className="section-head-center" style={{ marginBottom: 32 }}>
              <h2 className="features-h2">Built for offline independence</h2>
              <p className="features-p-18">
                Every core AI workflow inside one local application.
              </p>
            </div>

            <div className="s_grid">
              {ECOSYSTEM_STRIP.map((item) => {
                const Icon =
                  item.iconKey === "chat"
                    ? MessageSquare
                    : item.iconKey === "mic"
                    ? Mic
                    : item.iconKey === "search"
                    ? Search
                    : item.iconKey === "code"
                    ? Code2
                    : ImageIcon;
                return (
                  <a key={item.title} href={item.href} className="s_link">
                    <Icon size={20} className="text-[#6EC8FF] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text)] truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--muted)] truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11. Core Capabilities / Related Features */}
        <section className="section-rel reveal-section">
          <div className="wrap">
            <div className="section-head-center" style={{ marginBottom: 36 }}>
              <h2 className="features-h2">Core capabilities</h2>
            </div>

            <div className="rel">
              {RELATED_FEATURES.map((feat) => (
                <a key={feat.title} href={feat.href} className="relcard">
                  <div>
                    <h4 className="relcard-h4">{feat.title}</h4>
                    <p className="relcard-p">{feat.description}</p>
                  </div>
                  <div className="relcard-arrow">→</div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 12 & 13. Newsletter & Bottom CTA */}
        <NewsletterAndCta onOpenDownload={() => setDownloadOpen(true)} />
      </main>

      <Footer />

      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
      />
    </>
  );
}
