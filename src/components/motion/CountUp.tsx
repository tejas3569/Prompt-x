"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/** Viewport-triggered numeric count-up that waits for any opening intro curtain before counting. */
export function CountUp({
  to,
  from = 0,
  suffix = "+",
  durationMs = 1400,
  className,
}: {
  to: number;
  from?: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [value, setValue] = useState<number>(to);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || reduced || hasAnimatedRef.current) {
      return;
    }

    let rafId = 0;
    let observer: MutationObserver | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

    const runCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const next = Math.round(from + (to - from) * eased);
        setValue(next);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const isIntroBlocking = () =>
      document.documentElement.getAttribute("data-intro-pending") === "1";

    if (!isIntroBlocking()) {
      runCount();
    } else {
      observer = new MutationObserver(() => {
        if (!isIntroBlocking()) {
          observer?.disconnect();
          if (fallbackTimer) clearTimeout(fallbackTimer);
          runCount();
        }
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-intro-pending"],
      });
      fallbackTimer = setTimeout(() => {
        observer?.disconnect();
        runCount();
      }, 2800);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [durationMs, from, inView, reduced, to]);

  return (
    <span ref={ref} className={cn("relative inline-grid tabular-nums", className)}>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {to}
        {suffix}
      </span>
      <span className="col-start-1 row-start-1">
        {reduced ? to : value}
        {suffix}
      </span>
    </span>
  );
}
