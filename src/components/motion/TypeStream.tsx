"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/**
 * Sequential type-then-stream reveal for the Before/After showcase:
 * 1) Types out `rawText` smoothly.
 * 2) Streams `streamedText` in fast readable chunks.
 * Triggers once when entering the viewport and restarts whenever `streamKey` changes.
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
  const inView = useInView(triggerRef, { once: true, amount: "some" });
  const reduced = useReducedMotion();

  const [state, setState] = useState<{
    key: string;
    rawCount: number;
    streamCount: number;
    phase: "idle" | "typing" | "streaming" | "done";
  }>({
    key: streamKey,
    rawCount: rawText.length,
    streamCount: streamedText.length,
    phase: "done",
  });

  useEffect(() => {
    if (reduced || !inView) {
      return;
    }

    let cancelled = false;
    let rawPos = 0;
    let streamPos = 0;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const stepRaw = () => {
      if (cancelled) return;
      rawPos = Math.min(rawText.length, rawPos + 1);
      setState({
        key: streamKey,
        rawCount: rawPos,
        streamCount: 0,
        phase: rawPos < rawText.length ? "typing" : "streaming",
      });
      if (rawPos < rawText.length) {
        timerId = setTimeout(stepRaw, rawSpeedMs);
      } else {
        timerId = setTimeout(stepStream, 140);
      }
    };

    const stepStream = () => {
      if (cancelled) return;
      streamPos = Math.min(streamedText.length, streamPos + streamChunkSize);
      setState({
        key: streamKey,
        rawCount: rawText.length,
        streamCount: streamPos,
        phase: streamPos < streamedText.length ? "streaming" : "done",
      });
      if (streamPos < streamedText.length) {
        timerId = setTimeout(stepStream, streamIntervalMs);
      }
    };

    timerId = setTimeout(() => {
      if (cancelled) return;
      setState({
        key: streamKey,
        rawCount: 0,
        streamCount: 0,
        phase: "typing",
      });
      timerId = setTimeout(stepRaw, 220);
    }, 0);

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [
    inView,
    rawSpeedMs,
    rawText,
    reduced,
    streamChunkSize,
    streamIntervalMs,
    streamKey,
    streamedText,
  ]);

  const synced = state.key === streamKey;
  return {
    triggerRef,
    displayedRaw: reduced
      ? rawText
      : synced
        ? rawText.slice(0, state.rawCount)
        : "",
    displayedStream: reduced
      ? streamedText
      : synced
        ? streamedText.slice(0, state.streamCount)
        : "",
    phase: reduced ? ("done" as const) : synced ? state.phase : ("typing" as const),
  };
}

export function TypeStreamCaret({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "ml-0.5 inline-block h-[1em] w-[2px] align-middle bg-[#EA580C] animate-pulse"
      )}
    />
  );
}
