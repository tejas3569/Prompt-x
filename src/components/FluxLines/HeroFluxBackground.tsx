"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { subscribeResize } from "@/lib/motion/runtime";

const FluxLines = dynamic(() => import("./FluxLines"), {
  ssr: false,
});

/**
 * Hero animated WebGL2 background powered by crisp high-resolution FluxLines.
 * Uses Skillwick's signature dimmed orange palette over deep obsidian so the
 * fluid lines stay subtle, rich, and easy on the eyes while keeping hero text crisp.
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
        window.requestIdleCallback(() => setReadyToMount(true), { timeout: 850 });
      } else {
        setReadyToMount(true);
      }
    }, 460);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:[contain:strict] lg:[transform:translateZ(0)] lg:[backface-visibility:hidden]"
    >
      {/* Warm parchment sunlit CSS glow fallback when WebGL2 is unavailable or before mount */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,rgba(194,65,12,0.085),rgba(146,81,7,0.045)_42%,rgba(242,228,212,0)_76%)]" />

      {readyToMount && (
        <FluxLines
          colors={["#c2410c", "#9a3412", "#8a5a18"]}
          speed={0.32}
          scale={1.75}
          turbulence={0.92}
          fluidity={0.12}
          rimWidth={0.19}
          sharpness={2.45}
          shimmer={1.0}
          glow={1.15}
          lineWidth={0.95}
          flowDirection="down"
          opacity={0.22}
          lightMode
          paused={false}
          mouseInteraction
          mouseStrength={0.85}
          mouseRadius={0.36}
          clickSwirl
          intro
          transparent
          maxFps={isDesktop ? 24 : 30}
          dpr={isDesktop ? 0.3 : 0.72}
        />
      )}

      {/* Editorial warm parchment center readability wash + soft bottom fade into canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_68%_56%_at_50%_38%,rgba(242,228,212,0.58)_0%,rgba(242,228,212,0.18)_58%,rgba(242,228,212,0.78)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F2E4D4] to-transparent" />
    </div>
  );
}
