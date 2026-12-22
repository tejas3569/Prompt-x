"use client";

import React, { useEffect, useRef } from "react";
import { subscribeRaf } from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

/**
 * Zero-rerender sequential type-then-stream reveal for the Before/After showcase:
 * Keeps all `<AnimatePresence mode="wait">` transitions intact while updating DOM `textContent`
 * on the shared VSYNC `requestAnimationFrame` loop (0 React re-renders, zero timer beat).
 */
export function useBeforeAfterTypeStream({
  rawText,
  streamedText,
  streamKey,
  rawSpeedMs = 28,
  streamChunkSize = 8,
  streamIntervalMs = 18,
}: {
  rawText: string;
  streamedText: string;
  streamKey: string;
  rawSpeedMs?: number;
  streamChunkSize?: number;
  streamIntervalMs?: number;
}) {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const rawTextRef = useRef<HTMLSpanElement | null>(null);
  const rawCaretRef = useRef<HTMLSpanElement | null>(null);
  const streamTextRef = useRef<HTMLSpanElement | null>(null);
  const streamCaretRef = useRef<HTMLSpanElement | null>(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let timerId = 0;
    let unsubRaf: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;

    const runSequence = () => {
      if (cancelled) return;
      hasTriggeredRef.current = true;

      if (rawTextRef.current) rawTextRef.current.textContent = "";
      if (streamTextRef.current) streamTextRef.current.textContent = "";
      if (rawCaretRef.current) rawCaretRef.current.style.display = "inline-block";
      if (streamCaretRef.current) streamCaretRef.current.style.display = "none";

      let phase: "wait-raw" | "raw" | "wait-stream" | "stream" | "done" = "wait-raw";
      let elapsedMs = 0;
      let rawPos = 0;
      let streamPos = 0;

      unsubRaf = subscribeRaf((_now, dt) => {
        if (cancelled) return;
        elapsedMs += dt * 1000;

        if (phase === "wait-raw") {
          if (elapsedMs < 180) return;
          elapsedMs = 0;
          phase = "raw";
        }

        if (phase === "raw") {
          const steps = Math.floor(elapsedMs / rawSpeedMs);
          if (steps <= 0) return;
          elapsedMs -= steps * rawSpeedMs;
          rawPos = Math.min(rawText.length, rawPos + steps);
          if (rawTextRef.current) {
            rawTextRef.current.textContent = rawText.slice(0, rawPos);
          }
          if (rawPos >= rawText.length) {
            if (rawCaretRef.current) rawCaretRef.current.style.display = "none";
            if (streamCaretRef.current) {
              streamCaretRef.current.style.display = "inline-block";
            }
            elapsedMs = 0;
            phase = "wait-stream";
          }
          return;
        }

        if (phase === "wait-stream") {
          if (elapsedMs < 140) return;
          elapsedMs = 0;
          phase = "stream";
        }

        if (phase === "stream") {
          const steps = Math.floor(elapsedMs / streamIntervalMs);
          if (steps <= 0) return;
          elapsedMs -= steps * streamIntervalMs;
          streamPos = Math.min(
            streamedText.length,
            streamPos + steps * streamChunkSize
          );
          if (streamTextRef.current) {
            streamTextRef.current.textContent = streamedText.slice(0, streamPos);
          }
          if (streamPos >= streamedText.length) {
            if (streamCaretRef.current) streamCaretRef.current.style.display = "none";
            phase = "done";
            unsubRaf?.();
            unsubRaf = null;
          }
        }
      });
    };

    if (hasTriggeredRef.current) {
      // Wait for AnimatePresence mode="wait" (280ms exit) so new refs are attached
      timerId = window.setTimeout(runSequence, 320);
    } else {
      const node = triggerRef.current;
      if (!node || typeof IntersectionObserver === "undefined") {
        runSequence();
      } else {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              observer?.disconnect();
              runSequence();
            }
          },
          { threshold: 0.1 }
        );
        observer.observe(node);
      }
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      unsubRaf?.();
      observer?.disconnect();
    };
  }, [
    rawSpeedMs,
    rawText,
    streamChunkSize,
    streamIntervalMs,
    streamKey,
    streamedText,
  ]);

  return {
    triggerRef,
    rawTextRef,
    rawCaretRef,
    streamTextRef,
    streamCaretRef,
  };
}

export function TypeStreamCaret({
  caretRef,
}: {
  caretRef: React.RefObject<HTMLSpanElement | null>;
}) {
  return (
    <span
      ref={caretRef}
      aria-hidden="true"
      style={{ display: "none" }}
      className={cn(
        "ml-0.5 inline-block h-[1em] w-[2px] align-middle bg-[#EA580C] animate-pulse"
      )}
    />
  );
}
