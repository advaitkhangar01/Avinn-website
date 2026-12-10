"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/avinnContent";
import { usePricing } from "@/components/PricingProvider";

export default function FaqSection() {
  const pricing = usePricing();
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    FAQ_ITEMS.forEach((item, idx) => {
      if (item.defaultOpen) initial[idx] = true;
    });
    return initial;
  });

  const toggle = (idx: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <section id="faq" className="section-std">
      <div className="wrap">
        <div className="faqgrid">
          <div className="faqhead">
            <h2 className="faqhead-h2">FAQ</h2>
            <p className="features-p-18">
              Everything about running Avinn offline: privacy, capabilities, and
              one-time {pricing.priceText} pricing.
            </p>
          </div>

          <div className="faqlist">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = !!openIndices[idx];
              return (
                <div
                  key={item.question}
                  className={`fitem ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="fq-btn"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    id={`faq-question-${idx}`}
                    onClick={() => toggle(idx)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-[var(--muted)] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--accent)]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="fa-wrap"
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="fa-inner">
                      <p className="fa-p">{item.answer.replaceAll("₹5,000", pricing.priceText)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
