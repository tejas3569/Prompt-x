"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/**
 * Zero-rerender sequential type-then-stream reveal for the Before/After showcase:
 * Updates `rawRef.current.textContent` and `streamRef.current.textContent` directly
 * without calling React `setState` every tick (eliminating 55Hz mobile re-renders).
 * Triggers once when entering the viewport and restarts cleanly when `streamKey` changes.
 */
export function useBeforeAfterTypeStream({
  rawText,
  streamedText,
  streamKey,
  rawSpeedMs = 26,
  streamChunkSize = 10,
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
  const reduced = useReducedMotion();

  useEffect(() => {
    const setFinalImmediate = () => {
      if (rawTextRef.current) rawTextRef.current.textContent = rawText;
      if (streamTextRef.current) streamTextRef.current.textContent = streamedText;
      if (rawCaretRef.current) rawCaretRef.current.style.display = "none";
      if (streamCaretRef.current) streamCaretRef.current.style.display = "none";
    };

    if (reduced) {
      setFinalImmediate();
      return;
    }

    let cancelled = false;
    let timerId: number = 0;
    let observer: IntersectionObserver | null = null;

    const runSequence = () => {
      if (cancelled) return;
      hasTriggeredRef.current = true;

      if (rawTextRef.current) rawTextRef.current.textContent = "";
      if (streamTextRef.current) streamTextRef.current.textContent = "";
      if (rawCaretRef.current) rawCaretRef.current.style.display = "inline-block";
      if (streamCaretRef.current) streamCaretRef.current.style.display = "none";

      let rawPos = 0;
      let streamPos = 0;

      const stepRaw = () => {
        if (cancelled) return;
        rawPos = Math.min(rawText.length, rawPos + 1);
        if (rawTextRef.current) {
          rawTextRef.current.textContent = rawText.slice(0, rawPos);
        }
        if (rawPos < rawText.length) {
          timerId = window.setTimeout(stepRaw, rawSpeedMs);
        } else {
          if (rawCaretRef.current) rawCaretRef.current.style.display = "none";
          if (streamCaretRef.current) {
            streamCaretRef.current.style.display = "inline-block";
          }
          timerId = window.setTimeout(stepStream, 120);
        }
      };

      const stepStream = () => {
        if (cancelled) return;
        streamPos = Math.min(streamedText.length, streamPos + streamChunkSize);
        if (streamTextRef.current) {
          streamTextRef.current.textContent = streamedText.slice(0, streamPos);
        }
        if (streamPos < streamedText.length) {
          timerId = window.setTimeout(stepStream, streamIntervalMs);
        } else if (streamCaretRef.current) {
          streamCaretRef.current.style.display = "none";
        }
      };

      timerId = window.setTimeout(stepRaw, 180);
    };

    if (hasTriggeredRef.current) {
      runSequence();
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
          { threshold: 0.12 }
        );
        observer.observe(node);
      }
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      observer?.disconnect();
    };
  }, [
    rawSpeedMs,
    rawText,
    reduced,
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
