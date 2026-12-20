"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { notifyTypingComplete, subscribeRaf } from "@/lib/motion/runtime";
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
 * Single-DOM, zero-rerender typing animation.
 * Renders the heading text **once** in the DOM (no sr-only or invisible duplicates)
 * and reveals each character cleanly via GPU `opacity` + a single positioned caret
 * + `scaleX` underline growth, with zero layout shift (CLS = 0) and full SSR readability.
 */
export function TypewriterSplitText({
  prefix,
  highlight,
  breakBeforeHighlight = false,
  inline = false,
  highlightClassName = "text-[#EA580C]",
  showUnderline = false,
  underlineColorClass = "bg-[#EA580C]",
  charDelayMs = 38,
  startDelayMs = 200,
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
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const showAll = () => {
      for (let i = 0; i < totalLen; i += 1) {
        const node = charRefs.current[i];
        if (node) node.style.opacity = "1";
      }
      if (underlineRef.current) underlineRef.current.style.transform = "scaleX(1)";
      if (caretRef.current) caretRef.current.style.opacity = "0";
    };

    if (prefersReduced) {
      showAll();
      if (typingKey) notifyTypingComplete(typingKey);
      return;
    }

    let cancelled = false;
    let unsubRaf: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;
    let fallbackTimer = 0;

    // Hide characters initially with opacity only so layout geometry never shifts
    for (let i = 0; i < totalLen; i += 1) {
      const node = charRefs.current[i];
      if (node) node.style.opacity = "0";
    }
    if (underlineRef.current) underlineRef.current.style.transform = "scaleX(0)";
    if (caretRef.current) caretRef.current.style.opacity = "1";

    const positionCaret = (index: number) => {
      const caret = caretRef.current;
      const host = containerRef.current;
      if (!caret || !host) return;
      const target = charRefs.current[Math.min(index, totalLen - 1)];
      if (!target) return;
      const hostRect = host.getBoundingClientRect();
      const charRect = target.getBoundingClientRect();
      const x =
        index < totalLen ? charRect.left - hostRect.left : charRect.right - hostRect.left + 2;
      const y = charRect.top - hostRect.top + charRect.height * 0.1;
      caret.style.height = `${Math.max(12, Math.round(charRect.height * 0.78))}px`;
      caret.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const startTyping = () => {
      if (cancelled) return;
      let originTime = 0;
      let lastRendered = 0;
      positionCaret(0);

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
        } else {
          positionCaret(count);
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
          { threshold: 0.12 }
        );
        observer.observe(node);
      }
    }

    return () => {
      cancelled = true;
      unsubRaf?.();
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
              className="transition-opacity duration-75"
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
              className="transition-opacity duration-75"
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
            className="transition-opacity duration-75"
          >
            {ch}
          </span>
        ))}
        {showUnderline && (
          <span
            ref={underlineRef}
            aria-hidden="true"
            className={cn(
              "mt-1 block h-[2.5px] sm:h-[3px] w-full rounded-full origin-left transition-transform duration-100 ease-out",
              underlineColorClass
            )}
            style={{ transform: "scaleX(1)" }}
          />
        )}
      </span>

      <span
        ref={caretRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-[2.5px] rounded-full bg-[#EA580C] opacity-0 transition-opacity duration-150"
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
  typeDelayMs = 46,
  eraseDelayMs = 24,
  holdMs = 2400,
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
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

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
