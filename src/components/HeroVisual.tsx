"use client";

import React from "react";
import { usePricing } from "@/components/PricingProvider";
import Image from "next/image";
import {
  MessageSquare,
  Mic,
  Search,
  Code2,
  Image as ImageIcon,
  WifiOff,
  CheckCircle2,
  Paperclip,
} from "lucide-react";

export default function HeroVisual() {
  const pricing = usePricing();
  return (
    <div className="relative w-full max-w-[566px] mx-auto select-none">
      {/* Subtle Ice Blue radial glow behind device */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-3xl opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 60% 45%, rgba(110, 200, 255, 0.25), transparent 68%)",
        }}
      />

      {/* Laptop Mockup */}
      <div className="relative w-[92%] aspect-[16/10] rounded-t-[14px] border border-[rgba(232,242,255,0.16)] bg-[#090D14] shadow-2xl overflow-hidden flex flex-col">
        {/* Window Chrome */}
        <div className="h-7 px-3 flex items-center justify-between border-b border-[rgba(232,242,255,0.08)] bg-[#0E141F]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[rgba(232,242,255,0.18)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[rgba(232,242,255,0.18)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[rgba(232,242,255,0.18)]" />
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[rgba(110,200,255,0.1)] border border-[rgba(110,200,255,0.28)]">
            <WifiOff size={10} className="text-[#6EC8FF]" />
            <span className="text-[10px] font-medium text-[#6EC8FF]">
              Offline · Local Mode
            </span>
          </div>
          <div className="w-8" />
        </div>

        {/* App Body */}
        <div className="flex-1 grid grid-cols-[128px_1fr] min-h-0">
          {/* Sidebar */}
          <div className="border-r border-[rgba(232,242,255,0.08)] bg-[#0B0F16] p-2.5 flex flex-col gap-1">
            <div className="flex items-center gap-2 px-1.5 py-1.5 mb-1">
              <div className="w-4 h-4 rounded bg-[#E8F2FF] flex items-center justify-center overflow-hidden">
                <Image
                  src="/avinn-logo.png"
                  alt="Avinn"
                  width={14}
                  height={14}
                  className="object-contain"
                />
              </div>
              <span className="text-[11px] font-semibold text-[#E8F2FF] font-[var(--font-sora)]">
                Avinn
              </span>
            </div>

            {[
              { icon: MessageSquare, label: "Chat AI", active: true },
              { icon: ImageIcon, label: "Image Q&A", active: false },
              { icon: Mic, label: "Voice Mode", active: false },
              { icon: Search, label: "PC Search", active: false },
              { icon: Code2, label: "Code Assist", active: false },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[10.5px] ${
                    item.active
                      ? "bg-[rgba(110,200,255,0.12)] text-[#E8F2FF] border border-[rgba(110,200,255,0.28)]"
                      : "text-[rgba(232,242,255,0.58)]"
                  }`}
                >
                  <Icon
                    size={12}
                    className={item.active ? "text-[#6EC8FF]" : ""}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>

          {/* Main Chat Workspace */}
          <div className="p-3.5 flex flex-col justify-between bg-[#0D121B]">
            <div className="space-y-2 pr-12">
              <div className="text-[11px] font-semibold text-[#E8F2FF]">
                AI Image Interpretation
              </div>

              {/* User message with image attachment */}
              <div className="rounded-lg border border-[rgba(232,242,255,0.12)] bg-[#111824] p-2 space-y-1.5">
                <div className="flex items-center gap-2 rounded bg-[#0B0F16] border border-[rgba(110,200,255,0.28)] px-2 py-1">
                  <div className="w-5 h-5 rounded bg-[rgba(110,200,255,0.14)] flex items-center justify-center shrink-0">
                    <ImageIcon size={11} className="text-[#6EC8FF]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-medium text-[#E8F2FF] truncate">
                      site-photo.png
                    </div>
                    <div className="text-[8px] text-[rgba(232,242,255,0.5)]">
                      Attached image
                    </div>
                  </div>
                </div>
                <div className="text-[9.5px] text-[rgba(232,242,255,0.85)] leading-snug">
                  What does this image show?
                </div>
              </div>

              {/* Assistant interpretation response */}
              <div className="rounded-lg border border-[rgba(110,200,255,0.22)] bg-[rgba(110,200,255,0.06)] px-2.5 py-1.5 text-[9.5px] leading-relaxed text-[rgba(232,242,255,0.8)]">
                <strong className="text-[#6EC8FF]">Avinn:</strong> Shows a
                local network rack with 3 active status LEDs and labeled patch
                cables.
              </div>
            </div>

            {/* Prompt Bar */}
            <div className="mt-2 rounded-lg border border-[rgba(232,242,255,0.12)] bg-[#111824] px-2.5 py-1.5 flex items-center justify-between pr-16">
              <span className="text-[10px] text-[rgba(232,242,255,0.45)] truncate">
                Attach image or ask Avinn...
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <Paperclip size={11} className="text-[#6EC8FF]" />
                <Mic size={11} className="text-[#6EC8FF]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Laptop Base */}
      <div className="w-[96%] -ml-[2%] h-2.5 rounded-b-lg bg-gradient-to-b from-[#232B3A] to-[#111620] border-t border-[rgba(232,242,255,0.18)]" />

      {/* Overlapping Mobile / Companion Preview */}
      <div className="absolute right-0 bottom-0 w-[30%] aspect-[9/18.5] rounded-[20px] border-2 border-[rgba(232,242,255,0.22)] bg-[#090D14] shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-2.5 flex flex-col justify-between overflow-hidden">
        <div className="flex flex-col items-center pt-1.5">
          <div className="w-7 h-7 rounded-lg bg-[#E8F2FF] flex items-center justify-center mb-1.5">
            <Image
              src="/avinn-logo.png"
              alt="Avinn Companion"
              width={20}
              height={20}
              className="object-contain"
            />
          </div>
          <div className="text-[9.5px] font-semibold text-[#E8F2FF] text-center leading-tight">
            Offline Suite
          </div>
          <div className="text-[7.5px] text-[rgba(232,242,255,0.5)] text-center mt-0.5">
            Local tools active
          </div>
        </div>

        <div className="space-y-1.5 my-1">
          {["Conversational AI", "Image Q&A", "Voice Mode", "PC Search"].map(
            (tool) => (
              <div
                key={tool}
                className="flex items-center justify-between px-2 py-1 rounded-md bg-[#121926] border border-[rgba(232,242,255,0.08)]"
              >
                <span className="text-[8px] text-[#E8F2FF] truncate">
                  {tool}
                </span>
                <CheckCircle2 size={9} className="text-[#6EC8FF] shrink-0" />
              </div>
            )
          )}
        </div>

        <div className="rounded-full bg-[#E8F2FF] text-[#0B0F16] text-[8.5px] font-semibold py-1.5 text-center">
          {pricing.priceText} · One-time
        </div>
      </div>
    </div>
  );
}
