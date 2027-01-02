"use client";

import * as React from "react";
import { CheckCircle2, Phone } from "lucide-react";
import config, { buildWhatsAppHref } from "@/config/restaurant-config";
import { PARTY_PACKAGES } from "@/data/parties";

const SLOTS = ["12:30 PM", "1:30 PM", "2:30 PM", "7:00 PM", "8:00 PM", "9:00 PM"] as const;

export function BookTableClient() {
  const [festivalPause, setFestivalPause] = React.useState(false);
  const [date, setDate] = React.useState("2026-12-31");
  const [slot, setSlot] = React.useState<string>("8:00 PM");
  const [guests, setGuests] = React.useState(4);
  const [zone, setZone] = React.useState(config.seatingZones[0]?.id ?? "ac-hall");
  const [occasion, setOccasion] = React.useState("family-dinner");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [ref, setRef] = React.useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter a sample guest name.");
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit sample mobile number.");
      return;
    }
    setRef(`DEMO-TBL-${guests}${slot.replace(/\D/g, "")}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E8DDD0] bg-[#F7F1E8] px-4 py-3 text-[13px]">
        <span className="font-medium text-[#1C1917]">
          Demo Feature Toggle: preview how the page handles peak festival hours (phone-only fallback pattern)
        </span>
        <button
          type="button"
          onClick={() => {
            setFestivalPause((v) => !v);
            setRef(null);
          }}
          className="min-h-[38px] rounded-[8px] border border-[#E8DDD0] bg-white px-3.5 text-[12px] font-bold text-[#1C1917] cursor-pointer"
        >
          {festivalPause ? "Resume Demo Slots" : "Preview Festival Pause"}
        </button>
      </div>

      {festivalPause ? (
        <div className="mx-auto max-w-[600px] rounded-[20px] border border-[#B45309]/35 bg-[#FEF3C7]/60 p-8 text-center space-y-4">
          <Phone className="mx-auto h-10 w-10 text-[#92400E]" aria-hidden="true" />
          <h2 className="font-heading text-[24px] font-extrabold text-[#1C1917]">
            Online table slots are paused for peak hours
          </h2>
          <p className="text-[15px] leading-[23px] text-[#57534E]">
            During festivals or Saturday rush, restaurants can pause online reservations and show a calm direct phone fallback:
          </p>
          <p className="font-mono text-[18px] font-bold text-[#95340F]">
            Call {config.contact.phoneDisplay}
          </p>
        </div>
      ) : ref ? (
        <div className="mx-auto max-w-[600px] rounded-[20px] border border-[#15803D]/35 bg-white p-8 text-center space-y-4">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#15803D]" aria-hidden="true" />
          <p className="font-mono text-[12px] font-bold uppercase text-[#95340F]">
            Demo Reservation Simulated · Not Sent to Any Restaurant
          </p>
          <h2 className="font-heading text-[26px] font-extrabold text-[#1C1917]">
            Table Request {ref}
          </h2>
          <p className="text-[14px] text-[#57534E]">
            {guests} guests · {date} at {slot} ·{" "}
            {config.seatingZones.find((z) => z.id === zone)?.name}
          </p>
          <button
            type="button"
            onClick={() => setRef(null)}
            className="min-h-[44px] rounded-[10px] bg-[#B84214] px-5 text-[14px] font-bold text-white cursor-pointer"
          >
            Modify Demo Request
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-[760px] rounded-[20px] border border-[#E8DDD0] bg-white p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="bk-date" className="text-[13px] font-semibold text-[#1C1917]">
                Date
              </label>
              <input
                id="bk-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 text-[14px]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bk-guests" className="text-[13px] font-semibold text-[#1C1917]">
                Party Size
              </label>
              <select
                id="bk-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 text-[14px] bg-white"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="bk-occasion" className="text-[13px] font-semibold text-[#1C1917]">
                Occasion
              </label>
              <select
                id="bk-occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 text-[14px] bg-white"
              >
                <option value="family-dinner">Casual Family Meal</option>
                {PARTY_PACKAGES.map((p) => (
                  <option key={p.slug} value={p.slug}>{p.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[13px] font-semibold text-[#1C1917]">Preferred Time Slot</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {SLOTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`min-h-[42px] rounded-[8px] border font-mono text-[12px] font-semibold cursor-pointer ${
                    slot === s
                      ? "border-[#B84214] bg-[#B84214] text-white"
                      : "border-[#E8DDD0] bg-[#FFFBF5] text-[#1C1917]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[13px] font-semibold text-[#1C1917]">Seating Preference</p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {config.seatingZones.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setZone(z.id)}
                  className={`rounded-[10px] border p-3 text-left cursor-pointer ${
                    zone === z.id
                      ? "border-2 border-[#B84214] bg-[#FFF0E6]"
                      : "border-[#E8DDD0] bg-[#FFFBF5]"
                  }`}
                >
                  <p className="font-heading text-[14px] font-bold text-[#1C1917]">{z.name}</p>
                  <p className="mt-0.5 text-[12px] text-[#57534E]">{z.capacity}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="bk-name" className="text-[13px] font-semibold text-[#1C1917]">
                Sample Name
              </label>
              <input
                id="bk-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amit Verma"
                className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 text-[14px]"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="bk-phone" className="text-[13px] font-semibold text-[#1C1917]">
                Sample Mobile (+91)
              </label>
              <input
                id="bk-phone"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="9876543210"
                className="min-h-[44px] w-full rounded-[8px] border border-[#E8DDD0] px-3 font-mono text-[14px]"
              />
            </div>
          </div>

          {error ? (
            <p role="alert" className="rounded-[8px] border border-[#B91C1C]/30 bg-[#FEE2E2] px-3 py-2 text-[13px] font-medium text-[#7F1D1D]">
              {error}
            </p>
          ) : null}

          {(() => {
            const waHref = buildWhatsAppHref(
              `Hi ${config.name}, I'd like to reserve a table for ${guests} guests on ${date} at ${slot} (${config.seatingZones.find((z) => z.id === zone)?.name ?? zone}).`,
            );
            return waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center rounded-[10px] border-2 border-[#15803D] bg-[#DCFCE7] text-[14px] font-bold text-[#14532D] hover:bg-[#BBF7D0]"
              >
                Send Booking Request via WhatsApp
              </a>
            ) : null;
          })()}

          <button
            type="submit"
            className="min-h-[50px] w-full rounded-[10px] bg-[#B84214] text-[15px] font-bold text-white hover:bg-[#95340F] cursor-pointer"
          >
            Simulate Table Reservation (Demo Only)
          </button>
        </form>
      )}
    </div>
  );
}
