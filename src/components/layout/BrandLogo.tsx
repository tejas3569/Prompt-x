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
      <div className="relative flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#070908] shadow-sm ring-1 ring-[#262C30]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-4 w-4 sm:h-5 sm:w-5"
        >
          <path
            d="M13.5 3.5C11.2 6.2 8.8 9 7.2 12.6H11.5L10 20.5C13.1 17.4 15.7 14 17 10.4H12.6L13.5 3.5Z"
            fill="#FF6A1A"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[13px] sm:text-base font-bold tracking-tight text-ink whitespace-nowrap">
          Skillwick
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
