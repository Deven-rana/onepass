"use client";

import { useEffect, useMemo, useState } from "react";
import { getTodaysAllCheckins, validateCheckin } from "@/lib/checkin";

export default function PartnerValidatorPage() {
  const [loaded, setLoaded] = useState(false);
  const [code, setCode] = useState("");
  const [validated, setValidated] = useState<string | null>(null);

  useEffect(() => setLoaded(true), []);

  const todays = useMemo(() => (loaded ? getTodaysAllCheckins() : []), [loaded]);

  return (
    <main className="min-h-dvh bg-white p-4">
      <h1 className="text-xl font-extrabold">Partner Validator</h1>

      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 rounded-2xl border border-gray-200 px-3 py-2"
          placeholder="Enter code (or scan QR that fills code)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button
          className="rounded-2xl px-4 py-2 bg-[#00C2C7] text-white font-semibold"
          onClick={() => {
            const res = validateCheckin(code.trim());
            setValidated(res ? res.code : "INVALID");
          }}
        >
          Validate
        </button>
      </div>

      {validated && (
        <div className="mt-3 text-sm">
          {validated === "INVALID" ? (
            <span className="text-red-600">Invalid code.</span>
          ) : (
            <span className="text-green-700">Check-in marked as validated.</span>
          )}
        </div>
      )}

      <h2 className="mt-6 font-semibold">Today’s Check-ins</h2>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-sm border border-gray-100">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-2 border-b">Venue</th>
              <th className="text-left p-2 border-b">Slot</th>
              <th className="text-left p-2 border-b">Code</th>
              <th className="text-left p-2 border-b">Validated</th>
            </tr>
          </thead>
          <tbody>
            {todays.map((c) => {
              const slotLabel = new Date(c.slotISO).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
              return (
                <tr key={c.code} className="border-b">
                  <td className="p-2">{c.venueName}</td>
                  <td className="p-2">{slotLabel}</td>
                  <td className="p-2">{c.code.slice(0, 8)}…</td>
                  <td className="p-2">{c.validatedAt ? "Yes" : "No"}</td>
                </tr>
              );
            })}
            {todays.length === 0 && (
              <tr>
                <td className="p-2 text-gray-500" colSpan={4}>No check-ins yet today.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
