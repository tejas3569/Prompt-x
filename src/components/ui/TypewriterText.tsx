"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface TypewriterSplitTextProps {
  prefix: string;
  highlight: string;
  breakBeforeHighlight?: boolean;
  highlightClassName?: string;
  showUnderline?: boolean;
  underlineColorClass?: string;
  charDelayMs?: number;
  startDelayMs?: number;
  triggerOnView?: boolean;
  className?: string;
}

/**
 * Two-tone typing animation with zero layout shift during typing, progressive
 * synchronized underline option, and pure native inline DOM rendering once done
 * so alignment always matches standard HTML typography on every viewport.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  highlightClassName = "text-[#CC5500]",
  showUnderline = false,
  underlineColorClass = "bg-[#CC5500]",
  charDelayMs = 28,
  startDelayMs = 90,
  triggerOnView = false,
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

  const isDone = visibleChars >= totalLen;
  const typedPrefix = cleanPrefix.slice(0, Math.min(visibleChars, cleanPrefix.length));
  const highlightChars = Math.max(0, visibleChars - cleanPrefix.length);
  const typedHighlight = highlight.slice(0, highlightChars);
  const highlightProgressPct =
    highlight.length > 0 ? Math.min(100, (highlightChars / highlight.length) * 100) : 100;

  // Render clean native flow once typing finishes so final typography has zero overlay drift
  if (isDone) {
    return (
      <span ref={containerRef} className={cn("block w-full", className)}>
        {cleanPrefix}
        {breakBeforeHighlight ? <br /> : null}
        <span
          className={cn(
            highlightClassName,
            showUnderline && "relative inline-block pb-1"
          )}
        >
          {highlight}
          {showUnderline && (
            <span
              aria-hidden="true"
              className={cn(
                "mt-1 block h-[2.5px] sm:h-[3px] w-full rounded-full",
                underlineColorClass
              )}
            />
          )}
        </span>
      </span>
    );
  }

  return (
    <span ref={containerRef} className={cn("relative block w-full", className)}>
      {/* Full text exposed cleanly for SEO crawlers & assistive tools */}
      <span className="sr-only">{fullText}</span>

      {/* Invisible ghost reserves exact multi-line height so content below never jumps */}
      <span aria-hidden="true" className="invisible block w-full select-none">
        {cleanPrefix}
        {breakBeforeHighlight ? <br /> : null}
        <span
          className={cn(
            highlightClassName,
            showUnderline && "relative inline-block pb-1"
          )}
        >
          {highlight}
          {showUnderline && (
            <span
              className={cn(
                "mt-1 block h-[2.5px] sm:h-[3px] w-full rounded-full",
                underlineColorClass
              )}
            />
          )}
        </span>
      </span>

      {/* Active typing layer aligned identically with parent text-align */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 block w-full">
        {typedPrefix}
        {visibleChars <= cleanPrefix.length && (
          <span className="relative inline-block w-0 align-baseline">
            <span className="inline-block h-[0.8em] w-[2.5px] sm:w-[3px] translate-y-[0.08em] ml-0.5 bg-[#CC5500] animate-pulse" />
          </span>
        )}
        {breakBeforeHighlight && visibleChars > cleanPrefix.length ? <br /> : null}
        {highlightChars > 0 && (
          <span
            className={cn(
              highlightClassName,
              showUnderline && "relative inline-block pb-1"
            )}
          >
            {typedHighlight}
            <span className="relative inline-block w-0 align-baseline">
              <span className="inline-block h-[0.8em] w-[2.5px] sm:w-[3px] translate-y-[0.08em] ml-0.5 bg-[#FFC63E] animate-pulse" />
            </span>
            {showUnderline && (
              <span
                className={cn(
                  "mt-1 block h-[2.5px] sm:h-[3px] rounded-full transition-[width] duration-75",
                  underlineColorClass
                )}
                style={{ width: `${highlightProgressPct}%` }}
              />
            )}
          </span>
        )}
      </span>
    </span>
  );
}

interface TypewriterOnceProps {
  text: string;
  charDelayMs?: number;
  startDelayMs?: number;
  className?: string;
}

/**
 * Single-line typing reveal inside a width-reserved inline box so outer badges
 * and flanking icons never wobble horizontally or wrap onto a second line.
 */
export function TypewriterOnce({
  text,
  charDelayMs = 34,
  startDelayMs = 80,
  className,
}: TypewriterOnceProps) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let intervalId: number | undefined;
    const startTimer = window.setTimeout(() => {
      if (prefersReduced) {
        setVisible(text.length);
        return;
      }

      intervalId = window.setInterval(() => {
        setVisible((prev) => {
          if (prev >= text.length) {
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
  }, [charDelayMs, startDelayMs, text.length]);

  const done = visible >= text.length;

  if (done) {
    return <span className={cn("whitespace-nowrap", className)}>{text}</span>;
  }

  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>
      <span aria-hidden="true" className="absolute left-0 top-0 inline-flex items-center whitespace-nowrap">
        <span>{text.slice(0, visible)}</span>
        <span className="ml-0.5 inline-block h-[0.95em] w-[1.5px] bg-[#CC5500] animate-pulse shrink-0" />
      </span>
    </span>
  );
}
