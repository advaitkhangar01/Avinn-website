"use client";

import React from "react";
import Image from "next/image";
import {
  HardDrive,
  Cpu,
  ShieldCheck,
  WifiOff,
  FolderOpen,
  MessageSquare,
  Mic,
  Search,
  Code2,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

export function HowVisual({
  type,
}: {
  type: "storage" | "compute" | "airgap";
}) {
  if (type === "storage") {
    return (
      <div className="fvis p-6">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 68% 50%, rgba(110, 200, 255, 0.25), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-8">
          <div className="w-28 h-32 rounded-2xl border border-[rgba(232,242,255,0.22)] bg-[#0B0F16] flex flex-col items-center justify-center gap-2 shadow-lg">
            <HardDrive size={44} className="text-[#E8F2FF]" strokeWidth={1.3} />
            <span className="text-[11px] text-[rgba(232,242,255,0.65)]">
              LOCAL SSD
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="w-24 h-7 rounded-lg border border-[rgba(232,242,255,0.18)] bg-[#101622] px-3 flex items-center text-[11px] text-[rgba(232,242,255,0.7)]">
              Voice Engine
            </div>
            <div className="w-24 h-7 rounded-lg border border-[#6EC8FF] bg-[#6EC8FF] px-3 flex items-center text-[11px] font-semibold text-[#0B0F16] shadow-[0_0_24px_rgba(110,200,255,0.45)]">
              Avinn Core
            </div>
            <div className="w-24 h-7 rounded-lg border border-[rgba(232,242,255,0.18)] bg-[#101622] px-3 flex items-center text-[11px] text-[rgba(232,242,255,0.7)]">
              PC Index
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "compute") {
    return (
      <div className="fvis p-6">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 35% 50%, rgba(110, 200, 255, 0.22), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl border border-[rgba(232,242,255,0.24)] bg-[#0B0F16] flex items-center justify-center shadow-lg">
            <Cpu size={46} className="text-[#E8F2FF]" strokeWidth={1.3} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Chat", icon: MessageSquare, active: true },
              { label: "Voice", icon: Mic, active: false },
              { label: "Search", icon: Search, active: false },
              { label: "Code", icon: Code2, active: false },
              { label: "Docs", icon: FileText, active: false },
              { label: "Image", icon: ImageIcon, active: false },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`w-14 h-12 rounded-lg border flex flex-col items-center justify-center gap-1 ${
                    item.active
                      ? "border-[#6EC8FF] bg-[rgba(110,200,255,0.12)] text-[#6EC8FF]"
                      : "border-[rgba(232,242,255,0.16)] bg-[#101622] text-[rgba(232,242,255,0.75)]"
                  }`}
                >
                  <Icon size={14} />
                  <span className="text-[9px]">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fvis p-6">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(110, 200, 255, 0.25), transparent 58%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(110,200,255,0.4)] bg-[rgba(110,200,255,0.1)] text-[#6EC8FF] text-xs font-medium">
          <WifiOff size={14} />
          <span>Zero External Requests</span>
        </div>
        <div className="w-48 h-28 rounded-2xl border border-[rgba(232,242,255,0.22)] bg-[#0B0F16] flex flex-col items-center justify-center gap-2">
          <ShieldCheck size={38} className="text-[#E8F2FF]" strokeWidth={1.4} />
          <span className="text-xs text-[rgba(232,242,255,0.7)]">
            Closed Local System
          </span>
        </div>
      </div>
    </div>
  );
}

export function StepVisual({
  type,
}: {
  type: "install" | "models" | "chat";
}) {
  if (type === "install") {
    return (
      <div className="step-vis p-4">
        <div className="flex items-center gap-5">
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-14 h-14 rounded-xl bg-[#E8F2FF] flex items-center justify-center shadow-lg">
              <Image
                src="/avinn-logo.png"
                alt="Avinn Installer"
                width={42}
                height={42}
                className="object-contain"
              />
            </div>
            <span className="text-[10px] text-[rgba(232,242,255,0.6)]">
              Avinn.exe
            </span>
          </div>
          <span className="text-[#6EC8FF] text-lg font-semibold">→</span>
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-14 h-14 rounded-xl bg-[rgba(110,200,255,0.14)] border border-[rgba(110,200,255,0.4)] flex items-center justify-center text-[#6EC8FF]">
              <FolderOpen size={28} />
            </div>
            <span className="text-[10px] text-[rgba(232,242,255,0.6)]">
              Applications
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "models") {
    return (
      <div className="step-vis p-4">
        <div className="flex items-center justify-center -space-x-3">
          {[Mic, Search, Code2, FileText, ImageIcon].map((Icon, idx) => (
            <div
              key={idx}
              className={`rounded-full border flex items-center justify-center shadow-lg ${
                idx === 2
                  ? "w-16 h-16 z-20 bg-[#131A26] border-[#6EC8FF] text-[#6EC8FF]"
                  : "w-12 h-12 z-10 bg-[#0E131D] border-[rgba(232,242,255,0.18)] text-[#E8F2FF]"
              }`}
            >
              <Icon size={idx === 2 ? 26 : 18} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="step-vis p-3">
      <div className="w-full h-full rounded-xl border border-[rgba(232,242,255,0.14)] bg-[#0E131D] p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#6EC8FF]" />
            <span className="text-[10px] font-medium text-[#E8F2FF]">
              Avinn Local Workspace
            </span>
          </div>
          <span className="text-[9px] text-[#4ade80]">Offline Ready</span>
        </div>
        <div className="text-center text-xs text-[rgba(232,242,255,0.75)] font-medium">
          How can I help you offline today?
        </div>
        <div className="rounded-lg bg-[#131A26] border border-[rgba(232,242,255,0.1)] px-2.5 py-1.5 text-[10px] text-[rgba(232,242,255,0.45)] flex items-center justify-between">
          <span>Search PC, write code, draft doc...</span>
          <Mic size={11} className="text-[#6EC8FF]" />
        </div>
      </div>
    </div>
  );
}
