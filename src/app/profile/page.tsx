// src/app/profile/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import {
  getUserId,
  getUserPendingCheckinsForToday,
  getAllCheckinsForUser,
  sameDay,
  cancelCheckin,
  cleanupExpiredForToday,
} from "@/lib/checkin";

// Deterministic hour label (same casing everywhere)
function formatHourLabel(d: Date) {
  const h = d.getHours();
  const m = d.getMinutes();
  const hour12 = h % 12 || 12;
  const mm = String(m).padStart(2, "0");
  const suffix = h < 12 ? "AM" : "PM";
  return `${hour12}:${mm} ${suffix}`;
}

function formatHourLabelForDisplay(iso: string) {
  return formatHourLabel(new Date(iso));
}

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const [refresh, setRefresh] = useState(0); // trigger re-render after cancel/cleanup
  useEffect(() => setMounted(true), []);

  const userId = useMemo(() => (mounted ? getUserId() : "server"), [mounted]);

  // Optional cleanup: drop expired, unvalidated check-ins for today
  useEffect(() => {
    if (!mounted) return;
    cleanupExpiredForToday(userId);
    setRefresh((n) => n + 1);
  }, [mounted, userId]);

  const pendingToday = useMemo(
    () => (mounted ? getUserPendingCheckinsForToday(userId) : []),
    [mounted, userId, refresh]
  );

  // RECENT: past check-ins only
  // - Exclude today's unvalidated (pending) because they're shown above
  // - Include validated (used) check-ins, even if today
  const history = useMemo(() => {
    if (!mounted) return [];
    const today = new Date();
    const all = getAllCheckinsForUser(userId)
      // exclude pending today
      .filter((c) => !(sameDay(new Date(c.createdAt), today) && !c.validatedAt))
      // sort newest first
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    return all.slice(0, 10);
  }, [mounted, userId, refresh]);

  return (
    <main className="min-h-dvh bg-white pb-20">
      <div className="mx-auto max-w-md px-4 py-5">
        <h1 className="text-2xl font-extrabold">Your Pass</h1>
        <p className="text-sm text-gray-600">
          View your booked slots and recent check-ins.
        </p>

        {/* Pending for today */}
        <section className="mt-6">
          <h2 className="font-semibold">Today’s booking</h2>
          {pendingToday.length === 0 ? (
            <div className="mt-3 text-sm text-gray-600">
              You don’t have any active booking today.
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              {pendingToday.map((c) => {
                const slot = formatHourLabelForDisplay(c.slotISO);
                return (
                  <div
                    key={c.code}
                    className="rounded-2xl border border-gray-200 p-4 bg-white"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold">{c.venueName}</div>
                        <div className="text-sm text-gray-600">Slot: {slot}</div>
                        <div className="text-xs text-gray-500">
                          Code: {c.code.slice(0, 8)}…
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <Link
                        href={`/checkin/${c.code}`}
                        className="text-center rounded-2xl py-2 font-semibold bg-[#00C2C7] text-white"
                      >
                        Show QR
                      </Link>
                      <button
                        className="rounded-2xl border border-gray-300 py-2 font-semibold"
                        onClick={() => {
                          if (
                            confirm(
                              "Cancel this booking? You can book another slot after cancel."
                            )
                          ) {
                            cancelCheckin(c.code);
                            setRefresh((n) => n + 1);
                          }
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* History */}
        <section className="mt-8">
          <h2 className="font-semibold">Recent check-ins</h2>
          {history.length === 0 ? (
            <div className="mt-3 text-sm text-gray-600">No history yet.</div>
          ) : (
            <div className="mt-3 space-y-2">
              {history.map((c) => {
                const day = new Date(c.createdAt);
                const today = new Date();
                const dayLabel = sameDay(day, today)
                  ? "Today"
                  : day.toLocaleDateString();
                const slot = formatHourLabelForDisplay(c.slotISO);
                const status = c.validatedAt ? "Validated" : "Pending";
                return (
                  <div
                    key={c.code}
                    className="rounded-2xl border border-gray-200 p-3 text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{c.venueName}</div>
                      <span
                        className={`rounded-full px-2 py-1 text-xs ${
                          c.validatedAt
                            ? "bg-green-50 text-green-700"
                            : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                    <div className="mt-1 text-gray-600">
                      {dayLabel} • Slot {slot}
                    </div>
                    {/* If it's pending but not today (e.g., old pending due to clock change), allow opening QR */}
                    {!c.validatedAt && !sameDay(day, today) && (
                      <div className="mt-2">
                        <Link
                          href={`/checkin/${c.code}`}
                          className="inline-block rounded-2xl bg-[#00C2C7] text-white font-semibold px-3 py-2"
                        >
                          Open QR
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <BottomNav active="profile" />
    </main>
  );
}
