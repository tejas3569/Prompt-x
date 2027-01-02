"use client";

import React, { useEffect, useRef } from "react";
import { isPageVisible, subscribeVisibility } from "@/lib/motion/runtime";

interface RibbonBundle {
  anchorYFrac: number;
  slope: number;
  amp: number;
  secondaryAmp: number;
  freq: number;
  speed: number;
  phase: number;
  spread: number;
  lines: number;
  strokeRGB: string;
  baseAlpha: number;
  fillAlpha: number;
}

interface FloatingMote {
  xFrac: number;
  yFrac: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  rgb: string;
  alpha: number;
}

// Engraved guilloché contour bundles — rich warm sepia, vermilion, and aged brass.
const RIBBON_BUNDLES: RibbonBundle[] = [
  {
    anchorYFrac: 0.24,
    slope: -0.08,
    amp: 46,
    secondaryAmp: 18,
    freq: 0.0017,
    speed: 0.22,
    phase: 0.4,
    spread: 6.8,
    lines: 7,
    strokeRGB: "184, 60, 14",
    baseAlpha: 0.2,
    fillAlpha: 0.038,
  },
  {
    anchorYFrac: 0.56,
    slope: 0.055,
    amp: 56,
    secondaryAmp: 22,
    freq: 0.00145,
    speed: 0.17,
    phase: 2.15,
    spread: 7.4,
    lines: 8,
    strokeRGB: "110, 76, 46",
    baseAlpha: 0.21,
    fillAlpha: 0.034,
  },
  {
    anchorYFrac: 0.78,
    slope: -0.045,
    amp: 40,
    secondaryAmp: 16,
    freq: 0.00195,
    speed: 0.2,
    phase: 4.35,
    spread: 6.2,
    lines: 6,
    strokeRGB: "162, 106, 36",
    baseAlpha: 0.22,
    fillAlpha: 0.032,
  },
];

// Deterministic warm sunlit dust/ink motes drifting calmly upward
const MOTES: FloatingMote[] = Array.from({ length: 24 }, (_, i) => {
  const seed = (n: number) => {
    const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const palette = ["184, 60, 14", "162, 106, 36", "122, 88, 58"];
  return {
    xFrac: seed(1),
    yFrac: seed(2),
    r: 1.0 + seed(3) * 1.9,
    vy: 0.008 + seed(4) * 0.014,
    vx: (seed(5) - 0.5) * 0.008,
    phase: seed(6) * Math.PI * 2,
    rgb: palette[i % palette.length],
    alpha: 0.16 + seed(7) * 0.24,
  };
});

/**
 * Architectural editorial hero background tailored to Skillwick's warm cotton-paper
 * stationery palette. Layers pure Canvas 2D engraved guilloché contour ribbons with
 * translucent vellum shading, slow counter-rotating drafting compass arcs, sunlit
 * drifting motes, and subtle pointer parting — zero WebGL, zero glare, calm and alive.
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
    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let visible = true;
    let pageVis = isPageVisible();
    let rafId = 0;
    let lastDraw = 0;
    let t = 0;
    let startTime = performance.now();

    const pointer = { x: -1000, y: -1000, tx: -1000, ty: -1000, active: 0 };

    const sampleY = (rib: RibbonBundle, lineIdx: number, x: number, time: number) => {
      const centerOffset = lineIdx - (rib.lines - 1) / 2;
      const fracX = x / Math.max(1, width);
      const baseY =
        height * rib.anchorYFrac + (fracX - 0.5) * height * rib.slope * 2.2;

      // Harmonic pinch-and-fan envelope gives authentic banknote/guilloché depth
      const pinch =
        1 + 0.42 * Math.sin(fracX * Math.PI * 2.3 - time * rib.speed * 0.65 + rib.phase);
      const strandShift = centerOffset * rib.spread * pinch;

      const phaseLag = centerOffset * 0.14;
      const wave1 =
        Math.sin(x * rib.freq + time * rib.speed + rib.phase + phaseLag) * rib.amp;
      const wave2 =
        Math.cos(
          x * rib.freq * 2.35 - time * rib.speed * 0.72 + rib.phase * 1.45 - phaseLag
        ) * rib.secondaryAmp;

      let push = 0;
      if (pointer.active > 0.01) {
        const dx = x - pointer.x;
        const dy = baseY + strandShift + wave1 + wave2 - pointer.y;
        const distSq = dx * dx + dy * dy;
        const reach = 240;
        if (distSq < reach * reach) {
          const influence = (1 - distSq / (reach * reach)) ** 2;
          push = (dy >= 0 ? 1 : -1) * influence * 34 * pointer.active;
        }
      }

      return baseY + strandShift + wave1 + wave2 + push;
    };

    const drawCompassArcs = (time: number, intro: number) => {
      const parallaxX =
        pointer.active > 0.01 ? ((pointer.x / Math.max(1, width)) - 0.5) * 14 * pointer.active : 0;
      const parallaxY =
        pointer.active > 0.01 ? ((pointer.y / Math.max(1, height)) - 0.5) * 10 * pointer.active : 0;

      const radiusBase = Math.min(width, height) * (width < 640 ? 0.52 : 0.46);
      const drawCluster = (cx: number, cy: number, dir: number, rgb: string) => {
        ctx.save();
        ctx.translate(cx + parallaxX * dir * 0.7, cy + parallaxY * dir * 0.6);

        // Outer solid hairline ring
        ctx.beginPath();
        ctx.arc(0, 0, radiusBase, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${(0.11 * intro).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Counter-rotating dashed drafting arc
        ctx.save();
        ctx.rotate(time * 0.045 * dir);
        ctx.setLineDash([4, 10]);
        ctx.beginPath();
        ctx.arc(0, 0, radiusBase * 0.86, 0, Math.PI * 1.45);
        ctx.strokeStyle = `rgba(184, 60, 14, ${(0.16 * intro).toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
        ctx.restore();

        // Inner sweeping vernier ticks
        ctx.save();
        ctx.rotate(-time * 0.03 * dir);
        ctx.strokeStyle = `rgba(${rgb}, ${(0.16 * intro).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        const innerR = radiusBase * 0.74;
        for (let i = 0; i < 24; i++) {
          const ang = (i / 24) * Math.PI * 2;
          const tickLen = i % 3 === 0 ? 10 : 4.5;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * innerR, Math.sin(ang) * innerR);
          ctx.lineTo(Math.cos(ang) * (innerR + tickLen), Math.sin(ang) * (innerR + tickLen));
          ctx.stroke();
        }
        ctx.restore();

        // Fine compass crosshair at center
        ctx.strokeStyle = `rgba(184, 60, 14, ${(0.18 * intro).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(10, 0);
        ctx.moveTo(0, -10);
        ctx.lineTo(0, 10);
        ctx.stroke();

        ctx.restore();
      };

      // Left upper-corner & right lower-corner drafting clusters (keep center & mobile text calm!)
      if (width < 640) {
        drawCluster(-width * 0.04, height * 0.12, 1, "118, 84, 54");
        drawCluster(width * 1.04, height * 0.82, -1, "148, 104, 54");
      } else {
        drawCluster(width * 0.07, height * 0.22, 1, "118, 84, 54");
        drawCluster(width * 0.93, height * 0.68, -1, "148, 104, 54");
      }
    };

    const drawRibbons = (time: number, intro: number) => {
      const stepX = width < 640 ? 20 : 24;

      for (let b = 0; b < RIBBON_BUNDLES.length; b++) {
        const rib = RIBBON_BUNDLES[b];

        // Translucent vellum ribbon fill between outermost strands
        ctx.beginPath();
        for (let x = 0; x <= width + stepX; x += stepX) {
          const y = sampleY(rib, 0, x, time);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = Math.ceil((width + stepX) / stepX) * stepX; x >= 0; x -= stepX) {
          const y = sampleY(rib, rib.lines - 1, x, time);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = `rgba(${rib.strokeRGB}, ${(rib.fillAlpha * intro).toFixed(4)})`;
        ctx.fill();

        // Individual engraved contour strands (stronger along outer spine & middle)
        for (let l = 0; l < rib.lines; l++) {
          const distFromCenter = Math.abs(l - (rib.lines - 1) / 2) / ((rib.lines - 1) / 2);
          const alphaScale = l === 0 || l === rib.lines - 1 ? 1.15 : 0.62 + (1 - distFromCenter) * 0.48;
          ctx.beginPath();
          for (let x = 0; x <= width + stepX; x += stepX) {
            const y = sampleY(rib, l, x, time);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(${rib.strokeRGB}, ${(rib.baseAlpha * alphaScale * intro).toFixed(3)})`;
          ctx.lineWidth = l === 0 || l === rib.lines - 1 ? 1.25 : 0.85;
          ctx.stroke();
        }
      }
    };

    const drawMotes = (time: number, intro: number) => {
      const count = width < 640 ? 14 : MOTES.length;
      for (let i = 0; i < count; i++) {
        const m = MOTES[i];
        const yRaw = (m.yFrac - time * m.vy) % 1;
        const yFrac = yRaw < 0 ? yRaw + 1 : yRaw;
        const xDrift = Math.sin(time * 0.42 + m.phase) * 0.018 + time * m.vx * 0.15;
        const xRaw = (m.xFrac + xDrift) % 1;
        const x = (xRaw < 0 ? xRaw + 1 : xRaw) * width;
        const y = yFrac * height;

        // Soft edge fade near top and bottom
        const edgeFade = Math.min(1, yFrac * 5, (1 - yFrac) * 5);
        const twinkle = 0.65 + 0.35 * Math.sin(time * 1.1 + m.phase * 1.7);
        const a = m.alpha * edgeFade * twinkle * intro;
        if (a <= 0.01) continue;

        ctx.beginPath();
        ctx.arc(x, y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.rgb}, ${a.toFixed(3)})`;
        ctx.fill();
      }
    };

    const drawFrame = (time: number, intro: number) => {
      ctx.clearRect(0, 0, width, height);
      drawCompassArcs(time, intro);
      drawRibbons(time, intro);
      drawMotes(time, intro);
    };

    const resize = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(t, 1);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || !pageVis) return;
      if (now - lastDraw < 33) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.05, Math.max(0.008, (now - (lastDraw || now)) / 1000));
      lastDraw = now;
      t += dt;

      const introRaw = Math.min(1, (now - startTime) / 1150);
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
        drawFrame(1.4, 1);
        return;
      }
      if (!rafId && visible && pageVis) {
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
    const unsubVis = subscribeVisibility(() => {
      pageVis = isPageVisible();
      if (pageVis) wake();
    });

    if (isFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }
    startTime = performance.now();
    resize();
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      unsubVis();
      if (isFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Overhead sunlit cotton reading light + subtle warm corner vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_56%_at_50%_6%,rgba(255,253,246,0.78)_0%,rgba(243,234,217,0.14)_54%,rgba(220,203,178,0.34)_100%)]" />

      {/* Engraved guilloché contour ribbons, drafting compass arcs, and sunlit motes */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full block"
      />

      {/* Gentle central reading pocket so hero headline remains razor-sharp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_44%_34%_at_50%_33%,rgba(243,234,217,0.52)_0%,rgba(243,234,217,0.12)_65%,rgba(243,234,217,0)_100%)]" />

      {/* Subtle architectural sheet border + print-proof registration crop marks (desktop) */}
      <div className="hidden sm:block absolute inset-x-6 lg:inset-x-10 inset-y-6 rounded-sm border border-[#CBB69C]/45">
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#9B8268]/65" />
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#9B8268]/65" />
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l border-b border-[#9B8268]/65" />
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[#9B8268]/65" />
        {/* Quiet top/bottom brass center ticks */}
        <span className="absolute left-1/2 -top-1.5 h-3 w-px -translate-x-1/2 bg-[#B83C0E]/35" />
        <span className="absolute left-1/2 -bottom-1.5 h-3 w-px -translate-x-1/2 bg-[#B83C0E]/35" />
      </div>

      {/* Bottom fade into parchment canvas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F3EAD9] to-transparent" />
    </div>
  );
}
