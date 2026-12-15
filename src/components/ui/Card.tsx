import React from "react";
import { cn } from "@/lib/utils/cn";

export function Card({
  className,
  children,
  showGlow = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { showGlow?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm",
        className
      )}
      {...props}
    >
      {showGlow && (
        <span aria-hidden="true" className="skillwick-gpu-beam z-20">
          <span
            className="skillwick-gpu-beam-spinner"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg 230deg, rgba(234, 88, 12, 0.28) 265deg, rgba(249, 115, 22, 0.96) 312deg, rgba(255, 210, 154, 1) 342deg, transparent 360deg)",
              animationDuration: "4.5s",
            }}
          />
        </span>
      )}
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 p-5 sm:p-6", className)}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-base sm:text-lg font-semibold tracking-tight text-ink",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-ink-secondary leading-relaxed", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5 sm:p-6 pt-0", className)} {...props} />;
}
