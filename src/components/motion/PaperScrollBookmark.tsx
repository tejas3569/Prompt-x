"use client";

import React, { useEffect, useRef } from "react";
import { subscribeScroll } from "@/lib/motion/runtime";

/**
 * Quiet silk reading-progress ribbon beneath the top masthead — compositor-only
 * `scaleX` tracking the page like a thin cloth bookmark inside a printed book.
 */
export function PaperScrollBookmark() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sync = (scrollY: number) => {
      const el = barRef.current;
      if (!el) return;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, scrollY / max));
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    sync(window.scrollY);
    return subscribeScroll(({ scrollY }) => sync(scrollY));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] overflow-hidden"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#B83C0E]/85 will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
