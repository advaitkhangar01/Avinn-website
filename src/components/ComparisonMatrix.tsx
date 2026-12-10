"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Terminal, Cpu, Layers } from "lucide-react";
import { COMPETITOR_ROWS } from "@/data/avinnContent";
import { usePricing } from "@/components/PricingProvider";

const COMPETITORS = [
  { key: "lmStudio" as const, name: "LM Studio", Icon: Layers },
  { key: "ollama" as const, name: "Ollama", Icon: Terminal },
  { key: "anythingLlm" as const, name: "AnythingLLM", Icon: Cpu },
];

export default function ComparisonMatrix() {
  const pricing = usePricing();
  const [activeComp, setActiveComp] = useState(0);

  const prev = () =>
    setActiveComp((c) => (c - 1 + COMPETITORS.length) % COMPETITORS.length);
  const next = () => setActiveComp((c) => (c + 1) % COMPETITORS.length);

  return (
    <section id="compare" className="section-std">
      <div className="wrap">
        <div className="section-head-center">
          <h2 className="features-h2">Avinn vs other offline AI apps</h2>
          <p className="features-p-18">
            Developer runners handle text models. Avinn brings conversational
            AI, voice, PC search, coding, documents, and image generation into
            one offline suite.
          </p>
        </div>
      </div>

      <div className="cmp2-wrap">
        <div className="cmp2-scroll" tabIndex={0} aria-label="Feature comparison table" role="region">
          <div className="cmp2">
          {/* Header Row */}
          <div className="cmp2-cell is-head">Capabilities</div>

          <div className="cmp2-cell is-head win">
            <div className="w-7 h-7 rounded-md bg-[#E8F2FF] flex items-center justify-center overflow-hidden">
              <Image
                src="/avinn-logo.png"
                alt="Avinn"
                width={22}
                height={22}
                className="object-contain"
              />
            </div>
            <span>Avinn</span>
          </div>

          {COMPETITORS.map((comp, idx) => {
            const Icon = comp.Icon;
            const visibleOnMobile = idx === activeComp;
            return (
              <div
                key={comp.key}
                className={`cmp2-cell is-head ${
                  visibleOnMobile ? "flex" : "hidden lg:flex"
                }`}
              >
                <div className="w-7 h-7 rounded-md bg-[rgba(232,242,255,0.06)] flex items-center justify-center text-[var(--muted)]">
                  <Icon size={16} />
                </div>
                <span>{comp.name}</span>
              </div>
            );
          })}

          {/* Data Rows */}
          {COMPETITOR_ROWS.map((row, rIdx) => {
            const isLast = rIdx === COMPETITOR_ROWS.length - 1;
            return (
              <React.Fragment key={row.capability}>
                <div className="cmp2-cell is-label">{row.capability}</div>
                <div
                  className={`cmp2-cell is-val win ${isLast ? "is-last" : ""}`}
                >
                  {row.avinn.replaceAll("₹5,000", pricing.priceText)}
                </div>
                {COMPETITORS.map((comp, idx) => {
                  const val = row[comp.key];
                  const isNo = val.toLowerCase() === "no";
                  const visibleOnMobile = idx === activeComp;
                  return (
                    <div
                      key={`${row.capability}-${comp.key}`}
                      className={`cmp2-cell is-val ${isNo ? "is-no" : ""} ${
                        visibleOnMobile ? "flex" : "hidden lg:flex"
                      }`}
                    >
                      {val}
                    </div>
                  );
                })}
              </React.Fragment>
            );
          })}
          </div>
        </div>

        {/* Tablet/Mobile Competitor Carousel Controls */}
        <div className="cmp-dotsnav">
          <button
            type="button"
            className="cdn-btn"
            aria-label="Previous competitor"
            onClick={prev}
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex items-center gap-2">
            {COMPETITORS.map((comp, idx) => (
              <button
                key={comp.key}
                type="button"
                aria-label={`Show ${comp.name}`}
                className={`cdn-dot ${idx === activeComp ? "active" : ""}`}
                onClick={() => setActiveComp(idx)}
              />
            ))}
          </div>
          <button
            type="button"
            className="cdn-btn"
            aria-label="Next competitor"
            onClick={next}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
