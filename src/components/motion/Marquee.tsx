"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/** Slow, pausable CSS-transform infinite horizontal marquee with reduced-motion grid fallback. */
export function Marquee({
  children,
  durationSec = 34,
  className,
  showControls = true,
}: {
  children: React.ReactNode;
  durationSec?: number;
  className?: string;
  showControls?: boolean;
}) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  if (reduced) {
    return (
      <div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
        {children}
      </div>
    );
  }

  return (
    <div className={cn("relative group", className)}>
      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div
          className="flex w-max items-stretch gap-3 will-change-transform motion-marquee-track"
          style={{
            animationDuration: `${durationSec}s`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          <div className="flex shrink-0 items-stretch gap-3">{children}</div>
          <div className="flex shrink-0 items-stretch gap-3" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>

      {showControls && (
        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? "Resume platform marquee" : "Pause platform marquee"}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface/80 px-2.5 py-1 text-[11px] font-mono text-ink-muted hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="h-3 w-3" />
                Resume
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" />
                Pause
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
