import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] font-sans font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A16] cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#C94A16] text-white hover:bg-[#A93B0E] border border-transparent",
        secondary:
          "bg-[#171717] text-white hover:bg-[#2C2C2C] border border-transparent",
        outline:
          "bg-white text-[#171717] border border-[#C7C2B8] hover:bg-[#F3F1ED] hover:border-[#171717]/40",
        ghost:
          "bg-transparent text-[#171717] border border-transparent hover:bg-[#F3F1ED]",
        whatsapp:
          "bg-[#15803D] text-white hover:bg-[#116932] border border-transparent",
        "dark-outline":
          "bg-transparent text-[#F5F5F7] border border-[#3D4250] hover:bg-[#1F222A]",
      },
      size: {
        sm: "min-h-[36px] px-3 text-[13px] leading-none",
        md: "min-h-[44px] px-4 text-[14px] leading-none",
        lg: "min-h-[52px] px-6 text-[15px] leading-none",
        icon: "h-[44px] w-[44px] p-0 shrink-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    if (asChild) {
      return (
        <Slot
          ref={ref}
          className={cn(buttonVariants({ variant, size }), className)}
          aria-busy={loading || undefined}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
        ) : null}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export { buttonVariants };
