import React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "success" | "warning" | "outline";
}

const BADGE_VARIANTS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-elevated text-ink-secondary border border-border-subtle",
  accent:
    "bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 border border-indigo-500/25",
  success:
    "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25",
  warning:
    "bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/25",
  outline: "bg-transparent text-ink-secondary border border-border-strong",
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
