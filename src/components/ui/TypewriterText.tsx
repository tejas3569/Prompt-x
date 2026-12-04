"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface TypewriterSplitTextProps {
  prefix: string;
  highlight: string;
  breakBeforeHighlight?: boolean;
  highlightClassName?: string;
  underlineColorClass?: string;
  charDelayMs?: number;
  startDelayMs?: number;
  triggerOnView?: boolean;
  showCaretAfterDone?: boolean;
  className?: string;
}

/**
 * Renders a two-tone typing headline with a block overlay matching parent alignment
 * (centered or left-aligned), progressive character-by-character underline drawing,
 * zero layout height jump, and complete SSR text for SEO & screen readers.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  highlightClassName = "text-[#CC5500]",
  underlineColorClass = "decoration-[#CC5500]",
  charDelayMs = 30,
  startDelayMs = 100,
  triggerOnView = false,
  showCaretAfterDone = true,
  className,
}: TypewriterSplitTextProps) {
  const fullText = `${prefix}${breakBeforeHighlight ? " " : ""}${highlight}`;
  const cleanPrefix = breakBeforeHighlight ? prefix.trimEnd() : prefix;
  const totalLen = cleanPrefix.length + highlight.length;

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [visibleChars, setVisibleChars] = useState(0);
  const [started, setStarted] = useState(!triggerOnView);

  useEffect(() => {
    if (!triggerOnView || started) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const fallback = window.setTimeout(() => setStarted(true), 40);
      return () => window.clearTimeout(fallback);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [started, triggerOnView]);

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let intervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      if (prefersReduced) {
        setVisibleChars(totalLen);
        return;
      }

      intervalId = window.setInterval(() => {
        setVisibleChars((prev) => {
          if (prev >= totalLen) {
            if (intervalId !== undefined) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, charDelayMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [charDelayMs, startDelayMs, started, totalLen]);

  const typedPrefix = cleanPrefix.slice(0, Math.min(visibleChars, cleanPrefix.length));
  const highlightChars = Math.max(0, visibleChars - cleanPrefix.length);
  const typedHighlight = highlight.slice(0, highlightChars);
  const isDone = visibleChars >= totalLen;
  const showCaret = !isDone || showCaretAfterDone;

  const zeroWidthCaret = (accentClass: string) => (
    <span aria-hidden="true" className="relative inline-block w-0 align-baseline">
      <span
        className={cn(
          "inline-block h-[0.82em] w-[2.5px] sm:w-[3px] translate-y-[0.08em] ml-0.5",
          accentClass,
          isDone ? "animate-[pulse_1.2s_ease-in-out_infinite] opacity-75" : "animate-pulse"
        )}
      />
    </span>
  );

  return (
    <span ref={containerRef} className={cn("relative block w-full", className)}>
      {/* Full text exposed strictly to screen readers & SEO crawlers */}
      <span className="sr-only">{fullText}</span>

      {/* Invisible static layout ghost matching parent text-align & exact height */}
      <span aria-hidden="true" className="invisible block w-full select-none">
        {cleanPrefix}
        {breakBeforeHighlight ? <br /> : null}
        <span
          className={cn(
            highlightClassName,
            "underline decoration-2 sm:decoration-[3px] underline-offset-[6px]",
            underlineColorClass
          )}
        >
          {highlight}
        </span>
      </span>

      {/* Live typed overlay aligned identically on top of ghost */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 block w-full">
        {typedPrefix}
        {visibleChars <= cleanPrefix.length && showCaret && zeroWidthCaret("bg-[#CC5500]")}
        {breakBeforeHighlight && visibleChars > cleanPrefix.length ? <br /> : null}
        {highlightChars > 0 && (
          <span
            className={cn(
              highlightClassName,
              "underline decoration-2 sm:decoration-[3px] underline-offset-[6px]",
              underlineColorClass
            )}
          >
            {typedHighlight}
          </span>
        )}
        {visibleChars > cleanPrefix.length && showCaret && zeroWidthCaret("bg-[#FFC63E]")}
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
 * Single-line rotating typewriter text for compact status pills.
 */
export function TypewriterCycle({
  phrases,
  typeDelayMs = 40,
  eraseDelayMs = 22,
  holdMs = 2100,
  className,
}: TypewriterCycleProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [subLen, setSubLen] = useState(() => phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex] ?? "";

  useEffect(() => {
    if (phrases.length <= 1) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let delay = deleting ? eraseDelayMs : typeDelayMs;
    if (!deleting && subLen >= currentPhrase.length) {
      delay = holdMs;
    } else if (deleting && subLen <= 0) {
      delay = 220;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && subLen >= currentPhrase.length) {
        setDeleting(true);
        return;
      }
      if (deleting && subLen <= 0) {
        setDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        return;
      }
      setSubLen((prev) => prev + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [currentPhrase.length, deleting, eraseDelayMs, holdMs, phrases.length, subLen, typeDelayMs]);

  return (
    <span className={cn("inline-flex items-center whitespace-nowrap", className)}>
      <span>{currentPhrase.slice(0, subLen)}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1em] w-[1.5px] bg-[#CC5500] animate-pulse shrink-0"
      />
    </span>
  );
}
