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
      <div className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-[7px] bg-[#1F1711] shadow-[0_1.5px_0_#140E0A] ring-1 ring-[#3D2E23] transition-transform duration-200 group-hover:-translate-y-[0.5px]">
        <svg
          viewBox="0 0 512 512"
          fill="none"
          aria-hidden="true"
          className="h-7 w-7 sm:h-8 sm:w-8"
        >
          <defs>
            <linearGradient id={gradId} x1="256" y1="80" x2="256" y2="376" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5A623" />
              <stop offset="100%" stopColor="#D9531E" />
            </linearGradient>
          </defs>
          <rect width="512" height="512" rx="96" fill="#1F1711" />
          <g transform="translate(256 256) scale(1.16) translate(-256 -228)">
            <path
              d="M312 80C250 112 208 176 160 264H248L246 376C294 330 332 276 354 220H268C272 170 288 122 312 80Z"
              fill={`url(#${gradId})`}
            />
          </g>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[14px] sm:text-[16px] font-bold tracking-[-0.02em] text-ink whitespace-nowrap">
          Skillwick{" "}
          <span className="font-[family-name:var(--font-editorial)] italic font-normal text-[17px] sm:text-[19px] text-[#B83C0E]">
            AI
          </span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-ink-muted mt-0.5">
            Structured prompts &amp; SKILL.md packs
          </span>
        )}
      </div>
    </div>
  );
}
