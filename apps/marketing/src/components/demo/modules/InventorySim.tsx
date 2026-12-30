"use client";

import { AlertTriangle, MinusCircle } from "lucide-react";
import { DEMO_RECIPE_PANEER_MAKHANI } from "@/data/demo-seed";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function InventorySim() {
  const inventory = useDemoStore((s) => s.inventory);
  const deductionCount = useDemoStore((s) => s.simulatedDeductionCount);
  const simulateRecipeDeduction = useDemoStore((s) => s.simulateRecipeDeduction);

  return (
    <div className="p-4 sm:p-5 space-y-5">
      <div className="flex flex-col gap-3 rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="roadmap">Roadmap · Phase 4 Preview</Badge>
            <span className="font-mono text-[11px] text-[#6B6B6B]">
              Simulated deductions: {deductionCount}
            </span>
          </div>
          <p className="text-[13px] text-[#525252]">
            Recipe preview (1× Paneer Makhani):{" "}
            {DEMO_RECIPE_PANEER_MAKHANI.map((r) => `${r.qty}${r.unit} ${r.name}`).join(" · ")}
          </p>
        </div>
        <Button variant="primary" size="md" className="shrink-0" onClick={simulateRecipeDeduction}>
          <MinusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Simulate 1 Order Deduction</span>
        </Button>
      </div>

      {/* Variance Alert */}
      <div className="flex items-start gap-2.5 rounded-[10px] border border-[#B45309]/30 bg-[#FEF3C7]/65 px-4 py-3 text-[13px] text-[#78350F]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          <strong>Theoretical vs. Actual Variance Alert:</strong> +3.2% Paneer variance detected in sample week (common indicator of over-portioning or trim loss).
        </p>
      </div>

      <div className="overflow-x-auto rounded-[12px] border border-[#E5E2DC] bg-white">
        <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#E5E2DC] bg-[#F3F1ED]">
              <th scope="col" className="px-4 py-2.5 font-semibold text-[#171717]">Staple Ingredient</th>
              <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">ABC</th>
              <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">Current</th>
              <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">Par Level</th>
              <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">Unit Cost</th>
              <th scope="col" className="px-3 py-2.5 font-semibold text-[#171717]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E2DC] tabular-nums">
            {inventory.map((item) => {
              const isLow = item.currentQty < item.parQty;
              return (
                <tr key={item.id}>
                  <th scope="row" className="px-4 py-3 font-semibold text-[#171717]">
                    {item.name}
                  </th>
                  <td className="px-3 py-3 font-mono font-bold text-[#525252]">
                    {item.abcClass}
                  </td>
                  <td
                    data-testid={`inv-qty-${item.id}`}
                    className="px-3 py-3 font-mono font-semibold text-[#171717]"
                  >
                    {item.currentQty.toLocaleString("en-IN")} {item.unit}
                  </td>
                  <td className="px-3 py-3 font-mono text-[#6B6B6B]">
                    {item.parQty.toLocaleString("en-IN")} {item.unit}
                  </td>
                  <td className="px-3 py-3 font-mono text-[#525252]">{item.unitCostLabel}</td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold",
                        isLow
                          ? "border-[#B91C1C]/30 bg-[#FEE2E2] text-[#7F1D1D]"
                          : "border-[#15803D]/30 bg-[#DCFCE7] text-[#14532D]",
                      )}
                    >
                      {isLow ? "LOW STOCK" : "HEALTHY"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
