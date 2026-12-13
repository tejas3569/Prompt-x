"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

const DynamicMetalFx = dynamic(
  () => import("metal-fx").then((m) => m.MetalFx),
  { ssr: false }
);

/**
 * Liquid Metal wrapper (`metal-fx`) scoped strictly to the single Hero primary CTA
 * on both mobile and desktop viewports. Keeps link SSR-visible immediately with zero CLS.
 */
export function LiquidMetalCta({
  children,
  className,
}: {
  children: React.ReactElement;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (reduced || !mounted) {
    return <span className={className}>{children}</span>;
  }

  return (
    <DynamicMetalFx
      preset="chromatic"
      variant="button"
      theme="dark"
      strength={0.95}
      glowGain={1}
      className={className}
    >
      {children}
    </DynamicMetalFx>
  );
}
