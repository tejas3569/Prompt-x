"use client";

import React, { useEffect, useRef, useState } from "react";
import { notifyTypingComplete } from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

interface TypewriterSplitTextProps {
  prefix: string;
  highlight: string;
  breakBeforeHighlight?: boolean;
  inline?: boolean;
  highlightClassName?: string;
  showUnderline?: boolean;
  underlineColorClass?: string;
  charDelayMs?: number;
  startDelayMs?: number;
  triggerOnView?: boolean;
  typingKey?: string;
  className?: string;
}

/**
 * Letterpress ink-wipe heading reveal — shows full balanced editorial typography with a
 * smooth left-to-right print impression and hand-ruled underline draw. Zero robotic
 * half-typed words ("See Skillwic", "Everything he") while keeping crisp motion craft.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  inline = false,
  highlightClassName = "text-[#A6340B]",
  showUnderline = false,
  underlineColorClass = "bg-[#B83C0E]",
  startDelayMs = 40,
  triggerOnView = false,
  typingKey,
  className,
}: TypewriterSplitTextProps) {
  const cleanPrefix = breakBeforeHighlight ? prefix.trimEnd() : prefix;
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [playing, setPlaying] = useState(!triggerOnView);

  useEffect(() => {
    if (!triggerOnView || playing) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setPlaying(true), 20);
      return () => window.clearTimeout(t);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setPlaying(true);
        }
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [playing, triggerOnView]);

  useEffect(() => {
    if (!playing || !typingKey) return;
    const t = window.setTimeout(() => notifyTypingComplete(typingKey), 420);
    return () => window.clearTimeout(t);
  }, [playing, typingKey]);

  const wrapperLayoutClass = inline
    ? "inline-block"
    : "block w-full";

  return (
    <span ref={containerRef} className={cn("relative", wrapperLayoutClass, className)}>
      {breakBeforeHighlight ? (
        <span
          className={cn("block", playing ? "paper-ink-play" : "paper-ink-wait")}
          style={{ animationDelay: `${Math.min(startDelayMs, 80)}ms` }}
        >
          {cleanPrefix}{" "}
        </span>
      ) : (
        <span
          className={cn(playing ? "paper-ink-play" : "paper-ink-wait")}
          style={{ animationDelay: `${Math.min(startDelayMs, 80)}ms` }}
        >
          {cleanPrefix}
        </span>
      )}

      <span
        className={cn(
          highlightClassName,
          showUnderline && "relative inline-block pb-1"
        )}
      >
        <span
          className={cn("inline-block", playing ? "paper-ink-play" : "paper-ink-wait")}
          style={{ animationDelay: `${Math.min(startDelayMs, 80) + 120}ms` }}
        >
          {highlight}
        </span>
        {showUnderline && (
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 block h-[2px] w-full rounded-full origin-left",
              underlineColorClass,
              playing ? "sw-underline-play" : "sw-underline-wait"
            )}
            style={{ animationDelay: `${Math.min(startDelayMs, 80) + 220}ms` }}
          />
        )}
      </span>
    </span>
  );
}

interface TypewriterCycleProps {
  phrases: string[];
  typeDelayMs?: number;
  eraseDelayMs?: number;
  holdMs?: number;
  className?: string;
}

/**
 * Quiet editorial index ticker (renders the lead phrase statically on first paint so
 * headings/mastheads read cleanly immediately without blinking AI cursor clichés).
 */
export function TypewriterCycle({
  phrases,
  holdMs = 3400,
  className,
}: TypewriterCycleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (phrases.length <= 1) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((prev) => (prev + 1) % phrases.length);
    }, holdMs);
    return () => window.clearInterval(id);
  }, [holdMs, phrases.length]);

  return (
    <span className={cn("inline-flex items-center whitespace-nowrap", className)}>
      <span key={index} className="paper-ink-play">
        {phrases[index] ?? ""}
      </span>
    </span>
  );
}
