"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, CheckCircle2 } from "lucide-react";
import { usePricing } from "@/components/PricingProvider";

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DownloadModal({ open, onClose }: DownloadModalProps) {
  const pricing = usePricing();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--accent-border)] bg-[#0E131D] p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="download-dialog-title"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border)]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#E8F2FF] flex items-center justify-center overflow-hidden">
              <Image
                src="/avinn-logo.png"
                alt="Avinn"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div>
              <h3 id="download-dialog-title" className="text-xl font-bold text-[var(--text)] m-0">
                Get Avinn Offline Suite
              </h3>
              <p className="text-xs text-[var(--accent)] mt-0.5 font-medium">
                INTELLIGENCE WITHOUT INTERNET · {pricing.priceText} ONE-TIME
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="py-5 space-y-3">
          <div className="text-sm text-[var(--lead)]">
            Core offline-first capabilities with zero monthly fees:
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-[var(--muted)]">
            {[
              "Conversational AI",
              "AI Image Interpretation",
              "Voice Interaction",
              "Intelligent PC Search",
              "Coding Assistance",
              "Local Vision Support",
            ].map((cap) => (
              <div key={cap} className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-[#4ade80] shrink-0" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-tint)] p-4 text-sm leading-relaxed text-[var(--lead)]">
          Online checkout and software delivery are not connected yet. No payment will be collected here. You can review the full order summary, billing form, and policy requirements on the dedicated purchase page.
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/purchase"
            onClick={onClose}
            className="btn-white"
          >
            Go to Purchase Page
          </Link>
        </div>
      </div>
    </div>
  );
}
