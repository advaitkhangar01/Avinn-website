"use client";

import { useEffect, useRef } from "react";

const MAX_FRAME_RATE = 30;
const FRAME_INTERVAL = 1000 / MAX_FRAME_RATE;
const COLORS = ["110, 200, 255", "150, 218, 255", "232, 242, 255"] as const;
const OPACITY_LEVELS = 8;

type WaveLayer = {
  center: number;
  span: number;
  xStep: number;
  yStep: number;
  speed: number;
  wavelength: number;
  amplitude: number;
  phase: number;
  color: number;
  alpha: number;
  size: number;
};

type Particle = {
  x: number;
  offset: number;
  phase: number;
  seed: number;
  size: number;
  layer: number;
};

const WAVES: WaveLayer[] = [
  { center: 0.2, span: 0.16, xStep: 16, yStep: 11, speed: 26, wavelength: 0.86, amplitude: 0.09, phase: 0.5, color: 0, alpha: 0.62, size: 0.85 },
  { center: 0.51, span: 0.18, xStep: 18, yStep: 12, speed: 20, wavelength: 1.08, amplitude: 0.11, phase: 2.3, color: 1, alpha: 0.68, size: 0.98 },
  { center: 0.82, span: 0.16, xStep: 20, yStep: 13, speed: 15, wavelength: 1.3, amplitude: 0.1, phase: 4.4, color: 2, alpha: 0.6, size: 1.08 },
];

function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function createParticles(width: number, height: number, mobile: boolean, limit: number) {
  const spacingScale = Math.sqrt(Math.max(1, width * height / 2_073_600 / (limit / 6_200)));
  const particles: Particle[] = [];
  let index = 0;

  WAVES.forEach((wave, layer) => {
    const xStep = (mobile ? wave.xStep * 0.94 : wave.xStep) * spacingScale;
    const yStep = (mobile ? wave.yStep * 1.02 : wave.yStep) * spacingScale;
    const halfSpan = height * wave.span * 0.5;
    const columns = Math.ceil(width / xStep) + 2;
    const rows = Math.ceil((halfSpan * 2) / yStep) + 1;

    for (let row = 0; row < rows; row += 1) {
      const offset = -halfSpan + row * yStep;
      for (let column = 0; column < columns; column += 1) {
        const seed = index + 1;
        const x = (column - 1) * xStep + (random(seed * 11) - 0.5) * xStep * 0.42;
        particles.push({
          x,
          offset: offset + (random(seed * 17) - 0.5) * yStep * 0.44,
          phase: random(seed * 23) * Math.PI * 2,
          seed: random(seed * 31),
          size: wave.size * (0.68 + random(seed * 43) * 0.66),
          layer,
        });
        index += 1;
      }
    }
  });

  return particles;
}

export default function AsciiBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      strength: 0,
      targetStrength: 0,
    };

    let width = 0;
    let height = 0;
    let ratio = 1;
    let mobile = false;
    let particles: Particle[] = [];
    let particleX = new Float32Array(0);
    let particleY = new Float32Array(0);
    let particleSize = new Float32Array(0);
    let nextInGroup = new Int32Array(0);
    const groupHeads = new Int32Array(WAVES.length * OPACITY_LEVELS);
    let frame = 0;
    let lastFrame = 0;
    let previousTime = 0;
    let elapsed = 0;

    const drawFoundation = (time: number) => {
      const base = context.createLinearGradient(0, 0, width, height);
      base.addColorStop(0, "#0B0F16");
      base.addColorStop(0.48, "#0D1420");
      base.addColorStop(1, "#0B0F16");
      context.fillStyle = base;
      context.fillRect(0, 0, width, height);

      const glow = (x: number, y: number, radius: number, color: string, alpha: number) => {
        const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(${color}, ${alpha})`);
        gradient.addColorStop(0.48, `rgba(${color}, ${alpha * 0.34})`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      };

      const drift = Math.sin(time * 0.07) * width * 0.035;
      glow(width * 0.07 + drift, height * 0.15, width * 0.47, "110, 200, 255", 0.1);
      glow(width * 0.94 - drift, height * 0.77, width * 0.54, "70, 152, 214", 0.095);
      glow(width * 0.51, height * 0.49 + Math.cos(time * 0.055) * height * 0.025, width * 0.3, "110, 200, 255", 0.055);
      if (pointer.strength > 0.003) {
        glow(pointer.x, pointer.y, 260, "110, 200, 255", pointer.strength * 0.19);
      }
    };

    const waveCenter = (x: number, time: number, wave: WaveLayer) => {
      const travel = time * wave.speed;
      const primary = Math.sin((x / (width * wave.wavelength)) * Math.PI * 2 - travel * 0.012 + wave.phase);
      const secondary = Math.sin((x / (width * wave.wavelength * 0.52)) * Math.PI * 2 + travel * 0.008 + wave.phase * 1.7);
      const slowShape = Math.sin((x / (width * 2.6)) * Math.PI * 2 - travel * 0.003 + wave.phase * 0.6);
      return height * wave.center + height * wave.amplitude * (primary + secondary * 0.3 + slowShape * 0.18);
    };

    const drawParticles = (time: number) => {
      groupHeads.fill(-1);
      const pointerRadius = mobile ? 145 : 185;
      const flow = mobile ? 0 : pointer.strength;

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        const wave = WAVES[particle.layer];
        const advectedX = particle.x + time * wave.speed;
        const x = ((advectedX % (width + wave.xStep * 2)) + (width + wave.xStep * 2)) % (width + wave.xStep * 2) - wave.xStep;
        const baseY = waveCenter(x, time, wave) + particle.offset;
        const detail = Math.sin(time * 0.8 + particle.phase + x * 0.009) * height * 0.006;
        let y = baseY + detail;

        const dx = flow > 0.003 ? x - pointer.x : 0;
        const dy = flow > 0.003 ? y - pointer.y : 0;
        const distance = Math.hypot(dx, dy);
        const influence = flow * Math.max(0, 1 - distance / pointerRadius);
        let level: number;
        if (influence > 0) {
          const push = influence * 24;
          const invDistance = 1 / Math.max(1, distance);
          const displacedX = x + dx * invDistance * push;
          y += dy * invDistance * push - influence * 11;
          // A small horizontal bend lets the passing cursor deform the stream itself.
          const ribbonBend = influence * Math.sin((x - pointer.x) * 0.018) * 9;
          const finalX = ((displacedX + ribbonBend + width + wave.xStep) % (width + wave.xStep * 2)) - wave.xStep;
          const bandFade = Math.max(0, 1 - Math.abs(particle.offset) / (height * wave.span * 0.58));
          const shimmer = 0.64 + 0.36 * Math.sin(time * 0.75 + particle.phase + particle.seed * 5);
          const opacity = Math.max(0.08, bandFade * shimmer * wave.alpha * (1 + influence * 0.6));
          const size = particle.size * (1 + influence * 0.34);
          particleX[index] = finalX;
          particleY[index] = y;
          particleSize[index] = size;
          level = Math.min(OPACITY_LEVELS - 1, Math.floor(opacity * OPACITY_LEVELS));
        } else {
          const bandFade = Math.max(0, 1 - Math.abs(particle.offset) / (height * wave.span * 0.58));
          const shimmer = 0.64 + 0.36 * Math.sin(time * 0.75 + particle.phase + particle.seed * 5);
          const opacity = Math.max(0.08, bandFade * shimmer * wave.alpha);
          level = Math.min(OPACITY_LEVELS - 1, Math.floor(opacity * OPACITY_LEVELS));
          particleX[index] = x;
          particleY[index] = y;
          particleSize[index] = particle.size;
        }
        const group = particle.layer * OPACITY_LEVELS + level;
        nextInGroup[index] = groupHeads[group];
        groupHeads[group] = index;
      }

      for (let group = 0; group < groupHeads.length; group += 1) {
        let index = groupHeads[group];
        if (index === -1) continue;
        const layerIndex = Math.floor(group / OPACITY_LEVELS);
        const level = group % OPACITY_LEVELS;
        context.fillStyle = `rgba(${COLORS[WAVES[layerIndex].color]}, ${(level + 1) / OPACITY_LEVELS})`;
        context.beginPath();
        while (index !== -1) {
          context.moveTo(particleX[index] + particleSize[index], particleY[index]);
          context.arc(particleX[index], particleY[index], particleSize[index], 0, Math.PI * 2);
          index = nextInGroup[index];
        }
        context.fill();
      }
    };

    const drawVignette = () => {
      const vignette = context.createRadialGradient(
        width * 0.5, height * 0.5, Math.min(width, height) * 0.18,
        width * 0.5, height * 0.5, Math.max(width, height) * 0.86,
      );
      vignette.addColorStop(0, "rgba(11, 15, 22, 0.12)");
      vignette.addColorStop(1, "rgba(11, 15, 22, 0)");
      context.fillStyle = vignette;
      context.fillRect(0, 0, width, height);
    };

    const render = (timestamp: number, force = false) => {
      if (!force && timestamp - lastFrame < FRAME_INTERVAL) return;
      const delta = previousTime ? Math.min((timestamp - previousTime) / 1000, 0.05) : 0;
      previousTime = timestamp;
      lastFrame = timestamp;
      if (!reducedMotion.matches) elapsed += delta;
      const time = elapsed;
      const easing = 1 - Math.exp(-delta * 2.4);
      pointer.x += (pointer.targetX - pointer.x) * easing;
      pointer.y += (pointer.targetY - pointer.y) * easing;
      pointer.strength += (pointer.targetStrength - pointer.strength) * easing;

      drawFoundation(time);
      drawParticles(time);
      drawVignette();
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      mobile = width < 768;
      ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.15 : 1.35);
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const baseLimit = mobile ? 1_600 : 7_200;
      const limit = Math.max(480, (navigator.hardwareConcurrency || 4) < 4 ? Math.floor(baseLimit * 0.65) : baseLimit);
      particles = createParticles(width, height, mobile, limit);
      particleX = new Float32Array(particles.length);
      particleY = new Float32Array(particles.length);
      particleSize = new Float32Array(particles.length);
      nextInGroup = new Int32Array(particles.length);
      render(performance.now(), true);
    };

    const animate = (timestamp: number) => {
      if (document.visibilityState !== "visible" || reducedMotion.matches) {
        frame = 0;
        return;
      }
      render(timestamp);
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (frame || document.visibilityState !== "visible" || reducedMotion.matches) return;
      frame = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const updatePointer = (x: number, y: number, strength: number) => {
      pointer.targetX = x;
      pointer.targetY = y;
      pointer.targetStrength = strength;
      if (reducedMotion.matches) render(performance.now(), true);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (mobile || event.pointerType !== "mouse") return;
      updatePointer(event.clientX, event.clientY, 1);
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerType === "mouse") updatePointer(pointer.targetX, pointer.targetY, 0);
    };

    const onPointerLeave = () => updatePointer(pointer.targetX, pointer.targetY, 0);
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") start();
      else stop();
    };
    const onMotionChange = () => {
      stop();
      render(performance.now(), true);
      start();
    };

    resize();
    start();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerEnd, { passive: true });
    window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="ascii-background" aria-hidden="true" />;
}
