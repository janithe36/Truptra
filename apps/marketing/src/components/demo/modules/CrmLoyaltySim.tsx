"use client";

import * as React from "react";
import { Gift, MessageCircle } from "lucide-react";
import { calculateWhatsAppCampaignCost, formatInr } from "@/lib/money";
import { useDemoStore } from "@/components/demo/DemoStoreProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function CrmLoyaltySim() {
  const guests = useDemoStore((s) => s.crmGuests);
  const awardGuestPoints = useDemoStore((s) => s.awardGuestPoints);
  const redeemGuestReward = useDemoStore((s) => s.redeemGuestReward);

  const [selectedId, setSelectedId] = React.useState("g-aman");
  const [campaignCount, setCampaignCount] = React.useState(100);
  const selected = guests.find((g) => g.id === selectedId) ?? guests[0];
  const optedInCount = guests.filter((g) => g.consentStatus === "OPTED_IN").length;
  const waEstimate = calculateWhatsAppCampaignCost(campaignCount, "marketing", 18);

  const ringPct = selected ? Math.min(100, Math.round((selected.points / 200) * 100)) : 0;

  return (
    <div className="p-4 sm:p-5 space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Guest list with DPDP consent ledger */}
        <div className="space-y-3 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-[15px] font-bold text-[#171717]">
              100% Restaurant-Owned Guest Ledger (6 Samples)
            </h3>
            <Badge variant="planned">Planned · Phase 2</Badge>
          </div>

          <div className="space-y-2">
            {guests.map((g) => {
              const active = g.id === selected?.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedId(g.id)}
                  className={cn(
                    "w-full rounded-[10px] border p-3 text-left transition-colors cursor-pointer",
                    active
                      ? "border-[#C94A16] bg-[#FFF3ED]/75"
                      : "border-[#E5E2DC] bg-[#FAF9F7] hover:border-[#C7C2B8]",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-heading text-[14px] font-bold text-[#171717]">
                      {g.name}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold",
                        g.consentStatus === "OPTED_IN"
                          ? "border-[#15803D]/30 bg-[#DCFCE7] text-[#14532D]"
                          : g.consentStatus === "STOP_OPT_OUT"
                            ? "border-[#B91C1C]/30 bg-[#FEE2E2] text-[#7F1D1D]"
                            : "border-[#C7C2B8] bg-white text-[#525252]",
                      )}
                    >
                      {g.consentStatus === "OPTED_IN"
                        ? "OPTED-IN"
                        : g.consentStatus === "STOP_OPT_OUT"
                          ? "STOP OPT-OUT"
                          : "TRANSACTIONAL"}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap justify-between gap-2 text-[12px] text-[#525252] tabular-nums">
                    <span>
                      {g.visits} visits · Fav: {g.favoriteDish} · {formatInr(g.lifetimeSpendPaise, { showDecimals: false })}
                    </span>
                    <span className="font-mono font-semibold text-[#171717]">
                      {g.points} pts
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[#6B6B6B]">
                    DPDP Log: {g.consentTimestamp}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Guest Loyalty Card + WhatsApp Win-Back Rate Calc */}
        <div className="space-y-4 lg:col-span-5">
          {selected ? (
            <div className="rounded-[12px] border border-[#E5E2DC] bg-white p-4 space-y-4">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-[#C94A16] bg-[#FFF3ED] font-mono text-[13px] font-bold text-[#171717] tabular-nums"
                  style={{
                    borderColor: selected.points >= 200 ? "#15803D" : "#C94A16",
                  }}
                  aria-label={`${selected.points} of 200 points (${ringPct}%)`}
                >
                  {selected.points}/200
                </div>
                <div>
                  <p className="font-heading text-[16px] font-bold text-[#171717]">
                    {selected.name}
                  </p>
                  <p className="text-[12px] text-[#525252]">
                    {selected.points >= 200
                      ? "Reward unlocked: Free Mango Lassi!"
                      : `${200 - selected.points} more pts to Free Mango Lassi`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => awardGuestPoints(selected.id, 40)}
                >
                  +40 pts (Visit)
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  disabled={selected.points < 200}
                  onClick={() => redeemGuestReward(selected.id, 200)}
                >
                  <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Redeem Reward</span>
                </Button>
              </div>
            </div>
          ) : null}

          <div className="rounded-[12px] border border-[#E5E2DC] bg-[#FAF9F7] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-heading text-[14px] font-bold text-[#171717]">
                <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                WhatsApp Win-Back (Phase 3)
              </p>
            </div>
            <p className="text-[12px] text-[#525252]">
              Sent strictly to OPTED-IN guests ({optedInCount}/6 sample profiles eligible; STOP rows excluded). Meta India rate: ₹0.8631/msg + 18% GST.
            </p>
            <div className="flex gap-2">
              {[100, 250, 500].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setCampaignCount(cnt)}
                  className={cn(
                    "flex-1 min-h-[36px] rounded-[6px] border font-mono text-[12px] font-semibold cursor-pointer tabular-nums",
                    campaignCount === cnt
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#E5E2DC] bg-white text-[#525252]",
                  )}
                >
                  {cnt}
                </button>
              ))}
            </div>
            <dl className="space-y-1 rounded-[8px] border border-[#E5E2DC] bg-white p-3 text-[12px] tabular-nums">
              <div className="flex justify-between text-[#525252]">
                <dt>Ex-GST ({campaignCount} × ₹0.8631)</dt>
                <dd className="font-mono">{formatInr(waEstimate.subtotalPaise)}</dd>
              </div>
              <div className="flex justify-between text-[#525252]">
                <dt>18% GST</dt>
                <dd className="font-mono">{formatInr(waEstimate.gstPaise)}</dd>
              </div>
              <div className="flex justify-between border-t border-[#E5E2DC] pt-1 font-bold text-[#171717]">
                <dt>Exact Total Outlay</dt>
                <dd className="font-mono text-[#A93B0E]">{formatInr(waEstimate.totalPaise)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
