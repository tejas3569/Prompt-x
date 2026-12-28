"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { subscribeResize } from "@/lib/motion/runtime";

const FluxLines = dynamic(() => import("./FluxLines"), {
  ssr: false,
});

/**
 * Hero ambient backdrop over deep obsidian (#07090B).
 * - On desktop/laptop (>= 1024px), renders a lightweight, pure GPU-composited
 *   obsidian + drifting orange/amber flux backdrop (zero WebGL2 context, zero
 *   GPU stall / context-loss / white-screen risk even after long desktop sessions).
 * - On mobile/tablet, keeps the hardened low-power WebGL2 FluxLines shader with
 *   automatic fallback to the obsidian radial glow if WebGL2 fails or loses context.
 */
export function HeroFluxBackground() {
  const [isMobile, setIsMobile] = useState(false);
  const [readyToMount, setReadyToMount] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const sync = (w: number) => setIsMobile(w < 1024);
    sync(window.innerWidth);
    return subscribeResize(({ width }) => sync(width));
  }, []);

  useEffect(() => {
    if (!isMobile || webglFailed) return;
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => setReadyToMount(true), { timeout: 850 });
      } else {
        setReadyToMount(true);
      }
    }, 460);
    return () => window.clearTimeout(timer);
  }, [isMobile, webglFailed]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#07090B]"
    >
      {/* Solid dimmed-orange radial aura fallback & base layer (never white) */}
      <div className="hero-aura-glow absolute -inset-x-[10%] -top-[18%] h-[78%] bg-[radial-gradient(ellipse_62%_56%_at_50%_26%,rgba(234,88,12,0.22),rgba(217,119,6,0.08)_44%,rgba(7,9,11,0)_76%)]" />

      {/* Crisp desktop SVG/CSS flowing orange flux ribbons (pure compositor, 0 WebGL) */}
      {(!isMobile || webglFailed) && (
        <div className="hero-flux-ribbons absolute inset-0 opacity-75">
          <svg
            viewBox="0 0 1440 820"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="sw-flux-a" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
                <stop offset="35%" stopColor="#EA580C" stopOpacity="0.48" />
                <stop offset="62%" stopColor="#F59E0B" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="sw-flux-b" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
                <stop offset="40%" stopColor="#F97316" stopOpacity="0.36" />
                <stop offset="70%" stopColor="#EA580C" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-80 180C220 40 420 340 720 210C1020 80 1180 310 1540 160"
              stroke="url(#sw-flux-a)"
              strokeWidth="2.2"
            />
            <path
              d="M-60 290C250 150 470 430 760 290C1050 150 1200 380 1520 250"
              stroke="url(#sw-flux-b)"
              strokeWidth="1.6"
            />
            <path
              d="M-100 410C180 260 440 530 750 370C1060 210 1210 470 1540 330"
              stroke="url(#sw-flux-a)"
              strokeWidth="1.8"
            />
            <path
              d="M-60 520C210 380 490 610 790 470C1090 330 1230 560 1540 430"
              stroke="url(#sw-flux-b)"
              strokeWidth="1.3"
            />
            <path
              d="M-80 630C240 500 520 710 820 560C1120 410 1260 650 1540 540"
              stroke="url(#sw-flux-a)"
              strokeWidth="1.1"
              opacity="0.7"
            />
          </svg>
        </div>
      )}

      {isMobile && readyToMount && !webglFailed && (
        <FluxLines
          colors={["#f97316", "#ea580c", "#d97706"]}
          speed={0.34}
          scale={1.7}
          turbulence={0.95}
          fluidity={0.12}
          rimWidth={0.2}
          sharpness={2.35}
          shimmer={1.05}
          glow={1.45}
          lineWidth={1.1}
          flowDirection="down"
          opacity={0.62}
          paused={false}
          mouseInteraction
          mouseStrength={0.95}
          mouseRadius={0.36}
          clickSwirl
          intro
          transparent
          maxFps={24}
          dpr={0.62}
          onContextLost={() => setWebglFailed(true)}
        />
      )}

      {/* Editorial obsidian edge & center contrast scrim keeping orange strands dimmed */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_58%_at_50%_38%,rgba(7,9,11,0.34)_0%,rgba(7,9,11,0.14)_58%,rgba(7,9,11,0.9)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090B] to-transparent" />
    </div>
  );
}
