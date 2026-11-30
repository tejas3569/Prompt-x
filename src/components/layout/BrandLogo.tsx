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
    <div className={cn("inline-flex items-center gap-2 shrink-0", className)}>
      <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#121713] text-[#EFF1F0] shadow-sm ring-1 ring-[#636B7B]/40">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-4 w-4 sm:h-5 sm:w-5"
        >
          <path
            d="M5 7.5L10.5 12L5 16.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 16.5H19"
            stroke="#FFC63E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M16.5 5L17.4 7.1L19.5 8L17.4 8.9L16.5 11L15.6 8.9L13.5 8L15.6 7.1L16.5 5Z"
            fill="#FF7A2D"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-sm sm:text-base font-bold tracking-tight text-ink whitespace-nowrap">
          PromptX{" "}
          <span className="text-[#c9520e] dark:text-[#FF7A2D]">AI</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-ink-muted mt-0.5">
            Prompt Engineering Studio
          </span>
        )}
      </div>
    </div>
  );
}
