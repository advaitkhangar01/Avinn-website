"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LegalPageChrome({ children }: { children: ReactNode }) {
  const router = useRouter();
  return (
    <>
      <Navbar onOpenDownload={() => router.push("/#regional-pricing-title")} />
      {children}
      <Footer />
    </>
  );
}
