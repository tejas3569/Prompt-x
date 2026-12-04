"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface TypewriterSplitTextProps {
  prefix: string;
  highlight: string;
  highlightClassName?: string;
  underlineClassName?: string;
  charDelayMs?: number;
  startDelayMs?: number;
  triggerOnView?: boolean;
  showCaretAfterDone?: boolean;
  className?: string;
}

/**
 * Renders a two-tone typing headline with an invisible layout placeholder so
 * multi-line wrapping never causes page jump (zero CLS), while preserving full
 * SSR text for search engines and screen readers.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  highlightClassName = "text-[#CC5500]",
  underlineClassName = "bg-[#CC5500]",
  charDelayMs = 28,
  startDelayMs = 120,
  triggerOnView = false,
  showCaretAfterDone = true,
  className,
}: TypewriterSplitTextProps) {
  const fullText = `${prefix}${highlight}`;
  const totalLen = fullText.length;
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [visibleChars, setVisibleChars] = useState(0);
  const [started, setStarted] = useState(!triggerOnView);

  useEffect(() => {
    if (!triggerOnView || started) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const fallback = window.setTimeout(() => setStarted(true), 50);
      return () => window.clearTimeout(fallback);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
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

  const typedPrefix = prefix.slice(0, Math.min(visibleChars, prefix.length));
  const highlightChars = Math.max(0, visibleChars - prefix.length);
  const typedHighlight = highlight.slice(0, highlightChars);
  const isDone = visibleChars >= totalLen;

  return (
    <span ref={containerRef} className={cn("relative inline-grid", className)}>
      {/* Full text exposed strictly to screen readers & SEO crawlers */}
      <span className="sr-only">{fullText}</span>

      {/* Invisible full-size layout ghost so height never shifts while typing */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {prefix}
        <span className={cn("relative inline-block", highlightClassName)}>
          {highlight}
          <span className={cn("mt-1 block h-[2px] w-full rounded-full", underlineClassName)} />
        </span>
      </span>

      {/* Live typed visual overlay */}
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {typedPrefix}
        {visibleChars <= prefix.length && (
          <span className="inline-block w-[2.5px] sm:w-[3px] h-[0.88em] align-middle ml-0.5 bg-[#CC5500] animate-pulse" />
        )}
        {highlightChars > 0 && (
          <span className={cn("relative inline-block", highlightClassName)}>
            {typedHighlight}
            {(!isDone || showCaretAfterDone) && (
              <span
                className={cn(
                  "inline-block w-[2.5px] sm:w-[3px] h-[0.88em] align-middle ml-1 bg-[#FFC63E]",
                  isDone ? "animate-[pulse_1.2s_ease-in-out_infinite] opacity-75" : "animate-pulse"
                )}
              />
            )}
            <span
              className={cn(
                "mt-1 block h-[2px] rounded-full transition-all duration-300",
                underlineClassName,
                isDone ? "w-full opacity-100" : "w-0 opacity-0"
              )}
            />
          </span>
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
 * Smooth rotating typewriter text for compact eyebrow status pills.
 */
export function TypewriterCycle({
  phrases,
  typeDelayMs = 38,
  eraseDelayMs = 20,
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
    <span className={cn("inline-flex items-center", className)}>
      <span>{currentPhrase.slice(0, subLen)}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1em] w-[1.5px] bg-[#CC5500] animate-pulse"
      />
    </span>
  );
}
