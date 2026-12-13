import React, { useId } from "react";
import { cn } from "@/lib/utils/cn";

export function BrandLogo({
  className,
  showTagline = false,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  const gradId = useId();

  return (
    <div
      className={cn(
        "group inline-flex items-center gap-1.5 sm:gap-2 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]",
        className
      )}
    >
      <div className="relative flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-[22%] bg-[#050606] ring-1 ring-white/5 transition-all duration-300 group-hover:ring-[#EA580C]/45 group-hover:shadow-[0_0_14px_rgba(234,88,12,0.28)]">
        <svg
          viewBox="0 0 512 512"
          fill="none"
          aria-hidden="true"
          className="h-7 w-7 sm:h-9 sm:w-9"
        >
          <defs>
            <linearGradient id={gradId} x1="256" y1="80" x2="256" y2="376" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFB020" />
              <stop offset="100%" stopColor="#FF6B1A" />
            </linearGradient>
          </defs>
          <rect width="512" height="512" rx="112" fill="#050606" />
          <g transform="translate(256 256) scale(1.16) translate(-256 -228)">
            <path
              d="M312 80C250 112 208 176 160 264H248L246 376C294 330 332 276 354 220H268C272 170 288 122 312 80Z"
              fill={`url(#${gradId})`}
            />
          </g>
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
