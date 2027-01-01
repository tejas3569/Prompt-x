"use client";

import React, { useEffect, useRef } from "react";
import { isPageVisible, subscribeScroll, subscribeVisibility } from "@/lib/motion/runtime";

interface RibbonSpec {
  baseYFrac: number;
  amp1: number;
  amp2: number;
  freq1: number;
  freq2: number;
  speed: number;
  phase: number;
  stroke: string;
  lineWidth: number;
}

const INK_RIBBONS: RibbonSpec[] = [
  { baseYFrac: 0.14, amp1: 28, amp2: 12, freq1: 0.0021, freq2: 0.0052, speed: 0.18, phase: 0.2, stroke: "rgba(122, 88, 58, 0.20)", lineWidth: 1.15 },
  { baseYFrac: 0.2, amp1: 32, amp2: 14, freq1: 0.0019, freq2: 0.0048, speed: 0.15, phase: 1.1, stroke: "rgba(184, 60, 14, 0.17)", lineWidth: 1.25 },
  { baseYFrac: 0.27, amp1: 24, amp2: 11, freq1: 0.0024, freq2: 0.0056, speed: 0.2, phase: 2.3, stroke: "rgba(148, 104, 62, 0.16)", lineWidth: 1.0 },
  { baseYFrac: 0.36, amp1: 36, amp2: 15, freq1: 0.0017, freq2: 0.0043, speed: 0.14, phase: 3.4, stroke: "rgba(122, 88, 58, 0.15)", lineWidth: 1.05 },
  { baseYFrac: 0.45, amp1: 30, amp2: 12, freq1: 0.002, freq2: 0.0049, speed: 0.16, phase: 4.1, stroke: "rgba(160, 96, 36, 0.16)", lineWidth: 1.1 },
  { baseYFrac: 0.56, amp1: 34, amp2: 14, freq1: 0.0018, freq2: 0.0045, speed: 0.15, phase: 0.9, stroke: "rgba(184, 60, 14, 0.16)", lineWidth: 1.2 },
  { baseYFrac: 0.65, amp1: 27, amp2: 12, freq1: 0.0022, freq2: 0.0053, speed: 0.19, phase: 2.0, stroke: "rgba(122, 88, 58, 0.17)", lineWidth: 1.05 },
  { baseYFrac: 0.74, amp1: 32, amp2: 14, freq1: 0.0018, freq2: 0.0042, speed: 0.13, phase: 3.1, stroke: "rgba(148, 104, 62, 0.18)", lineWidth: 1.0 },
  { baseYFrac: 0.82, amp1: 25, amp2: 11, freq1: 0.0023, freq2: 0.0055, speed: 0.17, phase: 4.7, stroke: "rgba(184, 60, 14, 0.15)", lineWidth: 1.15 },
  { baseYFrac: 0.89, amp1: 22, amp2: 10, freq1: 0.0025, freq2: 0.0058, speed: 0.15, phase: 5.5, stroke: "rgba(122, 88, 58, 0.19)", lineWidth: 1.05 },
];

/**
 * Calm hand-drawn topographic ink-contour background animation tailored to warm cotton
 * parchment. Uses pure lightweight Canvas 2D (zero WebGL fan spin, zero neon glare),
 * softly drifts across the hero on open, gently ripples toward pointer motion, and
 * frames the sheet with quiet print-proof registration crop marks.
 */
export function HeroFluxBackground() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let visible = true;
    let scrolling = false;
    let pageVis = isPageVisible();
    let rafId = 0;
    let lastDraw = 0;
    let t = 0;
    let startTime = performance.now();

    const pointer = { x: -1000, y: -1000, tx: -1000, ty: -1000, active: 0 };

    const resize = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(t, 1);
    };

    const drawFrame = (time: number, intro: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle full-width ink fade-in on initial load (no hard vertical clip cut!)
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, intro));

      const stepX = width < 640 ? 22 : 28;
      for (let r = 0; r < INK_RIBBONS.length; r++) {
        const rib = INK_RIBBONS[r];
        const baseY = height * rib.baseYFrac;
        ctx.beginPath();
        ctx.strokeStyle = rib.stroke;
        ctx.lineWidth = rib.lineWidth;

        for (let x = 0; x <= width + stepX; x += stepX) {
          const wave1 = Math.sin(x * rib.freq1 + time * rib.speed + rib.phase) * rib.amp1;
          const wave2 = Math.cos(x * rib.freq2 - time * rib.speed * 0.72 + rib.phase * 1.4) * rib.amp2;

          let push = 0;
          if (pointer.active > 0.01) {
            const dx = x - pointer.x;
            const dy = baseY + wave1 + wave2 - pointer.y;
            const distSq = dx * dx + dy * dy;
            const reach = 210;
            if (distSq < reach * reach) {
              const influence = (1 - distSq / (reach * reach)) ** 2;
              push = (dy >= 0 ? 1 : -1) * influence * 26 * pointer.active;
            }
          }

          const y = baseY + wave1 + wave2 + push;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || !pageVis || scrolling) return;
      if (now - lastDraw < 38) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.05, Math.max(0.008, (now - (lastDraw || now)) / 1000));
      lastDraw = now;
      t += dt;

      const introRaw = Math.min(1, (now - startTime) / 1400);
      const intro = 1 - (1 - introRaw) ** 3;

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      const targetAct = pointer.tx >= 0 ? 1 : 0;
      pointer.active += (targetAct - pointer.active) * 0.06;

      drawFrame(t, intro);
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (prefersReduced) {
        drawFrame(0.6, 1);
        return;
      }
      if (!rafId && visible && pageVis && !scrolling) {
        lastDraw = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        pointer.tx = x;
        pointer.ty = y;
      } else {
        pointer.tx = -1000;
      }
    };
    const onPointerLeave = () => {
      pointer.tx = -1000;
    };

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(host);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    io.observe(host);
    const unsubScroll = subscribeScroll(({ scrolling: activeScroll }) => {
      scrolling = activeScroll;
      if (!activeScroll) wake();
    });
    const unsubVis = subscribeVisibility(() => {
      pageVis = isPageVisible();
      if (pageVis) wake();
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    startTime = performance.now();
    resize();
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      unsubScroll();
      unsubVis();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Overhead sunlit cotton reading light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_54%_at_50%_10%,rgba(255,253,246,0.72)_0%,rgba(243,234,217,0.12)_54%,rgba(224,209,186,0.28)_100%)]" />

      {/* Gently drifting topographic sepia & terracotta ink contour lines */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full block"
      />

      {/* Soft center parchment readability wash so hero typography stays razor-sharp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_42%_at_50%_38%,rgba(243,234,217,0.58)_0%,rgba(243,234,217,0.16)_58%,rgba(243,234,217,0.34)_100%)]" />

      {/* Subtle architectural sheet border + print-proof registration crop marks (desktop) */}
      <div className="hidden sm:block absolute inset-x-6 lg:inset-x-10 inset-y-6 rounded-sm border border-[#CBB69C]/40">
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#9B8268]/60" />
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#9B8268]/60" />
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l border-b border-[#9B8268]/60" />
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[#9B8268]/60" />
      </div>

      {/* Bottom fade into parchment canvas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F3EAD9] to-transparent" />
    </div>
  );
}
