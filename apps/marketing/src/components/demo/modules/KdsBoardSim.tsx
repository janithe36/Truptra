"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import type { DemoStation } from "@/data/demo-seed";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { cn } from "@/lib/utils";

function formatSla(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function KdsBoardSim() {
  const tickets = useDemoStore((s) => s.kdsTickets);
  const menu = useDemoStore((s) => s.menu);
  const lastBumped = useDemoStore((s) => s.lastBumpedTicket);
  const advanceKdsTicket = useDemoStore((s) => s.advanceKdsTicket);
  const recallLastBumpedTicket = useDemoStore((s) => s.recallLastBumpedTicket);
  const toggleDish86 = useDemoStore((s) => s.toggleDish86);

  const [station, setStation] = React.useState<"ALL" | DemoStation>("ALL");
  const visible = tickets.filter(
    (t) => t.status !== "BUMPED" && (station === "ALL" || t.station === station),
  );

  return (
    <div
      data-theme="kds-dark"
      className="bg-[#0C0D10] p-4 sm:p-5 text-[#F5F5F7] space-y-5 min-h-[460px]"
    >
      {/* Station filter tabs + Recall */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="KDS stations">
          {(["ALL", "TANDOOR", "CURRY", "DRINKS"] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={station === s}
              onClick={() => setStation(s)}
              className={cn(
                "min-h-[44px] rounded-[8px] border px-3.5 font-mono text-[12px] font-bold cursor-pointer",
                station === s
                  ? "border-[#E8632B] bg-[#E8632B] text-[#0C0D10]"
                  : "border-[#2A2D35] bg-[#16181D] text-[#A1A6B3] hover:text-[#F5F5F7]",
              )}
            >
              {s}
            </button>
          ))}
        </div>

        {lastBumped ? (
          <button
            type="button"
            onClick={recallLastBumpedTicket}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#60A5FA]/40 bg-[#142038] px-3.5 font-mono text-[12px] font-bold text-[#93C5FD] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Recall {lastBumped.tableId} ({lastBumped.station}) · 10s</span>
          </button>
        ) : null}
      </div>

      {/* Tickets grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.length === 0 ? (
          <p className="col-span-full rounded-[12px] border border-[#2A2D35] bg-[#16181D] p-8 text-center text-[14px] text-[#A1A6B3]">
            All tickets cleared on {station} station.
          </p>
        ) : (
          visible.map((ticket) => {
            const slaTone =
              ticket.elapsedSeconds >= 600
                ? { cls: "bg-[#311517] text-[#FCA5A5] border-[#EF4444]/40", label: "OVERDUE" }
                : ticket.elapsedSeconds >= 300
                  ? { cls: "bg-[#2E220D] text-[#FCD34D] border-[#F59E0B]/40", label: "WATCH" }
                  : { cls: "bg-[#142E1E] text-[#86EFAC] border-[#22C55E]/40", label: "ON TIME" };

            const buttonLabel =
              ticket.status === "NEW"
                ? "Start Cooking"
                : ticket.status === "COOKING"
                  ? "Mark Ready"
                  : "Bump Ticket";

            return (
              <article
                key={ticket.id}
                data-testid={`kds-ticket-${ticket.id}`}
                className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#2A2D35] bg-[#16181D] p-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2D35] pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[15px] font-bold text-[#F5F5F7]">
                        {ticket.tableId}
                      </span>
                      <span className="rounded bg-[#1F222A] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#93C5FD]">
                        {ticket.station}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums",
                        slaTone.cls,
                      )}
                    >
                      {formatSla(ticket.elapsedSeconds)} · {slaTone.label}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {ticket.items.map((item, idx) => (
                      <li key={`${item.dishId}-${idx}`} className="space-y-1.5">
                        <p className="font-heading text-[20px] font-bold leading-[26px] text-[#F5F5F7]">
                          {item.quantity}× {item.name}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.modifiers.map((mod) => (
                            <span
                              key={mod}
                              className="rounded bg-[#FEF3C7] px-2 py-0.5 font-mono text-[11px] font-bold text-[#78350F]"
                            >
                              {mod}
                            </span>
                          ))}
                          {item.allergenTag ? (
                            <span className="rounded bg-[#FEE2E2] px-2 py-0.5 font-mono text-[11px] font-bold text-[#7F1D1D]">
                              {item.allergenTag}
                            </span>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 52px grease-friendly touch button */}
                <button
                  type="button"
                  onClick={() => advanceKdsTicket(ticket.id)}
                  className={cn(
                    "min-h-[52px] w-full rounded-[10px] text-[15px] font-bold transition-colors cursor-pointer",
                    ticket.status === "NEW"
                      ? "bg-[#E8632B] text-[#0C0D10] hover:bg-[#F27642]"
                      : ticket.status === "COOKING"
                        ? "bg-[#22C55E] text-[#0C0D10] hover:bg-[#4ADE80]"
                        : "bg-[#60A5FA] text-[#0C0D10] hover:bg-[#93C5FD]",
                  )}
                >
                  {buttonLabel}
                </button>
              </article>
            );
          })
        )}
      </div>

      {/* Live 86 Sold-Out sync bar */}
      <div className="rounded-[12px] border border-[#2A2D35] bg-[#16181D] p-4 space-y-2.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-[#A1A6B3]">
          86 Sold-Out Toggle (Disables Live in QR Ordering Tab)
        </p>
        <div className="flex flex-wrap gap-2">
          {menu.filter((m) => ["paneer-makhani", "garlic-naan", "mango-lassi", "kesar-rasmalai"].includes(m.id)).map((dish) => (
            <button
              key={dish.id}
              type="button"
              data-testid={`kds-86-${dish.id}`}
              aria-pressed={dish.soldOut}
              onClick={() => toggleDish86(dish.id)}
              className={cn(
                "min-h-[40px] rounded-[8px] border px-3 font-mono text-[12px] font-semibold cursor-pointer",
                dish.soldOut
                  ? "border-[#EF4444]/50 bg-[#311517] text-[#FCA5A5]"
                  : "border-[#2A2D35] bg-[#1F222A] text-[#86EFAC]",
              )}
            >
              {dish.name}: {dish.soldOut ? "86 SOLD OUT" : "AVAILABLE"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
