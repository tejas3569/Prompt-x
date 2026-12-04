"use client";

import React, { useEffect, useRef, useState } from "react";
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
  className?: string;
}

/**
 * Two-tone typing animation with reserved layout ghost (zero vertical jump),
 * dedicated Line-2 highlight with synchronized growing bottom line, and clean
 * final native DOM layout once typing completes.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  inline = false,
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

  const wrapperLayoutClass = inline
    ? "inline-block whitespace-nowrap"
    : "block w-full";
  const overlayPosClass = inline ? "left-0 top-0" : "inset-x-0 top-0";

  if (isDone) {
    return (
      <span ref={containerRef} className={cn(wrapperLayoutClass, className)}>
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
    <span ref={containerRef} className={cn("relative", wrapperLayoutClass, className)}>
      <span className="sr-only">{fullText}</span>

      <span aria-hidden="true" className={cn("invisible select-none", wrapperLayoutClass)}>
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

      <span aria-hidden="true" className={cn("absolute", overlayPosClass, wrapperLayoutClass)}>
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

interface TypewriterCycleProps {
  phrases: string[];
  typeDelayMs?: number;
  eraseDelayMs?: number;
  holdMs?: number;
  className?: string;
}

/**
 * Single-line rotating typewriter text with fixed horizontal slot width matching
 * the longest phrase so surrounding badge elements never shift or wrap lines.
 */
export function TypewriterCycle({
  phrases,
  typeDelayMs = 38,
  eraseDelayMs = 20,
  holdMs = 2000,
  className,
}: TypewriterCycleProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [subLen, setSubLen] = useState(() => phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  const longestPhrase = phrases.reduce(
    (longest, cur) => (cur.length > longest.length ? cur : longest),
    phrases[0] ?? ""
  );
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
      delay = 200;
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
    <span className={cn("relative inline-block whitespace-nowrap text-left", className)}>
      <span className="sr-only">{phrases[0] ?? ""}</span>
      {/* Reserves fixed single-line slot width for longest phrase */}
      <span aria-hidden="true" className="invisible select-none">
        {longestPhrase}
        <span className="ml-1 inline-block w-[2px]" />
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 inline-flex items-center whitespace-nowrap"
      >
        <span>{currentPhrase.slice(0, subLen)}</span>
        <span className="ml-0.5 inline-block h-[0.95em] w-[1.5px] bg-[#CC5500] animate-pulse shrink-0" />
      </span>
    </span>
  );
}
