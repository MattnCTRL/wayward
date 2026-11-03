import type { Trip, TripSettings } from "@/app/types";
import { DEFAULT_SETTINGS } from "@/app/types";
import { seedTrip } from "@/app/data/seed";

// v4: the Farr West → Franklin truck+trailer trip (gas, superchargers,
// winter conditions). Deliberately does NOT migrate v2/v3 — those hold the
// old Portland → Starbase van trip, which is over; loading v4 fresh seeds
// the new route. Old data stays untouched under its own keys.
const KEY = "wayward.trip.v4";

function normalize(parsed: Trip): Trip {
  // Old exports carry settings.dieselPrice; map it onto fuelPrice once.
  const raw = (parsed.settings || {}) as Partial<TripSettings> & { dieselPrice?: number };
  const settings: TripSettings = {
    ...DEFAULT_SETTINGS,
    ...raw,
    fuelPrice: raw.fuelPrice ?? raw.dieselPrice ?? DEFAULT_SETTINGS.fuelPrice,
  };
  delete (settings as { dieselPrice?: number }).dieselPrice;
  return {
    ...parsed,
    settings,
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
