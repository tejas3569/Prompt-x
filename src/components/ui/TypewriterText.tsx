"use client";

import React, { useEffect, useMemo, useRef } from "react";
import {
  notifyTypingComplete,
  subscribeRaf,
  subscribeResize,
} from "@/lib/motion/runtime";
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

interface CharPos {
  x: number;
  y: number;
  h: number;
  endX: number;
}

/**
 * Single-DOM, zero-reflow, silky smooth typing animation.
 * Renders the heading text **once** in the DOM (no duplicate sr-only text),
 * precomputes caret coordinates once outside the RAF loop (zero layout thrash),
 * and reveals each character smoothly via GPU `opacity` fade (`duration-300`)
 * with zero layout shift (CLS = 0).
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  inline = false,
  highlightClassName = "text-[#EA580C]",
  showUnderline = false,
  underlineColorClass = "bg-[#EA580C]",
  charDelayMs = 52,
  startDelayMs = 160,
  triggerOnView = false,
  typingKey,
  className,
}: TypewriterSplitTextProps) {
  const cleanPrefix = breakBeforeHighlight ? prefix.trimEnd() : prefix;
  const prefixChars = useMemo(() => Array.from(cleanPrefix), [cleanPrefix]);
  const highlightChars = useMemo(() => Array.from(highlight), [highlight]);
  const totalLen = prefixChars.length + highlightChars.length;

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const caretRef = useRef<HTMLSpanElement | null>(null);
  const underlineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let unsubRaf: (() => void) | null = null;
    let unsubResize: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;
    let fallbackTimer = 0;
    let positions: CharPos[] = [];
    let lastRendered = 0;

    // Hide characters initially with opacity only so layout geometry never shifts
    for (let i = 0; i < totalLen; i += 1) {
      const node = charRefs.current[i];
      if (node) node.style.opacity = "0";
    }
    if (underlineRef.current) underlineRef.current.style.transform = "scaleX(0)";
    if (caretRef.current) caretRef.current.style.opacity = "1";

    // Measure ALL glyph positions in ONE read pass (never inside RAF!)
    const measurePositions = () => {
      const host = containerRef.current;
      if (!host) return;
      const hostRect = host.getBoundingClientRect();
      const next: CharPos[] = new Array(totalLen);
      for (let i = 0; i < totalLen; i += 1) {
        const node = charRefs.current[i];
        if (!node) {
          next[i] = next[i - 1] ?? { x: 0, y: 0, h: 24, endX: 0 };
          continue;
        }
        const rect = node.getBoundingClientRect();
        next[i] = {
          x: rect.left - hostRect.left,
          y: rect.top - hostRect.top + rect.height * 0.1,
          h: Math.max(12, Math.round(rect.height * 0.78)),
          endX: rect.right - hostRect.left + 2,
        };
      }
      positions = next;
    };

    const moveCaret = (index: number) => {
      const caret = caretRef.current;
      if (!caret || positions.length === 0) return;
      const idx = Math.min(index, positions.length - 1);
      const pos = positions[idx];
      if (!pos) return;
      const x = index < totalLen ? pos.x : pos.endX;
      caret.style.height = `${pos.h}px`;
      caret.style.transform = `translate3d(${x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
    };

    const startTyping = () => {
      if (cancelled) return;
      measurePositions();
      moveCaret(0);

      unsubResize = subscribeResize(() => {
        if (lastRendered < totalLen) {
          measurePositions();
          moveCaret(lastRendered);
        }
      });

      let originTime = 0;

      unsubRaf = subscribeRaf((now) => {
        if (cancelled) return;
        if (originTime === 0) originTime = now + startDelayMs;
        if (now < originTime) return;

        const elapsed = now - originTime;
        const count = Math.min(totalLen, Math.floor(elapsed / charDelayMs) + 1);
        if (count === lastRendered) return;

        for (let i = lastRendered; i < count; i += 1) {
          const node = charRefs.current[i];
          if (node) node.style.opacity = "1";
        }
        lastRendered = count;

        const highlightShown = Math.max(0, count - prefixChars.length);
        if (underlineRef.current && highlightChars.length > 0) {
          const scale = Math.min(1, highlightShown / highlightChars.length);
          underlineRef.current.style.transform = `scaleX(${scale})`;
        }

        if (count >= totalLen) {
          if (caretRef.current) caretRef.current.style.opacity = "0";
          if (typingKey) notifyTypingComplete(typingKey);
          unsubRaf?.();
          unsubRaf = null;
          unsubResize?.();
          unsubResize = null;
        } else {
          moveCaret(count);
        }
      });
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
          { rootMargin: "0px 0px 80px 0px", threshold: 0.01 }
        );
        observer.observe(node);
      }
    }

    return () => {
      cancelled = true;
      unsubRaf?.();
      unsubResize?.();
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();
    };
  }, [charDelayMs, highlightChars.length, prefixChars.length, startDelayMs, totalLen, triggerOnView, typingKey]);

  const wrapperLayoutClass = inline
    ? "inline-block whitespace-nowrap"
    : "block w-full";

  return (
    <span ref={containerRef} className={cn("relative", wrapperLayoutClass, className)}>
      {breakBeforeHighlight ? (
        <span className="block">
          {prefixChars.map((ch, idx) => (
            <span
              key={`p-${idx}`}
              ref={(el) => {
                charRefs.current[idx] = el;
              }}
              className="transition-opacity duration-300 ease-out"
            >
              {ch}
            </span>
          ))}
          {" "}
        </span>
      ) : (
        <>
          {prefixChars.map((ch, idx) => (
            <span
              key={`p-${idx}`}
              ref={(el) => {
                charRefs.current[idx] = el;
              }}
              className="transition-opacity duration-300 ease-out"
            >
              {ch}
            </span>
          ))}
        </>
      )}

      <span
        className={cn(
          highlightClassName,
          showUnderline && "relative inline-block pb-1"
        )}
      >
        {highlightChars.map((ch, idx) => (
          <span
            key={`h-${idx}`}
            ref={(el) => {
              charRefs.current[prefixChars.length + idx] = el;
            }}
            className="transition-opacity duration-300 ease-out"
          >
            {ch}
          </span>
        ))}
        {showUnderline && (
          <span
            ref={underlineRef}
            aria-hidden="true"
            className={cn(
              "mt-1 block h-[2.5px] sm:h-[3px] w-full rounded-full origin-left transition-transform duration-200 ease-out",
              underlineColorClass
            )}
            style={{ transform: "scaleX(1)" }}
          />
        )}
      </span>

      <span
        ref={caretRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-[2.5px] rounded-full bg-[#EA580C] opacity-0 transition-opacity duration-200"
      />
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
