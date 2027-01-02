"use client";

import React from "react";
import { CausticsBackdrop } from "@/components/motion/CausticsBackdrop";

/**
 * Signature Skillwick AI hero backdrop featuring physically-inspired optical
 * caustics rendered natively in WebGL2 (zero external CDN scripts, CSP-safe,
 * Canvas 2D fallback, respects `prefers-reduced-motion`).
 *
 * Harmonized seamlessly with the Archival Cotton Paper palette: sunlit ivory
 * light ribbons, warm champagne wave shadows, and whisper-quiet amber/sienna
 * prism glints emerging straight out of `#F3EAD9` — zero cold tint, zero harsh
 * seams beneath the sticky navbar, and calm contrast behind hero typography.
 */
export function HeroFluxBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <CausticsBackdrop
        tone="light"
        intensity={1.12}
        speed={0.62}
        scale={6.4}
        interactive
        centerCalm
        className="z-0"
      />

      {/* Overhead sunlit cotton reading light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_34%_at_50%_28%,rgba(255,253,246,0.38)_0%,rgba(243,234,217,0.06)_64%,transparent_100%)]" />

      {/* Seamless top edge fade beneath the sticky navbar */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F3EAD9] via-[#F3EAD9]/55 to-transparent" />

      {/* Quiet architectural drafting border + corner crop marks (desktop) */}
      <div className="hidden sm:block absolute inset-x-6 lg:inset-x-10 inset-y-6 rounded-sm border border-[#BFA88E]/38">
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#9B8268]/55" />
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#9B8268]/55" />
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l border-b border-[#9B8268]/55" />
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[#9B8268]/55" />
      </div>

      {/* Seamless dissolve into parchment canvas below */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F3EAD9] via-[#F3EAD9]/60 to-transparent" />
    </div>
  );
}
