"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}

/** Accessible centered desktop modal / mobile bottom-sheet dialog (Radix Dialog). */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  tone = "light",
}: ModalProps) {
  const isDark = tone === "dark";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="truptra-overlay-enter fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]" />
        <DialogPrimitive.Content
          className={cn(
            "truptra-modal-enter fixed z-50 w-full max-h-[90vh] overflow-y-auto border shadow-lg focus:outline-none",
            "bottom-0 left-0 right-0 rounded-t-[20px] sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:max-w-[540px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[16px]",
            isDark
              ? "border-[#2A2D35] bg-[#16181D] text-[#F5F5F7]"
              : "border-[#E5E2DC] bg-white text-[#171717]",
            className,
          )}
        >
          <div
            className={cn(
              "sticky top-0 flex items-start justify-between gap-4 border-b px-5 py-4",
              isDark
                ? "border-[#2A2D35] bg-[#16181D]"
                : "border-[#E5E2DC] bg-white",
            )}
          >
            <div className="space-y-1">
              <DialogPrimitive.Title className="font-heading text-[19px] font-semibold leading-[26px] tracking-[-0.015em]">
                {title}
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description
                  className={cn(
                    "text-[14px] leading-[20px]",
                    isDark ? "text-[#A1A6B3]" : "text-[#525252]",
                  )}
                >
                  {description}
                </DialogPrimitive.Description>
              ) : null}
            </div>
            <DialogPrimitive.Close
              aria-label="Close dialog"
              className={cn(
                "inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[8px] border transition-colors cursor-pointer",
                isDark
                  ? "border-[#2A2D35] bg-[#1F222A] text-[#F5F5F7] hover:bg-[#2A2D35]"
                  : "border-[#E5E2DC] bg-[#F3F1ED] text-[#171717] hover:bg-[#E5E2DC]",
              )}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>
          <div className="p-5">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export interface ActionDrawerProps extends ModalProps {
  side?: "right" | "left";
}

/** Accessible slide-over Action Drawer (used by Floor Map tables & Mobile Nav). */
export function ActionDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  tone = "light",
  side = "right",
}: ActionDrawerProps) {
  const isDark = tone === "dark";

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="truptra-overlay-enter fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]" />
        <DialogPrimitive.Content
          className={cn(
            side === "right" ? "truptra-drawer-right" : "truptra-drawer-left",
            "fixed inset-y-0 z-50 flex w-full max-w-[400px] flex-col border shadow-xl focus:outline-none",
            side === "right" ? "right-0 border-l" : "left-0 border-r",
            isDark
              ? "border-[#2A2D35] bg-[#16181D] text-[#F5F5F7]"
              : "border-[#E5E2DC] bg-[#FAF9F7] text-[#171717]",
            className,
          )}
        >
          <div
            className={cn(
              "flex items-start justify-between gap-4 border-b px-5 py-4",
              isDark
                ? "border-[#2A2D35] bg-[#16181D]"
                : "border-[#E5E2DC] bg-white",
            )}
          >
            <div className="space-y-1">
              <DialogPrimitive.Title className="font-heading text-[18px] font-semibold leading-[24px] tracking-[-0.015em]">
                {title}
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description
                  className={cn(
                    "text-[13px] leading-[19px]",
                    isDark ? "text-[#A1A6B3]" : "text-[#525252]",
                  )}
                >
                  {description}
                </DialogPrimitive.Description>
              ) : null}
            </div>
            <DialogPrimitive.Close
              aria-label="Close drawer"
              className={cn(
                "inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[8px] border transition-colors cursor-pointer",
                isDark
                  ? "border-[#2A2D35] bg-[#1F222A] text-[#F5F5F7] hover:bg-[#2A2D35]"
                  : "border-[#E5E2DC] bg-[#F3F1ED] text-[#171717] hover:bg-[#E5E2DC]",
              )}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
