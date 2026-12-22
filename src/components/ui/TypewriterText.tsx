"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
 * Pure-GPU CSS typing reveal — single DOM, zero reflow, zero JS frame drops.
 * Renders the heading text **once** in the DOM (no sr-only duplicates) and
 * animates every character cleanly on the compositor thread (`opacity` + `transform`)
 * so typing NEVER stutters, freezes, or jumps even during WebGL shader compilation.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  inline = false,
  highlightClassName = "text-[#EA580C]",
  showUnderline = false,
  underlineColorClass = "bg-[#EA580C]",
  charDelayMs = 46,
  startDelayMs = 120,
  triggerOnView = false,
  typingKey,
  className,
}: TypewriterSplitTextProps) {
  const cleanPrefix = breakBeforeHighlight ? prefix.trimEnd() : prefix;
  const prefixChars = useMemo(() => Array.from(cleanPrefix), [cleanPrefix]);
  const highlightChars = useMemo(() => Array.from(highlight), [highlight]);
  const totalLen = prefixChars.length + highlightChars.length;

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [playing, setPlaying] = useState(!triggerOnView);

  useEffect(() => {
    if (!triggerOnView || playing) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setPlaying(true), 40);
      return () => window.clearTimeout(t);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setPlaying(true);
        }
      },
      { rootMargin: "0px 0px 100px 0px", threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [playing, triggerOnView]);

  useEffect(() => {
    if (!playing || !typingKey) return;
    const totalMs = startDelayMs + totalLen * charDelayMs + 280;
    const t = window.setTimeout(() => {
      notifyTypingComplete(typingKey);
    }, totalMs);
    return () => window.clearTimeout(t);
  }, [charDelayMs, playing, startDelayMs, totalLen, typingKey]);

  const wrapperLayoutClass = inline
    ? "inline-block whitespace-nowrap"
    : "block w-full";

  const charClass = playing
    ? "inline-block sw-char-play"
    : "inline-block sw-char-wait";

  const renderChar = (ch: string, index: number, key: string) => (
    <span
      key={key}
      className={charClass}
      style={
        playing
          ? { animationDelay: `${startDelayMs + index * charDelayMs}ms` }
          : undefined
      }
    >
      {ch === " " ? "\u00A0" : ch}
    </span>
  );

  const underlineDelayMs = startDelayMs + prefixChars.length * charDelayMs;

  return (
    <span ref={containerRef} className={cn("relative", wrapperLayoutClass, className)}>
      {breakBeforeHighlight ? (
        <span className="block">
          {prefixChars.map((ch, idx) => renderChar(ch, idx, `p-${idx}`))}{" "}
        </span>
      ) : (
        <>{prefixChars.map((ch, idx) => renderChar(ch, idx, `p-${idx}`))}</>
      )}

      <span
        className={cn(
          highlightClassName,
          showUnderline && "relative inline-block pb-1"
        )}
      >
        {highlightChars.map((ch, idx) =>
          renderChar(ch, prefixChars.length + idx, `h-${idx}`)
        )}
        {showUnderline && (
          <span
            aria-hidden="true"
            className={cn(
              "mt-1 block h-[2.5px] sm:h-[3px] w-full rounded-full origin-left",
              underlineColorClass,
              playing ? "sw-underline-play" : "sw-underline-wait"
            )}
            style={
              playing
                ? { animationDelay: `${underlineDelayMs}ms` }
                : undefined
            }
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
 * Single-DOM rotating typewriter pill that reserves slot width via `ch`
 * and pauses cleanly when offscreen or when the browser tab is hidden.
 */
export function TypewriterCycle({
  phrases,
  typeDelayMs = 54,
  eraseDelayMs = 28,
  holdMs = 2600,
  className,
}: TypewriterCycleProps) {
  const hostRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  const longestLen = phrases.reduce(
    (max, cur) => (cur.length > max ? cur.length : max),
    phrases[0]?.length ?? 12
  );

  useEffect(() => {
    if (phrases.length <= 1) return;

    let cancelled = false;
    let inView = true;
    let timer = 0;
    let phraseIndex = 0;
    let subLen = phrases[0]?.length ?? 0;
    let deleting = false;

    const el = hostRef.current;
    const observer =
      el && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((e) => e.isIntersecting);
            },
            { threshold: 0.05 }
          )
        : null;
    if (el && observer) observer.observe(el);

    const step = () => {
      if (cancelled) return;
      if (!inView || document.hidden) {
        timer = window.setTimeout(step, 400);
        return;
      }

      const phrase = phrases[phraseIndex] ?? "";
      if (!deleting && subLen >= phrase.length) {
        deleting = true;
        timer = window.setTimeout(step, holdMs);
        return;
      }
      if (deleting && subLen <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timer = window.setTimeout(step, 300);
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
      observer?.disconnect();
    };
  }, [eraseDelayMs, holdMs, phrases, typeDelayMs]);

  return (
    <span
      ref={hostRef}
      style={{ minWidth: `${longestLen}ch` }}
      className={cn("inline-flex items-center whitespace-nowrap text-left", className)}
    >
      <span ref={textRef}>{phrases[0] ?? ""}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[0.95em] w-[1.5px] bg-[#EA580C] shrink-0 motion-caret-blink"
      />
    </span>
  );
}
