import * as React from "react";
import { cn } from "@/lib/utils";

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  children: React.ReactElement<{
    id?: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }>;
  className?: string;
}

/**
 * Accessible form field wrapper linking label htmlFor, helper text, and inline error via
 * aria-describedby and aria-invalid.
 */
export function FormField({
  id,
  label,
  required = false,
  helperText,
  error,
  children,
  className,
}: FormFieldProps) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="text-[14px] font-semibold leading-[20px] text-[#171717]"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-[#B91C1C]" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {React.cloneElement(children, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}

      {helperText && !error ? (
        <p id={helperId} className="text-[13px] leading-[18px] text-[#6B6B6B]">
          {helperText}
        </p>
      ) : null}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-[13px] font-medium leading-[18px] text-[#B91C1C]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

const controlBaseClasses =
  "w-full min-h-[44px] rounded-[8px] border border-[#C7C2B8] bg-white px-3.5 py-2.5 text-[15px] text-[#171717] placeholder:text-[#6B6B6B] transition-colors duration-150 focus:border-[#C94A16] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#C94A16] aria-[invalid=true]:border-[#B91C1C] disabled:bg-[#F3F1ED] disabled:text-[#6B6B6B] disabled:cursor-not-allowed";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(controlBaseClasses, className)} {...props} />
));
Input.displayName = "Input";

export const IndiaPhoneInput = React.forwardRef<
  HTMLInputElement,
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode">
>(({ className, ...props }, ref) => (
  <div className="flex w-full overflow-hidden rounded-[8px] border border-[#C7C2B8] bg-white focus-within:border-[#C94A16] focus-within:outline-2 focus-within:outline-offset-0 focus-within:outline-[#C94A16] has-[input[aria-invalid=true]]:border-[#B91C1C]">
    <span
      className="flex min-h-[44px] shrink-0 items-center border-r border-[#E5E2DC] bg-[#F3F1ED] px-3 font-mono text-[13px] font-medium text-[#171717] tabular-nums select-none"
      aria-hidden="true"
    >
      +91
    </span>
    <input
      ref={ref}
      type="tel"
      inputMode="numeric"
      maxLength={10}
      autoComplete="tel-national"
      placeholder="9876543210"
      className={cn(
        "min-h-[44px] w-full bg-transparent px-3.5 py-2.5 text-[15px] text-[#171717] tabular-nums placeholder:text-[#6B6B6B] focus:outline-none",
        className,
      )}
      {...props}
    />
  </div>
));
IndiaPhoneInput.displayName = "IndiaPhoneInput";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(controlBaseClasses, "cursor-pointer", className)}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, rows = 4, ...props }, ref) => (
  <textarea
    ref={ref}
    rows={rows}
    className={cn(controlBaseClasses, "min-h-[104px] resize-y", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export interface ConsentCheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: React.ReactNode;
  error?: string;
}

export const ConsentCheckbox = React.forwardRef<
  HTMLInputElement,
  ConsentCheckboxProps
>(({ id, label, error, className, ...props }, ref) => {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[8px] py-1.5 text-[13px] leading-[19px] text-[#525252]"
      >
        <input
          ref={ref}
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-[4px] border border-[#C7C2B8] accent-[#C94A16]"
          {...props}
        />
        <span>{label}</span>
      </label>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-[13px] font-medium leading-[18px] text-[#B91C1C]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
});
ConsentCheckbox.displayName = "ConsentCheckbox";
