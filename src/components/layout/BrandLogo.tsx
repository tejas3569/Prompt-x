import React from "react";
import { cn } from "@/lib/utils/cn";

export function BrandLogo({
  className,
  showTagline = false,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <div className={cn("inline-flex items-center gap-1.5 sm:gap-2 shrink-0", className)}>
      <div className="relative flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-[22%] bg-[#050606]">
        <svg
          viewBox="0 0 512 512"
          fill="none"
          aria-hidden="true"
          className="h-7 w-7 sm:h-9 sm:w-9"
        >
          <rect width="512" height="512" rx="112" fill="#050606" />
          <path
            d="M310 82C250 112 208 176 160 264H248L256 374C298 328 332 276 352 220H268C272 170 288 122 310 82Z"
            fill="#FF6B1A"
          />
          <rect x="249" y="388" width="14" height="40" rx="7" fill="#EFF1F0" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[13px] sm:text-base font-bold tracking-tight text-ink whitespace-nowrap">
          Skillwick{" "}
          <span className="font-medium text-[#FF6B1A]">AI</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-ink-muted mt-0.5">
            Light the spark. Build better AI skills.
          </span>
        )}
      </div>
    </div>
  );
}
