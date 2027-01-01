"use client";

import React from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Calm physical paper lift — replaces 3D holographic card skew with a natural vertical
 * lift like picking up a heavyweight cotton index card off a wooden studio desk.
 */
export function TiltSurface({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
}) {
  return (
    <div
      className={cn(
        "transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] active:-translate-y-[1px]",
        className
      )}
    >
      {children}
    </div>
  );
}
