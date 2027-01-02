"use client";

import React from "react";
import { CausticsBackdrop } from "@/components/motion/CausticsBackdrop";

/**
 * Signature Skillwick AI hero backdrop featuring physically-inspired optical
 * caustics rendered natively in WebGL2 (zero external CDN scripts, CSP-safe,
 * Canvas 2D fallback, respects `prefers-reduced-motion`).
 *
 * Harmonized with the Archival Cotton Paper palette: sunlit ivory focal
 * filaments, refined mineral sea-glass refraction, and aged-brass dispersion
 * glints over warm parchment `#F3EAD9` — keeping center typography calm and
 * high-contrast while framing the hero with gentle interactive water ripples.
 */
export function HeroFluxBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <CausticsBackdrop
        tone="light"
        intensity={1.06}
        speed={0.72}
        scale={7.0}
        interactive
        centerCalm
        className="z-0"
      />

      {/* Gentle sunlit reading halo strictly behind the headline for effortless legibility */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_34%_at_50%_30%,rgba(252,248,239,0.52)_0%,rgba(243,234,217,0.06)_68%,transparent_100%)]" />

      {/* Soft top edge fade so caustics melt gracefully beneath the sticky navbar */}
      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F3EAD9]/70 to-transparent" />

      {/* Quiet architectural drafting border + corner crop marks (desktop) */}
      <div className="hidden sm:block absolute inset-x-6 lg:inset-x-10 inset-y-6 rounded-sm border border-[#BFA88E]/40">
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#9B8268]/60" />
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#9B8268]/60" />
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l border-b border-[#9B8268]/60" />
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[#9B8268]/60" />
      </div>

      {/* Seamless dissolve into parchment canvas below */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F3EAD9] via-[#F3EAD9]/65 to-transparent" />
    </div>
  );
}
