"use client";

import React from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";

export function QualityScoreRing({
  score,
  size = "sm",
}: {
  score: number;
  size?: "sm" | "md";
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (circumference * clamped) / 100;
  const boxClass = size === "md" ? "h-14 w-14" : "h-11 w-11";
  const textClass = size === "md" ? "text-sm" : "text-xs";

  return (
    <div
      className={`relative flex ${boxClass} shrink-0 items-center justify-center`}
      aria-label={`Quality score ${clamped} out of 100`}
    >
      <svg className={`${boxClass} -rotate-90`} viewBox="0 0 44 44" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#1E242B"
          strokeWidth="3.5"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#EA580C"
          strokeWidth="3.5"
          strokeDasharray={circumference.toFixed(1)}
          strokeDashoffset={dashOffset.toFixed(1)}
          strokeLinecap="round"
        />
      </svg>
      <span className={`absolute font-mono ${textClass} font-semibold text-ink tabular-nums`}>
        {clamped}
      </span>
    </div>
  );
}

export function SafetyStatusBadge({
  warnings,
}: {
  warnings?: string[] | null;
}) {
  const count = warnings?.length ?? 0;
  if (count === 0) {
    return (
      <span className="inline-flex w-fit items-center gap-1 rounded bg-[#0C221A] px-2 py-0.5 text-[11px] font-medium text-[#6EE7B7]">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
        Safety Check Passed
      </span>
    );
  }

  return (
    <span className="inline-flex w-fit items-center gap-1 rounded bg-[#2A1215] px-2 py-0.5 text-[11px] font-medium text-[#FF897D]">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      {count} Safety Warning{count === 1 ? "" : "s"}
    </span>
  );
}
