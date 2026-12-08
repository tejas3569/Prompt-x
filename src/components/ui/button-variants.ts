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
    "bg-[#CC5500] text-[#EFF1F0] font-semibold shadow-sm shadow-black/25 hover:bg-[#e16009] hover:shadow-md hover:shadow-black/35 active:bg-[#b34700] border border-[#CC5500]/50",
  secondary:
    "bg-[#020403] text-[#EFF1F0] dark:bg-[#121714] dark:text-[#EFF1F0] hover:bg-[#19201c] border border-border-strong shadow-xs",
  outline:
    "bg-transparent text-ink border border-border-strong hover:bg-elevated/90 hover:border-[#636B7B]",
  ghost:
    "bg-transparent text-ink-secondary hover:text-ink hover:bg-elevated/80",
  danger:
    "bg-rose-600/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 hover:bg-rose-600/20",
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
    "inline-flex items-center justify-center font-medium transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-150 ease-out hover:-translate-y-px active:translate-y-0 active:scale-[0.98] active:duration-[120ms] motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
