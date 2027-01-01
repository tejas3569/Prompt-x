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
    "bg-[#C2410C] text-[#FFFBF5] font-semibold shadow-[0_2px_6px_rgba(66,41,24,0.18)] hover:bg-[#A63608] active:bg-[#8C2B05] border border-[#A63608]/40",
  secondary:
    "bg-[#2B1E16] text-[#FBF5EC] hover:bg-[#3B2A1F] border border-[#231812] shadow-[0_1px_3px_rgba(35,24,18,0.16)]",
  outline:
    "bg-[#FBF5EC] text-[#231812] border border-[#C7AF97] hover:border-[#A88B6F] hover:bg-[#F3E6D6] shadow-[0_1px_2px_rgba(66,41,24,0.05)]",
  ghost:
    "bg-transparent text-ink-secondary hover:text-ink hover:bg-[#E7D5C1]/70",
  danger:
    "bg-[#FCEAE7] text-[#9F1239] border border-[#E2B5AD] hover:bg-[#F7D7D2]",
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
    "inline-flex items-center justify-center font-medium transition-[color,background-color,border-color,transform,opacity] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
