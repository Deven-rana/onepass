// src/app/venue/[id]/VenueDetailClient.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { VENUES } from "@/lib/mockData";
import { getUserId, getTodaysCheckinsForUser, createCheckin } from "@/lib/checkin";
import { v4 as uuidv4 } from "uuid";

/* ------------------ Time helpers ------------------ */

function formatHourLabel(d: Date) {
  const h = d.getHours();
  const m = d.getMinutes();
  const hour12 = h % 12 || 12;
  const mm = String(m).padStart(2, "0");
  const suffix = h < 12 ? "AM" : "PM";
  return `${hour12}:${mm} ${suffix}`;
}

/* ------------- Slot generation (no blackout) ------------- */

type Slot = { label: string; value: string; disabled: boolean; reason?: "past" };

function generateSlotsForDate(baseDate: Date, now: Date | null): Slot[] {
  const startHour = 6; // 6 AM
  const endHour = 22; // last slot starts at 21:00

  const slots: Slot[] = [];
  for (let h = startHour; h < endHour; h++) {
    const slotStart = new Date(baseDate);
    slotStart.setHours(h, 0, 0, 0);

    const label = formatHourLabel(slotStart);
    const past = now ? slotStart.getTime() <= now.getTime() : false;

    slots.push({
      label,
      value: slotStart.toISOString(),
      disabled: past,
      reason: past ? "past" : undefined,
    });
  }
  return slots;
}

/* ------------------ Page component ------------------ */

export default function VenueDetailClient({ id }: { id: string }) {
  const router = useRouter();
  const venue = useMemo(() => VENUES.find((v) => v.id === id), [id]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Day toggle: 0 = today, 1 = tomorrow
  const [dayOffset, setDayOffset] = useState<0 | 1>(0);

  const baseDate = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    if (dayOffset === 1) d.setDate(d.getDate() + 1);
    return d;
  }, [dayOffset]);

  const slots = useMemo(() => {
    if (!mounted) return [] as Slot[];
    const now = dayOffset === 0 ? new Date() : null;
    return generateSlotsForDate(baseDate, now);
  }, [mounted, baseDate, dayOffset]);

  const allDisabled = slots.length > 0 && slots.every((s) => s.disabled);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    setSelected(null); // reset when switching day
  }, [dayOffset]);

  if (!venue) {
    return (
      <main className="min-h-dvh bg-white p-6">
        <button onClick={() => router.back()} className="text-[#00C2C7]">
          &larr; Back
        </button>
        <h1 className="mt-4 font-bold text-xl">Venue not found</h1>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-white pb-20">
      <div className="mx-auto max-w-md">
        {/* Header image */}
        <div className="relative">
          {venue.image && (
            <img src={venue.image} alt={venue.name} className="w-full h-48 object-cover" />
          )}
          <button
            onClick={() => router.back()}
            className="absolute left-3 top-3 bg-white/90 rounded-full px-3 py-1 text-sm"
          >
            ← Back
          </button>
        </div>

        {/* Content */}
        <section className="px-4 py-4">
          <h1 className="text-xl font-extrabold">{venue.name}</h1>
          <div className="mt-1 flex items-center gap-3 text-sm text-gray-600">
            <span className="px-2 py-1 rounded-full bg-gray-100">{venue.types.join(", ")}</span>
            <span className="flex items-center gap-1">
              <span>⭐</span>
              {venue.rating.toFixed(1)}
            </span>
            <span className="flex items-center gap-1">
              <span>📍</span>
              {venue.distanceKm.toFixed(1)} km
            </span>
          </div>

          {venue.description && (
            <>
              <h2 className="mt-5 font-semibold">About Venue</h2>
              <p className="mt-2 text-sm text-gray-700">{venue.description}</p>
            </>
          )}

          {/* Day selector */}
          <div className="mt-6 flex gap-2">
            <button
              onClick={() => setDayOffset(0)}
              className={`rounded-2xl px-3 py-2 text-sm border ${
                dayOffset === 0
                  ? "bg-[#00C2C7] text-white border-[#00C2C7]"
                  : "border-gray-200 text-gray-700"
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setDayOffset(1)}
              className={`rounded-2xl px-3 py-2 text-sm border ${
                dayOffset === 1
                  ? "bg-[#00C2C7] text-white border-[#00C2C7]"
                  : "border-gray-200 text-gray-700"
              }`}
            >
              Tomorrow
            </button>
          </div>

          {/* Slot picker */}
          <h3 className="mt-4 font-semibold">
            Select a 1-hour slot ({dayOffset === 0 ? "Today" : "Tomorrow"})
          </h3>

          {!mounted ? (
            <div className="mt-3 flex gap-2">
              <div className="h-9 w-20 rounded-2xl bg-gray-100 animate-pulse" />
              <div className="h-9 w-20 rounded-2xl bg-gray-100 animate-pulse" />
              <div className="h-9 w-20 rounded-2xl bg-gray-100 animate-pulse" />
            </div>
          ) : (
            <>
              {/* Horizontally scrollable slots */}
              <div
                className="mt-3 w-full overflow-x-auto scroll-smooth"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {/* The inner row is wider than the container, so it must scroll */}
                <div className="flex w-max flex-nowrap gap-2 pr-4">
                  {slots.map((s) => (
                    <button
                      key={s.value}
                      disabled={s.disabled}
                      onClick={() => setSelected(s.value)}
                      title={s.reason === "past" ? "Past time" : ""}
                      className={[
                        "shrink-0 whitespace-nowrap rounded-2xl border px-3 py-2 text-sm",
                        s.disabled ? "opacity-40 cursor-not-allowed" : "",
                        selected === s.value
                          ? "bg-[#00C2C7] text-white border-[#00C2C7]"
                          : "border-gray-200 text-gray-700",
                      ].join(" ")}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {allDisabled && (
                <div className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
                  No available slots {dayOffset === 0 ? "today" : "for this day"}.
                  Try switching to {dayOffset === 0 ? "Tomorrow" : "Today"}.
                </div>
              )}
            </>
          )}

          <p className="mt-3 text-xs text-gray-500">
            Note: Valid for the selected day only. One check-in per day per user.
          </p>

          {/* Check-in */}
          <button
            disabled={!selected}
            className={`mt-5 w-full rounded-2xl py-3 font-semibold ${
              selected ? "bg-[#00C2C7] text-white" : "bg-gray-200 text-gray-500"
            }`}
            onClick={() => {
              const userId = getUserId();
              const selectedDate = new Date(selected!);

              // Enforce 1 per calendar day
              const alreadyToday = getTodaysCheckinsForUser(userId).some((c) => {
                const a = new Date(c.createdAt);
                return (
                  a.getFullYear() === selectedDate.getFullYear() &&
                  a.getMonth() === selectedDate.getMonth() &&
                  a.getDate() === selectedDate.getDate()
                );
              });
              if (alreadyToday) {
                alert("You’ve already checked in for that day. One check-in per day.");
                return;
              }

              const code = uuidv4();
              createCheckin({
                code,
                userId,
                venueId: venue.id,
                venueName: venue.name,
                slotISO: selected!,
                createdAt: new Date().toISOString(),
              });
              router.push(`/checkin/${code}`);
            }}
          >
            {selected ? `Check in for ${formatHourLabel(new Date(selected))}` : "Select a slot to check in"}
          </button>
        </section>
      </div>

      <BottomNav active="explore" />
    </main>
  );
}
