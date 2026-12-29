"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqAccordionProps {
  items: readonly FaqItem[];
  defaultValue?: string;
  className?: string;
}

export function FaqAccordion({
  items,
  defaultValue,
  className,
}: FaqAccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn(
        "divide-y divide-[#E5E2DC] rounded-[12px] border border-[#E5E2DC] bg-white",
        className,
      )}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.id} value={item.id} className="group">
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-[16px] sm:text-[17px] font-semibold leading-[24px] tracking-[-0.01em] text-[#171717] transition-colors hover:bg-[#FAF9F7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C94A16]">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5E2DC] bg-[#F3F1ED] text-[#171717] transition-transform duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:border-[#C94A16] group-data-[state=open]:bg-[#FFF3ED] group-data-[state=open]:text-[#C94A16]"
              >
                <Plus className="h-4 w-4" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden px-5 pb-5 text-[15px] leading-[24px] text-[#525252]">
            {item.answer}
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
