"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

const DynamicMetalFx = dynamic(
  () => import("metal-fx").then((m) => m.MetalFx),
  { ssr: false }
);

/**
 * Liquid Metal wrapper (`metal-fx`) scoped strictly to the single Hero primary CTA.
 * Keeps the child link server-rendered immediately (zero CLS/SEO impact), hydrates MetalFx on client,
 * and tones down / disables cleanly on narrow viewports (<640px) or `prefers-reduced-motion`.
 */
export function LiquidMetalCta({
  children,
  className,
}: {
  children: React.ReactElement;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [enableMetal, setEnableMetal] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setEnableMetal(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (reduced || !enableMetal) {
    return <span className={className}>{children}</span>;
  }

  return (
    <DynamicMetalFx
      preset="gold"
      variant="button"
      theme="dark"
      strength={0.78}
      glowGain={0.72}
      className={className}
    >
      {children}
    </DynamicMetalFx>
  );
}
