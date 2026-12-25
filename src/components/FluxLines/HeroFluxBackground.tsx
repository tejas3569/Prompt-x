"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { subscribeResize, subscribeScroll } from "@/lib/motion/runtime";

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
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const sync = (w: number) => setIsDesktop(w >= 768);
    sync(window.innerWidth);
    return subscribeResize(({ width }) => sync(width));
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    return subscribeScroll(({ scrolling: active }) => {
      setScrolling((prev) => (prev === active ? prev : active));
    });
  }, [isDesktop]);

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
      {/* Dimmed orange CSS glow fallback when WebGL2 is unavailable or before mount */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,rgba(234,88,12,0.12),rgba(217,119,6,0.05)_42%,rgba(7,9,11,0)_76%)]" />

      {readyToMount && (
        <FluxLines
          colors={["#f97316", "#ea580c", "#d97706"]}
          speed={0.36}
          scale={1.7}
          turbulence={0.95}
          fluidity={0.12}
          rimWidth={0.2}
          sharpness={2.35}
          shimmer={1.05}
          glow={1.45}
          lineWidth={1.1}
          flowDirection="down"
          opacity={0.65}
          paused={isDesktop && scrolling}
          mouseInteraction
          mouseStrength={0.95}
          mouseRadius={0.36}
          clickSwirl
          intro
          transparent
          maxFps={isDesktop ? 22 : 36}
          dpr={isDesktop ? 0.34 : 0.78}
        />
      )}

      {/* Editorial obsidian edge & center contrast scrim keeping orange strands dimmed */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_58%_at_50%_38%,rgba(7,9,11,0.38)_0%,rgba(7,9,11,0.16)_58%,rgba(7,9,11,0.88)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090B] to-transparent" />
    </div>
  );
}
