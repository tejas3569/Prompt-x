import React from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="space-y-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium uppercase tracking-wider text-ink-secondary"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full h-10 rounded-xl border border-border-strong bg-[#F7EEE2] px-3.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-[#C2410C]/65 focus:bg-[#FFFBF5] focus:outline-none focus:ring-2 focus:ring-[#C2410C]/15 disabled:opacity-50",
            error && "border-[#BE123C] focus:border-[#BE123C] focus:ring-[#BE123C]/15",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs text-[#9F1239]">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-ink-muted">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, helperText, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;

    return (
      <div className="space-y-1.5 w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-xs font-medium uppercase tracking-wider text-ink-secondary"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            "w-full rounded-xl border border-border-strong bg-[#F7EEE2] p-3.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-[#C2410C]/65 focus:bg-[#FFFBF5] focus:outline-none focus:ring-2 focus:ring-[#C2410C]/15 disabled:opacity-50 leading-relaxed",
            error && "border-[#BE123C] focus:border-[#BE123C] focus:ring-[#BE123C]/15",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs text-[#9F1239]">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-ink-muted">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, helperText, id, children, ...props }, ref) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;

    return (
      <div className="space-y-1.5 w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-xs font-medium uppercase tracking-wider text-ink-secondary"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            "w-full h-10 rounded-xl border border-border-strong bg-[#F7EEE2] px-3 text-sm text-ink transition-colors focus:border-[#C2410C]/65 focus:bg-[#FFFBF5] focus:outline-none focus:ring-2 focus:ring-[#C2410C]/15 disabled:opacity-50 cursor-pointer",
            className
          )}
          {...props}
        >
          {children}
        </select>
        {helperText && <p className="text-xs text-ink-muted">{helperText}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
