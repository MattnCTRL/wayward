import type { Trip } from "@/app/types";
import { DEFAULT_SETTINGS } from "@/app/types";
import { seedTrip } from "@/app/data/seed";

// v3 adds: stop.kind/extraNights, trip.settings, trip.branchChoices.
// v2 data (post coordinate-fix) is migrated in place rather than discarded.
const KEY = "wayward.trip.v3";
const LEGACY_KEYS = ["wayward.trip.v2"];

function normalize(parsed: Trip): Trip {
  return {
    ...parsed,
    settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
    branchChoices: parsed.branchChoices || {},
    stops: parsed.stops.map((s) => ({
      kind: "overnight" as const,
      extraNights: 0,
      ...s,
    })),
  };
}

export function loadTrip(): Trip {
  if (typeof window === "undefined") return seedTrip();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Trip;
      if (parsed && Array.isArray(parsed.stops)) return normalize(parsed);
    }
    // migrate the newest legacy copy if present
    for (const lk of LEGACY_KEYS) {
      const legacy = window.localStorage.getItem(lk);
      if (!legacy) continue;
      const parsed = JSON.parse(legacy) as Trip;
      if (parsed && Array.isArray(parsed.stops)) {
        const migrated = normalize(parsed);
        window.localStorage.setItem(KEY, JSON.stringify(migrated));
        window.localStorage.removeItem(lk);
        return migrated;
      }
    }
    return seedTrip();
  } catch {
    return seedTrip();
  }
}

export function saveTrip(trip: Trip): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(trip));
  } catch {
    /* ignore quota / private mode errors */
  }
}

export function clearTrip(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "s-" + Math.floor(Math.random() * 1e9).toString(36);
}
