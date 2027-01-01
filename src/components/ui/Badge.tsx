import React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "success" | "warning" | "outline";
}

const BADGE_VARIANTS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-[#EFE1D1] text-ink-secondary border border-border-subtle",
  accent: "bg-[#F9E7D7] text-[#9A3412] border border-[#D8B296]",
  success:
    "bg-[#E3F1E5] text-[#166534] border border-[#A8CFB0]",
  warning:
    "bg-[#F9EBD2] text-[#925107] border border-[#DFC08D]",
  outline: "bg-surface/70 text-ink-secondary border border-border-strong",
};

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight",
        BADGE_VARIANTS[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
