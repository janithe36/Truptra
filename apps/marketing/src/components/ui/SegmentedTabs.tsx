"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export interface SegmentedTabItem {
  value: string;
  label: string;
  badge?: string;
  icon?: React.ReactNode;
}

export interface SegmentedTabsProps {
  items: readonly SegmentedTabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel: string;
  listClassName?: string;
  variant?: "stone" | "surface" | "dark";
  children: React.ReactNode;
  className?: string;
}

export function SegmentedTabs({
  items,
  value,
  defaultValue,
  onValueChange,
  ariaLabel,
  listClassName,
  variant = "stone",
  children,
  className,
}: SegmentedTabsProps) {
  const isDark = variant === "dark";

  return (
    <TabsPrimitive.Root
      value={value}
      defaultValue={defaultValue ?? items[0]?.value}
      onValueChange={onValueChange}
      className={cn("w-full", className)}
    >
      <div className="relative w-full">
        <TabsPrimitive.List
          aria-label={ariaLabel}
          className={cn(
            "no-scrollbar flex w-full snap-x snap-mandatory items-center gap-1.5 overflow-x-auto rounded-[12px] border p-1.5",
            isDark
              ? "border-[#2A2D35] bg-[#16181D]"
              : variant === "surface"
                ? "border-[#E5E2DC] bg-white"
                : "border-[#E5E2DC] bg-[#F3F1ED]",
            listClassName,
          )}
        >
          {items.map((item) => (
            <TabsPrimitive.Trigger
              key={item.value}
              value={item.value}
              className={cn(
                "inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-[8px] px-3.5 text-[13px] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A16]",
                isDark
                  ? "text-[#A1A6B3] hover:bg-[#1F222A] hover:text-[#F5F5F7] data-[state=active]:bg-[#E8632B] data-[state=active]:text-[#0C0D10]"
                  : "text-[#525252] hover:bg-white/70 hover:text-[#171717] data-[state=active]:bg-[#171717] data-[state=active]:text-white",
              )}
            >
              {item.icon ? (
                <span className="shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}
              <span>{item.label}</span>
              {item.badge ? (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none",
                    isDark
                      ? "bg-[#2A2D35] text-[#F5F5F7] data-[state=active]:bg-black/20"
                      : "bg-[#E5E2DC] text-[#171717] [[data-state=active]_&]:bg-white/20 [[data-state=active]_&]:text-white",
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
      </div>
      {children}
    </TabsPrimitive.Root>
  );
}

export const SegmentedTabContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94A16]",
      className,
    )}
    {...props}
  />
));
SegmentedTabContent.displayName = "SegmentedTabContent";
