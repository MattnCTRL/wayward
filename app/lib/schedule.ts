import type { Stop, Trip } from "@/app/types";

/** Add n days to an ISO yyyy-mm-dd date (UTC-safe, no Date.now dependence). */
export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return dt.toISOString().slice(0, 10);
}

export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Compute the arrival date for each stop.
 * Night 0 is spent at stop 0 on startDate; each subsequent OVERNIGHT stop is
 * one day later plus any extraNights spent at preceding stops. Via points get
 * the same date as the drive-day they belong to.
 */
export function computeDates(trip: Trip): Map<string, string> {
  const out = new Map<string, string>();
  const start = trip.settings?.startDate;
  if (!start) return out;
  let offset = 0;
  let first = true;
  for (const s of trip.stops) {
    if (s.kind === "via") {
      // via belongs to the day you drive it — same date as the upcoming night
      out.set(s.id, addDays(start, offset + 1));
      continue;
    }
    if (first) {
      first = false;
      out.set(s.id, start);
    } else {
      offset += 1;
      out.set(s.id, addDays(start, offset));
    }
    offset += s.extraNights || 0;
  }
  return out;
}

/** Human day/stop number for each stop, counting from 1 (vias excluded). */
export function computeDayNumbers(stops: Stop[]): Map<string, number> {
  const out = new Map<string, number>();
  let n = 1;
  for (const s of stops) {
    if (s.kind === "via") continue;
    out.set(s.id, n++);
  }
  return out;
}
