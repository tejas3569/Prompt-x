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
    "bg-[#B83C0E] text-[#FFFCF6] font-semibold border border-[#8F2C09] shadow-[0_2px_0_#7A2507,0_6px_14px_-8px_rgba(46,30,16,0.38)] hover:bg-[#A1330A] active:shadow-none active:translate-y-[1.5px]",
  secondary:
    "bg-[#261C15] text-[#FCFAF4] border border-[#1F1711] shadow-[0_2px_0_#140E0A] hover:bg-[#382A20] active:shadow-none active:translate-y-[1.5px]",
  outline:
    "bg-[#FCFAF4] text-[#1F1711] border border-[#BBA489] shadow-[0_1.5px_0_#C9B69E] hover:border-[#9E8466] hover:bg-[#F5ECE0] active:shadow-none active:translate-y-[1px]",
  ghost:
    "bg-transparent text-ink-secondary hover:text-ink hover:bg-[#E7DAC6]/70 active:bg-[#DFCEB6]/80",
  danger:
    "bg-[#FCEAE6] text-[#9F1239] border border-[#DFB0A6] hover:bg-[#F6D7D0]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-[10px] gap-2",
  lg: "h-11 px-5 text-[15px] rounded-[10px] gap-2",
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
    "inline-flex items-center justify-center font-medium transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] active:translate-y-[1px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83C0E] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
