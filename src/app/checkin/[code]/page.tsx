"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { findCheckinByCode } from "@/lib/checkin";
import { QRCodeSVG } from "qrcode.react"; // ✅ named export
import BottomNav from "@/components/BottomNav";

// deterministic time label to avoid hydration issues
function formatHourLabel(d: Date) {
  const h = d.getHours();
  const m = d.getMinutes();
  const hour12 = h % 12 || 12;
  const mm = String(m).padStart(2, "0");
  const suffix = h < 12 ? "AM" : "PM";
  return `${hour12}:${mm} ${suffix}`;
}

export default function CheckinPage({ params }: { params: { code: string } }) {
  const router = useRouter();
  const { code } = params;

  // render after mount to avoid any SSR/client mismatch on local time
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const checkin = useMemo(() => {
    if (!mounted) return undefined;
    return findCheckinByCode(code);
  }, [mounted, code]);

  if (!mounted) {
    return (
      <main className="min-h-dvh bg-white p-6">
        <div className="h-8 w-32 bg-gray-100 animate-pulse rounded" />
      </main>
    );
  }

  if (!checkin) {
    return (
      <main className="min-h-dvh bg-white p-6">
        <button onClick={() => router.back()} className="text-[#00C2C7]">&larr; Back</button>
        <h1 className="mt-4 font-bold text-xl">Check-in not found</h1>
      </main>
    );
  }

  const slotLabel = formatHourLabel(new Date(checkin.slotISO));

  return (
    <main className="min-h-dvh bg-white pb-20">
      <div className="mx-auto max-w-md px-4 py-6">
        <button onClick={() => router.push("/explore")} className="text-[#00C2C7]">&larr; Back to Explore</button>

        <h1 className="mt-4 text-2xl font-extrabold">Show this QR at the venue</h1>
        <p className="mt-1 text-sm text-gray-600">
          Valid for today only. One check-in per day.
        </p>

        <div className="mt-6 flex flex-col items-center">
          <div className="p-4 border rounded-2xl">
            {/* ✅ Use QRCodeSVG */}
            <QRCodeSVG value={checkin.code} size={200} />
          </div>
          <div className="mt-4 text-center">
            <div className="font-semibold">{checkin.venueName}</div>
            <div className="text-sm text-gray-600">Slot: {slotLabel}</div>
            <div className="text-xs text-gray-500">Code: {checkin.code.slice(0, 8)}…</div>
          </div>
        </div>

        <button
          className="mt-8 w-full rounded-2xl py-3 font-semibold bg-[#00C2C7] text-white"
          onClick={() => router.push("/explore")}
        >
          Back to Explore
        </button>
      </div>

      <BottomNav active="explore" />
    </main>
  );
}
