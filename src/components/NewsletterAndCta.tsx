"use client";

import React, { useEffect, useRef } from "react";
import { Download } from "lucide-react";
import { usePricing } from "@/components/PricingProvider";

interface NewsletterAndCtaProps {
  onOpenDownload: () => void;
}

export default function NewsletterAndCta({
  onOpenDownload,
}: NewsletterAndCtaProps) {
  const pricing = usePricing();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let offset = 0;
    let lastFrame = 0;
    let isVisible = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.ceil(parent.clientWidth * ratio);
      canvas.height = Math.ceil(parent.clientHeight * ratio);
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(0, true);
    };

    const draw = (timestamp: number, force = false) => {
      if (!force && timestamp - lastFrame < 1000 / 24) return;
      lastFrame = timestamp;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const step = 48;
      if (!reducedMotion.matches) offset = (offset + 0.15) % step;

      ctx.strokeStyle = "rgba(110, 200, 255, 0.055)";
      ctx.lineWidth = 1;

      for (let x = -step + offset; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        20,
        w / 2,
        h / 2,
        Math.max(w, h) * 0.52
      );
      grad.addColorStop(0, "rgba(11, 15, 22, 0)");
      grad.addColorStop(1, "rgba(11, 15, 22, 1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (!force && !reducedMotion.matches && isVisible && document.visibilityState === "visible") {
        animId = requestAnimationFrame((nextTimestamp) => draw(nextTimestamp));
      }
    };

    const stop = () => {
      if (animId) cancelAnimationFrame(animId);
      animId = 0;
    };
    const start = () => {
      stop();
      if (isVisible && document.visibilityState === "visible" && !reducedMotion.matches) {
        animId = requestAnimationFrame((timestamp) => draw(timestamp));
      } else {
        draw(0, true);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) start();
      else stop();
    }, { rootMargin: "100px" });
    observer.observe(canvas);
    const onVisibilityChange = () => start();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", start);
    resize();
    start();

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <>
      {/* Newsletter */}
      <section className="sec-nl">
        <div className="nl-card">
          <div>
            <h2 className="nl-h2">
              Avinn
              <br />
              release updates
            </h2>
            <p className="features-p-18">
              Release notes and product updates will be posted here.
            </p>
          </div>

          <div className="nl-form-wrap">
            <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-tint)] px-6 py-4 text-sm text-[var(--text)]">
              Email sign-up is not available yet.
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cta-wrap">
        <canvas
          ref={canvasRef}
          id="cta-particles"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        />
        <h2 className="cta-h">
          Intelligence without internet.
          <span className="color-muted">One-time · {pricing.priceText}.</span>
        </h2>
        <button
          type="button"
          onClick={onOpenDownload}
          className="btn-cta-large"
        >
          <Download size={42} strokeWidth={2.2} />
          <span>View pricing · {pricing.priceText}</span>
        </button>
      </section>
    </>
  );
}
