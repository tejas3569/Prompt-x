"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { subscribeResize } from "@/lib/motion/runtime";

const FluxLines = dynamic(() => import("./FluxLines"), {
  ssr: false,
});

/**
 * Hero animated WebGL2 background powered by crisp high-resolution FluxLines.
 * Shows an obsidian/amber CSS glow instantaneously on frame 0 and fades in the
 * sharp WebGL2 fluid strands right after initial paint so typography never stalls.
 */
export function HeroFluxBackground() {
  const [isDesktop, setIsDesktop] = useState(true);
  const [readyToMount, setReadyToMount] = useState(false);

  useEffect(() => {
    const sync = (w: number) => setIsDesktop(w >= 768);
    sync(window.innerWidth);
    return subscribeResize(({ width }) => sync(width));
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => setReadyToMount(true), { timeout: 600 });
      } else {
        setReadyToMount(true);
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Static CSS fallback gradient when WebGL2 is unavailable or before mount */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,rgba(234,88,12,0.22),rgba(217,119,6,0.1)_42%,rgba(7,9,11,0)_76%)]" />

      {readyToMount && (
        <FluxLines
          colors={["#ffd29a", "#f97316", "#d97706"]}
          speed={0.38}
          scale={1.7}
          turbulence={0.95}
          fluidity={0.12}
          rimWidth={0.22}
          sharpness={2.4}
          shimmer={1.1}
          glow={1.85}
          lineWidth={1.15}
          flowDirection="down"
          opacity={0.86}
          mouseInteraction
          mouseStrength={0.95}
          mouseRadius={0.36}
          clickSwirl
          intro
          transparent
          maxFps={isDesktop ? 40 : 45}
          dpr={isDesktop ? 0.75 : 0.9}
        />
      )}

      {/* Editorial obsidian edge & center contrast scrim keeping hero typography crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_58%_at_50%_38%,rgba(7,9,11,0.44)_0%,rgba(7,9,11,0.18)_58%,rgba(7,9,11,0.92)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090B] to-transparent" />
    </div>
  );
}
