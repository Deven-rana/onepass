// src/lib/checkin.ts
export type Checkin = {
  code: string;        // unique token shown in QR
  userId: string;      // demo user id
  venueId: string;
  venueName: string;
  slotISO: string;     // slot start time ISO (today)
  createdAt: string;   // ISO
  validatedAt?: string;
};

const KEY = "onepass_checkins";
const USER_KEY = "onepass_uid";

/** Get or create a stable pseudo user id (client-side only) */
export function getUserId() {
  if (typeof window === "undefined") return "server";
  let id = localStorage.getItem(USER_KEY);
  if (!id) {
    id = (globalThis.crypto?.randomUUID?.() ?? String(Math.random())).toString();
    localStorage.setItem(USER_KEY, id);
  }
  return id;
}

function loadAll(): Checkin[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try { return JSON.parse(raw) as Checkin[]; } catch { return []; }
}

function saveAll(list: Checkin[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
}

/** Same calendar day? */
export function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() &&
         a.getMonth() === b.getMonth() &&
         a.getDate() === b.getDate();
}

/** Create a new check-in record */
export function createCheckin(rec: Checkin) {
  const all = loadAll();
  all.push(rec);
  saveAll(all);
  return rec;
}

/** Find by code */
export function findCheckinByCode(code: string) {
  return loadAll().find(c => c.code === code);
}

/** Mark a check-in as validated (partner flow) */
export function validateCheckin(code: string) {
  const all = loadAll();
  const idx = all.findIndex(c => c.code === code);
  if (idx >= 0) {
    all[idx].validatedAt = new Date().toISOString();
    saveAll(all);
    return all[idx];
  }
  return undefined;
}

/** Delete/cancel a check-in by code */
export function cancelCheckin(code: string) {
  const all = loadAll();
  const next = all.filter(c => c.code !== code);
  saveAll(next);
}

/** All check-ins for today (any user) */
export function getTodaysAllCheckins() {
  const today = new Date();
  return loadAll().filter(c => sameDay(new Date(c.createdAt), today));
}

/** Today’s check-ins for this user */
export function getTodaysCheckinsForUser(userId: string) {
  const today = new Date();
  return loadAll().filter(
    c => c.userId === userId && sameDay(new Date(c.createdAt), today)
  );
}

/** All user check-ins (history) */
export function getAllCheckinsForUser(userId: string) {
  return loadAll().filter(c => c.userId === userId);
}

/** Pending = today’s check-ins not validated yet and not expired (slot end in future) */
export function getUserPendingCheckinsForToday(userId: string) {
  const now = new Date();
  return getTodaysCheckinsForUser(userId).filter(c => {
    if (c.validatedAt) return false; // already used
    const start = new Date(c.slotISO);
    const end = new Date(start);
    end.setHours(end.getHours() + 1);
    return end.getTime() > now.getTime(); // still upcoming/ongoing
  });
}

/** Optional cleanup for expired unvalidated check-ins (after slot end) */
export function cleanupExpiredForToday(userId: string) {
  const all = loadAll();
  const now = new Date();
  const next = all.filter(c => {
    if (c.userId !== userId) return true;
    if (!sameDay(new Date(c.createdAt), now)) return true;
    if (c.validatedAt) return true;
    // drop expired
    const start = new Date(c.slotISO);
    const end = new Date(start);
    end.setHours(end.getHours() + 1);
    return end.getTime() > now.getTime();
  });
  saveAll(next);
}
