"use client";

import React, { useEffect, useRef } from "react";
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
 * Zero-rerender, VSYNC-locked typing animation using direct DOM textContent
 * and GPU-composited scaleX underline growth so typing runs smoothly on both
 * mobile and laptop layouts without stuttering.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  inline = false,
  highlightClassName = "text-[#CC5500]",
  showUnderline = false,
  underlineColorClass = "bg-[#CC5500]",
  charDelayMs = 40,
  startDelayMs = 240,
  triggerOnView = false,
  className,
}: TypewriterSplitTextProps) {
  const fullText = `${prefix}${breakBeforeHighlight ? " " : ""}${highlight}`;
  const cleanPrefix = breakBeforeHighlight ? prefix.trimEnd() : prefix;
  const totalLen = cleanPrefix.length + highlight.length;

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const prefixTextRef = useRef<HTMLSpanElement | null>(null);
  const prefixCaretRef = useRef<HTMLSpanElement | null>(null);
  const highlightWrapRef = useRef<HTMLSpanElement | null>(null);
  const highlightTextRef = useRef<HTMLSpanElement | null>(null);
  const highlightCaretRef = useRef<HTMLSpanElement | null>(null);
  const underlineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let observer: IntersectionObserver | null = null;
    let fallbackTimer = 0;

    const resetVisual = () => {
      if (prefixTextRef.current) prefixTextRef.current.textContent = "";
      if (prefixCaretRef.current) prefixCaretRef.current.style.display = "inline-block";
      if (highlightWrapRef.current) {
        highlightWrapRef.current.style.display = breakBeforeHighlight ? "none" : "none";
      }
      if (highlightTextRef.current) highlightTextRef.current.textContent = "";
      if (highlightCaretRef.current) highlightCaretRef.current.style.display = "none";
      if (underlineRef.current) underlineRef.current.style.transform = "scaleX(0)";
    };

    resetVisual();

    const startTyping = () => {
      if (cancelled) return;
      let originTime = 0;
      let lastRendered = -1;

      const tick = (now: number) => {
        if (cancelled) return;
        if (originTime === 0) {
          originTime = now + startDelayMs;
        }

        if (now < originTime) {
          rafId = window.requestAnimationFrame(tick);
          return;
        }

        const elapsed = now - originTime;
        const count = Math.min(totalLen, Math.floor(elapsed / charDelayMs) + 1);

        if (count !== lastRendered) {
          lastRendered = count;
          const prefixLen = Math.min(count, cleanPrefix.length);
          const highlightLen = Math.max(0, count - cleanPrefix.length);
          const isDone = count >= totalLen;

          if (prefixTextRef.current) {
            prefixTextRef.current.textContent = cleanPrefix.slice(0, prefixLen);
          }

          if (highlightLen === 0) {
            if (prefixCaretRef.current) {
              prefixCaretRef.current.style.display = "inline-block";
            }
            if (highlightWrapRef.current) {
              highlightWrapRef.current.style.visibility = "hidden";
            }
          } else {
            if (prefixCaretRef.current) {
              prefixCaretRef.current.style.display = "none";
            }
            if (highlightWrapRef.current) {
              highlightWrapRef.current.style.visibility = "visible";
            }
            if (highlightTextRef.current) {
              highlightTextRef.current.textContent = highlight.slice(0, highlightLen);
            }
            if (highlightCaretRef.current) {
              highlightCaretRef.current.style.display = isDone ? "none" : "inline-block";
            }
            if (underlineRef.current && highlight.length > 0) {
              const scale = Math.min(1, highlightLen / highlight.length);
              underlineRef.current.style.transform = `scaleX(${scale})`;
            }
          }
        }

        if (count < totalLen) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    if (!triggerOnView) {
      startTyping();
    } else {
      const node = containerRef.current;
      if (!node || typeof IntersectionObserver === "undefined") {
        fallbackTimer = window.setTimeout(startTyping, 40);
      } else {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              observer?.disconnect();
              startTyping();
            }
          },
          { threshold: 0.15 }
        );
        observer.observe(node);
      }
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();
    };
  }, [breakBeforeHighlight, charDelayMs, cleanPrefix, highlight, startDelayMs, totalLen, triggerOnView]);

  const wrapperLayoutClass = inline
    ? "inline-block whitespace-nowrap"
    : "block w-full";
  const overlayPosClass = inline ? "left-0 top-0" : "inset-x-0 top-0";

  return (
    <span ref={containerRef} className={cn("relative", wrapperLayoutClass, className)}>
      {/* Full text exposed strictly for SEO crawlers & assistive tools */}
      <span className="sr-only">{fullText}</span>

      {/* Invisible ghost reserves exact multi-line dimensions cleanly */}
      <span aria-hidden="true" className={cn("invisible select-none", wrapperLayoutClass)}>
        {breakBeforeHighlight ? (
          <span className="block">{cleanPrefix}</span>
        ) : (
          cleanPrefix
        )}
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

      {/* Direct-DOM VSYNC typing overlay */}
      <span aria-hidden="true" className={cn("absolute", overlayPosClass, wrapperLayoutClass)}>
        {breakBeforeHighlight ? (
          <span className="block">
            <span ref={prefixTextRef} />
            <span ref={prefixCaretRef} className="relative inline-block w-0 align-baseline">
              <span className="inline-block h-[0.8em] w-[2.5px] sm:w-[3px] translate-y-[0.08em] ml-0.5 bg-[#CC5500]" />
            </span>
          </span>
        ) : (
          <>
            <span ref={prefixTextRef} />
            <span ref={prefixCaretRef} className="relative inline-block w-0 align-baseline">
              <span className="inline-block h-[0.8em] w-[2.5px] sm:w-[3px] translate-y-[0.08em] ml-0.5 bg-[#CC5500]" />
            </span>
          </>
        )}
        <span
          ref={highlightWrapRef}
          style={{ visibility: "hidden" }}
          className={cn(
            highlightClassName,
            showUnderline && "relative inline-block pb-1"
          )}
        >
          <span ref={highlightTextRef} />
          <span ref={highlightCaretRef} className="relative inline-block w-0 align-baseline">
            <span className="inline-block h-[0.8em] w-[2.5px] sm:w-[3px] translate-y-[0.08em] ml-0.5 bg-[#FFC63E]" />
          </span>
          {showUnderline && (
            <span
              ref={underlineRef}
              className={cn(
                "mt-1 block h-[2.5px] sm:h-[3px] w-full rounded-full origin-left transform-gpu",
                underlineColorClass
              )}
              style={{ transform: "scaleX(0)" }}
            />
          )}
        </span>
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
 * Single-line rotating typewriter text updating DOM directly without React
 * re-renders, inside a fixed horizontal slot width matching the longest phrase.
 */
export function TypewriterCycle({
  phrases,
  typeDelayMs = 46,
  eraseDelayMs = 24,
  holdMs = 2400,
  className,
}: TypewriterCycleProps) {
  const textRef = useRef<HTMLSpanElement | null>(null);

  const longestPhrase = phrases.reduce(
    (longest, cur) => (cur.length > longest.length ? cur : longest),
    phrases[0] ?? ""
  );

  useEffect(() => {
    if (phrases.length <= 1) return;

    let cancelled = false;
    let timer = 0;
    let phraseIndex = 0;
    let subLen = phrases[0]?.length ?? 0;
    let deleting = false;

    const step = () => {
      if (cancelled) return;
      const phrase = phrases[phraseIndex] ?? "";

      if (!deleting && subLen >= phrase.length) {
        deleting = true;
        timer = window.setTimeout(step, holdMs);
        return;
      }

      if (deleting && subLen <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timer = window.setTimeout(step, 260);
        return;
      }

      subLen += deleting ? -1 : 1;
      if (textRef.current) {
        textRef.current.textContent = phrase.slice(0, subLen);
      }

      timer = window.setTimeout(step, deleting ? eraseDelayMs : typeDelayMs);
    };

    timer = window.setTimeout(step, holdMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [eraseDelayMs, holdMs, phrases, typeDelayMs]);

  return (
    <span className={cn("relative inline-block whitespace-nowrap text-left", className)}>
      <span className="sr-only">{phrases[0] ?? ""}</span>
      <span aria-hidden="true" className="invisible select-none">
        {longestPhrase}
        <span className="ml-1 inline-block w-[2px]" />
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 inline-flex items-center whitespace-nowrap"
      >
        <span ref={textRef}>{phrases[0] ?? ""}</span>
        <span className="ml-0.5 inline-block h-[0.95em] w-[1.5px] bg-[#CC5500] animate-pulse shrink-0" />
      </span>
    </span>
  );
}
