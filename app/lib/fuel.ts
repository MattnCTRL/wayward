import type { Stop } from "@/app/types";

/**
 * Live regional REGULAR GASOLINE prices from the U.S. EIA (Energy Information
 * Administration) open API. EIA publishes weekly retail regular-gasoline
 * prices by PADD region — not per-station, but real, current, and free.
 * A stop's US state maps to its PADD; the /api/fuel route fetches the
 * matching EIA series (keeping the free API key server-side).
 */

export type Padd = "R10" | "R20" | "R30" | "R40" | "R50";

export const PADD_LABEL: Record<Padd, string> = {
  R10: "East Coast",
  R20: "Midwest",
  R30: "Gulf Coast",
  R40: "Rocky Mountain",
  R50: "West Coast",
};

/** EIA v2 series IDs — Weekly Retail Regular Gasoline, $/gal, by PADD. */
export const PADD_SERIES: Record<Padd, string> = {
  R10: "PET.EMM_EPMR_PTE_R10_DPG.W",
  R20: "PET.EMM_EPMR_PTE_R20_DPG.W",
  R30: "PET.EMM_EPMR_PTE_R30_DPG.W",
  R40: "PET.EMM_EPMR_PTE_R40_DPG.W",
  R50: "PET.EMM_EPMR_PTE_R50_DPG.W",
};

/** Bundled recent regional REGULAR GAS averages ($/gal). Semi-accurate baseline
 *  so fuel cost always has a sensible number with zero API calls; a live value
 *  (EIA or a Serper search) overrides it when fetched. Regular gasoline only.
 *  Refresh these periodically. */
export const PADD_BASELINE: Record<Padd, number> = {
  // AAA regular averages, 2026-11-03 (national $4.15)
  R10: 4.1, // East Coast
  R20: 4.05, // Midwest (NE 4.15 / MO 3.82 / IL 4.68 / KY 3.88 / TN 3.71)
  R30: 3.7, // Gulf Coast
  R40: 4.35, // Rocky Mountain (UT 4.54 / WY 4.32)
  R50: 4.9, // West Coast (California-weighted)
};

const STATE_PADD: Record<string, Padd> = {
  // PADD 1 — East Coast
  CT: "R10", ME: "R10", MA: "R10", NH: "R10", RI: "R10", VT: "R10",
  DE: "R10", DC: "R10", MD: "R10", NJ: "R10", NY: "R10", PA: "R10",
  FL: "R10", GA: "R10", NC: "R10", SC: "R10", VA: "R10", WV: "R10",
  // PADD 2 — Midwest
  IL: "R20", IN: "R20", IA: "R20", KS: "R20", KY: "R20", MI: "R20",
  MN: "R20", MO: "R20", NE: "R20", ND: "R20", SD: "R20", OH: "R20",
  OK: "R20", TN: "R20", WI: "R20",
  // PADD 3 — Gulf Coast
  AL: "R30", AR: "R30", LA: "R30", MS: "R30", NM: "R30", TX: "R30",
  // PADD 4 — Rocky Mountain
  CO: "R40", ID: "R40", MT: "R40", UT: "R40", WY: "R40",
  // PADD 5 — West Coast
  AK: "R50", AZ: "R50", CA: "R50", HI: "R50", NV: "R50", OR: "R50", WA: "R50",
};

export function paddForState(state: string): Padd | null {
  return STATE_PADD[state.trim().toUpperCase()] ?? null;
}

/** Unique PADD regions the trip passes through, in travel order. */
export function paddsInTrip(stops: Stop[]): Padd[] {
  const seen = new Set<Padd>();
  const out: Padd[] = [];
  for (const s of stops) {
    if (s.kind === "via") continue;
    const p = paddForState(s.state);
    if (p && !seen.has(p)) {
      seen.add(p);
      out.push(p);
    }
  }
  return out;
}

/** The PADD region covering the most overnight stops (route's "home" price). */
export function dominantPadd(stops: Stop[]): Padd | null {
  const counts = new Map<Padd, number>();
  for (const s of stops) {
    if (s.kind === "via") continue;
    const p = paddForState(s.state);
    if (p) counts.set(p, (counts.get(p) ?? 0) + 1);
  }
  let best: Padd | null = null;
  let max = 0;
  for (const [p, n] of counts) {
    if (n > max) {
      max = n;
      best = p;
    }
  }
  return best;
}

export type FuelQuote = {
  region: Padd;
  label: string;
  price: number;
  period: string; // week-ending ISO date, or a source label ("regional avg", "live")
  source?: "eia" | "serper" | "baseline";
};

/** Instant, no-API gas quote from the bundled regional baseline. */
export function baselineQuote(region: Padd): FuelQuote {
  return {
    region,
    label: PADD_LABEL[region],
    price: PADD_BASELINE[region],
    period: "regional avg",
    source: "baseline",
  };
}

const CACHE_KEY = "wayward.gas.v1";
const MAX_AGE_MS = 24 * 60 * 60 * 1000; // EIA updates weekly; refetch daily at most

type Cache = Record<string, { quote: FuelQuote; fetchedAt: number }>;

function readCache(): Cache {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(CACHE_KEY) || "{}") as Cache;
  } catch {
    return {};
  }
}

/**
 * Fetch the current regional regular-gas price via the /api/fuel route.
 * Cached per-region in localStorage for a day. Throws with the server
 * message on failure so the caller can show why.
 */
export async function loadFuel(region: Padd): Promise<FuelQuote> {
  const cache = readCache();
  const hit = cache[region];
  if (hit && Date.now() - hit.fetchedAt < MAX_AGE_MS) return hit.quote;

  const res = await fetch(`/api/fuel?region=${region}`);
  const json = await res.json();
  if (!res.ok || json?.price == null) {
    throw new Error(json?.error || `fuel ${res.status}`);
  }
  const quote: FuelQuote = {
    region,
    label: PADD_LABEL[region],
    price: json.price,
    period: json.period,
    source: json.source,
  };

  if (typeof window !== "undefined") {
    try {
      cache[region] = { quote, fetchedAt: Date.now() };
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      /* ignore quota */
    }
  }
  return quote;
}
