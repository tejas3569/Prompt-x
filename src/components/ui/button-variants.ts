import { cn } from "@/lib/utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#EA580C] text-[#F3F5F7] font-semibold shadow-sm shadow-black/25 hover:bg-[#D97706] active:bg-[#b34700] border border-[#EA580C]/60",
  secondary:
    "bg-[#07090B] text-[#F3F5F7] dark:bg-[#14191F] dark:text-[#F3F5F7] hover:bg-[#1E242B] border border-border-strong shadow-xs",
  outline:
    "bg-[#0E1216] text-ink border border-border-subtle hover:border-border-strong hover:bg-elevated",
  ghost:
    "bg-transparent text-ink-secondary hover:text-ink hover:bg-elevated/80",
  danger:
    "bg-[#2A1215] text-[#FF897D] border border-rose-500/30 hover:bg-rose-600/20",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-xl gap-2",
  lg: "h-12 px-6 text-base rounded-xl gap-2.5",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex items-center justify-center font-medium transition-[color,background-color,border-color,transform,opacity] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC5500] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
