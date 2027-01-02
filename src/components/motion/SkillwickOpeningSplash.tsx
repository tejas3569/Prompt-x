"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface ConstellationNode {
  angle: number;
  ringX: number;
  ringY: number;
  size: number;
  haloSize: number;
  color: [number, number, number];
  phase: number;
  orbitSpeed: number;
  driftAmp: number;
  driftFreq: number;
  revealDelay: number;
  pulseSpeed: number;
}

// Mineral pigment & archival ink palette tuned for warm cotton parchment (#F3EAD9)
const PIGMENT_PALETTE: Array<[number, number, number]> = [
  [196, 67, 20], // Vermilion seal
  [196, 140, 38], // Aged brass
  [46, 134, 130], // Mineral teal
  [184, 86, 114], // Dusty rose-terracotta
  [92, 110, 168], // Slate indigo
];

const HOLD_EXIT_MS = 1850;
const EXIT_DURATION_MS = 680;
const REDUCED_HOLD_MS = 420;
const REDUCED_EXIT_MS = 380;

// Module-level guard: plays once on every fresh document open or reload,
// never interrupts client-side App Router navigation between pages.
let splashShownForDocument = false;

function seeded(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function buildNodes(isMobile: boolean): ConstellationNode[] {
  const count = isMobile ? 22 : 34;
  const nodes: ConstellationNode[] = [];

  for (let i = 0; i < count; i++) {
    const u = i / count;
    const baseAngle = u * Math.PI * 2 + (seeded(i + 1) - 0.5) * 0.24;
    // Two airy orbital bands surrounding the wordmark without crossing through letters
    const outerBand = isMobile
      ? i % 3 === 0
        ? 1.12 + seeded(i + 41) * 0.22
        : 0.92 + seeded(i + 17) * 0.16
      : i % 3 === 0
        ? 1.18 + seeded(i + 41) * 0.24
        : 0.9 + seeded(i + 17) * 0.22;
    const ringX = outerBand * (isMobile ? 0.94 + seeded(i + 61) * 0.12 : 0.96 + seeded(i + 61) * 0.18);
    const ringY = outerBand * (isMobile ? 0.98 + seeded(i + 83) * 0.22 : 0.88 + seeded(i + 83) * 0.3);

    nodes.push({
      angle: baseAngle,
      ringX,
      ringY,
      size: (isMobile ? 2.8 : 3.4) + seeded(i + 101) * (isMobile ? 2.6 : 3.8),
      haloSize: (isMobile ? 18 : 24) + seeded(i + 131) * (isMobile ? 16 : 24),
      color: PIGMENT_PALETTE[i % PIGMENT_PALETTE.length],
      phase: seeded(i + 157) * Math.PI * 2,
      orbitSpeed: (seeded(i + 191) > 0.5 ? 1 : -1) * (0.04 + seeded(i + 211) * 0.055),
      driftAmp: 6 + seeded(i + 241) * 11,
      driftFreq: 0.55 + seeded(i + 271) * 0.75,
      revealDelay: 0.08 + seeded(i + 307) * 0.42,
      pulseSpeed: 1.2 + seeded(i + 337) * 1.4,
    });
  }

  return nodes;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type SplashPhase = "enter" | "exit" | "done";

export function SkillwickOpeningSplash() {
  const [phase, setPhase] = useState<SplashPhase>(() =>
    splashShownForDocument ? "done" : "enter"
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<SplashPhase>(phase);
  const reducedRef = useRef<boolean>(false);
  const exitStartRef = useRef<number>(0);
  const exitTimerRef = useRef<number>(0);
  const doneTimerRef = useRef<number>(0);

  const triggerExit = useCallback(() => {
    if (phaseRef.current !== "enter") return;
    phaseRef.current = "exit";
    exitStartRef.current = performance.now();
    setPhase("exit");
    window.clearTimeout(exitTimerRef.current);
    window.clearTimeout(doneTimerRef.current);
    const ms = reducedRef.current ? REDUCED_EXIT_MS : EXIT_DURATION_MS;
    doneTimerRef.current = window.setTimeout(() => {
      splashShownForDocument = true;
      phaseRef.current = "done";
      setPhase("done");
    }, ms + 60);
  }, []);

  useEffect(() => {
    if (splashShownForDocument) {
      phaseRef.current = "done";
      return;
    }

    const mq =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const isReduced = Boolean(mq?.matches);
    reducedRef.current = isReduced;

    exitTimerRef.current = window.setTimeout(
      triggerExit,
      isReduced ? REDUCED_HOLD_MS : HOLD_EXIT_MS
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        triggerExit();
      }
    };
    window.addEventListener("keydown", onKeyDown, { passive: true });

    // Constellation Canvas 2D loop (skipped on prefers-reduced-motion)
    const canvas = canvasRef.current;
    let rafId = 0;
    let resizeObs: ResizeObserver | null = null;

    if (canvas && !isReduced) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        let width = 1;
        let height = 1;
        let dpr = 1;
        let nodes: ConstellationNode[] = [];
        const startPerf = performance.now();

        const syncSize = () => {
          width = Math.max(1, window.innerWidth);
          height = Math.max(1, window.innerHeight);
          dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          nodes = buildNodes(width < 640);
        };

        syncSize();
        resizeObs = new ResizeObserver(syncSize);
        resizeObs.observe(document.documentElement);

        const draw = (now: number) => {
          rafId = 0;
          if (phaseRef.current === "done") return;

          const elapsed = (now - startPerf) / 1000;
          const isMobile = width < 640;

          let exitP = 0;
          if (phaseRef.current === "exit") {
            exitP = Math.min(
              1,
              (now - exitStartRef.current) / EXIT_DURATION_MS
            );
          }
          const exitEase = easeInOutCubic(exitP);
          const masterAlpha = 1 - exitEase;
          const expandScale = 1 + exitEase * 0.14;

          ctx.clearRect(0, 0, width, height);

          const cx = width * 0.5;
          const cy = height * 0.5;

          // Keep a clean calm elliptical window directly around the SKILLWICK wordmark + subtitle
          const baseRx = isMobile
            ? Math.min(width * 0.36, 146)
            : Math.min(width * 0.27, 320);
          const baseRy = isMobile
            ? Math.min(height * 0.165, 146)
            : Math.min(height * 0.22, 196);

          const maxEdgeDist = isMobile ? 156 : 245;
          const maxEdgeDistSq = maxEdgeDist * maxEdgeDist;
          const padX = isMobile ? 26 : 48;
          const padY = isMobile ? 48 : 56;

          // Update projected coordinates
          const pts: Array<{
            x: number;
            y: number;
            alpha: number;
            node: ConstellationNode;
            pulse: number;
          }> = new Array(nodes.length);

          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            const appearT = Math.min(
              1,
              Math.max(0, (elapsed - n.revealDelay) / 0.72)
            );
            const appearEase = easeOutExpo(appearT);
            const radialBloom = (0.84 + 0.16 * appearEase) * expandScale;

            const theta = n.angle + elapsed * n.orbitSpeed;
            const driftX = Math.cos(elapsed * n.driftFreq + n.phase) * n.driftAmp;
            const driftY = Math.sin(elapsed * n.driftFreq * 0.9 + n.phase * 1.3) * n.driftAmp;

            const rawX = cx + Math.cos(theta) * baseRx * n.ringX * radialBloom + driftX;
            const rawY = cy + Math.sin(theta) * baseRy * n.ringY * radialBloom + driftY;
            const x = Math.min(width - padX, Math.max(padX, rawX));
            const y = Math.min(height - padY, Math.max(padY, rawY));
            const pulse = 0.72 + 0.28 * Math.sin(elapsed * n.pulseSpeed + n.phase);

            pts[i] = { x, y, alpha: appearEase * masterAlpha, node: n, pulse };
          }

          // Delicate constellation hairlines between neighboring nodes
          ctx.lineWidth = isMobile ? 0.9 : 1.0;
          for (let i = 0; i < pts.length; i++) {
            const a = pts[i];
            if (a.alpha <= 0.02) continue;
            for (let j = i + 1; j < pts.length; j++) {
              const b = pts[j];
              if (b.alpha <= 0.02) continue;
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const dSq = dx * dx + dy * dy;
              if (dSq > maxEdgeDistSq) continue;

              const dist = Math.sqrt(dSq);
              const strength = 1 - dist / maxEdgeDist;
              const lineAlpha = Math.pow(strength, 1.35) * 0.34 * Math.min(a.alpha, b.alpha);
              if (lineAlpha < 0.01) continue;

              const [r1, g1, b1] = a.node.color;
              const [r2, g2, b2] = b.node.color;
              const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
              grad.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${lineAlpha.toFixed(3)})`);
              grad.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, ${lineAlpha.toFixed(3)})`);
              ctx.strokeStyle = grad;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }

          // Soft pigment halos + crisp mineral core nodes
          for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            if (p.alpha <= 0.01) continue;
            const [r, g, b] = p.node.color;
            const hr = p.node.haloSize * (0.9 + 0.14 * p.pulse);

            const haloGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, hr);
            haloGrad.addColorStop(
              0,
              `rgba(${r}, ${g}, ${b}, ${(0.24 * p.alpha * p.pulse).toFixed(3)})`
            );
            haloGrad.addColorStop(
              0.45,
              `rgba(${r}, ${g}, ${b}, ${(0.09 * p.alpha * p.pulse).toFixed(3)})`
            );
            haloGrad.addColorStop(1, "rgba(243, 234, 217, 0)");

            ctx.fillStyle = haloGrad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, hr, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.68 * p.alpha).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.node.size * (0.92 + 0.1 * p.pulse), 0, Math.PI * 2);
            ctx.fill();
          }

          rafId = requestAnimationFrame(draw);
        };

        rafId = requestAnimationFrame(draw);
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs?.disconnect();
      window.clearTimeout(exitTimerRef.current);
      window.clearTimeout(doneTimerRef.current);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [triggerExit]);

  if (phase === "done") return null;

  const isExiting = phase === "exit";

  return (
    <div
      role="status"
      aria-label="Opening Skillwick AI"
      onClick={triggerExit}
      className={[
        "sw-splash-root fixed inset-0 z-[70] flex items-center justify-center overflow-hidden select-none",
        isExiting
          ? "sw-splash-veil-exit pointer-events-none"
          : "cursor-pointer",
      ].join(" ")}
    >
      {/* Subtle sunlit cotton-rag ambient light matching Skillwick's paper canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_56%_at_50%_18%,rgba(255,253,246,0.78)_0%,rgba(243,234,217,0.16)_58%,rgba(222,205,181,0.38)_100%)]"
      />

      {/* Organic mineral-pigment constellation ring orbiting the wordmark */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full block motion-reduce:hidden"
      />

      {/* Centered letterpress wordmark: blur-to-sharp entrance, upward glide dissolve exit */}
      <div
        className={[
          "relative z-10 flex flex-col items-center px-6 text-center",
          isExiting ? "sw-splash-mark-exit" : "sw-splash-mark-enter",
        ].join(" ")}
      >
        <span className="font-sans text-[clamp(1.85rem,7.8vw,3.85rem)] font-bold uppercase leading-none tracking-[0.22em] text-[#1F1711] pl-[0.22em] sm:tracking-[0.28em] sm:pl-[0.28em]">
          Skillwick
        </span>

        <span
          aria-hidden="true"
          className="sw-splash-rule-enter mt-4 block h-[1px] w-12 origin-center rounded-full bg-[#B83C0E]/55 sm:mt-5 sm:w-16"
        />

        <span className="sw-splash-sub-enter mt-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#655242] pl-[0.24em] sm:mt-4 sm:text-[11px] sm:tracking-[0.34em] sm:pl-[0.34em]">
          Agent Skills &amp; Prompt Workspace
        </span>
      </div>
    </div>
  );
}
