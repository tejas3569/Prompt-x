"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { PauseBarsIcon, PlayTriIcon } from "@/components/icons/SkillwickIcons";
import { cn } from "@/lib/utils/cn";

/** Slow, pausable CSS-transform infinite horizontal marquee (pauses offscreen for zero offscreen GPU work). */
export function Marquee({
  children,
  durationSec = 26,
  className,
  showControls = true,
}: {
  children: React.ReactNode;
  durationSec?: number;
  className?: string;
  showControls?: boolean;
}) {
  const reduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "160px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (reduced) {
    return (
      <div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
        {children}
      </div>
    );
  }

  return (
    <div ref={hostRef} className={cn("relative group", className)}>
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
            animationPlayState: inView && !paused ? "running" : "paused",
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
                <PlayTriIcon className="h-3 w-3" />
                Resume
              </>
            ) : (
              <>
                <PauseBarsIcon className="h-3 w-3" />
                Pause
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
