import type { Stop } from "@/app/types";

/**
 * Live regional diesel prices from the U.S. EIA (Energy Information
 * Administration) open API. EIA publishes weekly On-Highway Diesel retail
 * prices by PADD region — not per-station, but real, current, and free.
 * A stop's US state maps to its PADD; the /api/diesel route fetches the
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

/** EIA v2 series IDs — Weekly Retail On-Highway Diesel, $/gal, by PADD. */
export const PADD_SERIES: Record<Padd, string> = {
  R10: "PET.EMD_EPD2D_PTE_R10_DPG.W",
  R20: "PET.EMD_EPD2D_PTE_R20_DPG.W",
  R30: "PET.EMD_EPD2D_PTE_R30_DPG.W",
  R40: "PET.EMD_EPD2D_PTE_R40_DPG.W",
  R50: "PET.EMD_EPD2D_PTE_R50_DPG.W",
};

/** Bundled recent regional DIESEL averages ($/gal). Semi-accurate baseline so
 *  fuel cost always has a sensible diesel number with zero API calls; a live
 *  value (EIA or a Serper search) overrides it when fetched. Diesel only —
 *  never regular gasoline. Refresh these periodically. */
export const PADD_BASELINE: Record<Padd, number> = {
  R10: 3.85, // East Coast
  R20: 3.7, // Midwest
  R30: 3.45, // Gulf Coast
  R40: 3.95, // Rocky Mountain
  R50: 4.75, // West Coast (California-weighted)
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

export type DieselQuote = {
  region: Padd;
  label: string;
  price: number;
  period: string; // week-ending ISO date, or a source label ("regional avg", "live")
  source?: "eia" | "serper" | "baseline";
};

/** Instant, no-API diesel quote from the bundled regional baseline. */
export function baselineQuote(region: Padd): DieselQuote {
  return {
    region,
    label: PADD_LABEL[region],
    price: PADD_BASELINE[region],
    period: "regional avg",
    source: "baseline",
  };
}

const CACHE_KEY = "wayward.diesel.v1";
const MAX_AGE_MS = 24 * 60 * 60 * 1000; // EIA updates weekly; refetch daily at most

type Cache = Record<string, { quote: DieselQuote; fetchedAt: number }>;

function readCache(): Cache {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(CACHE_KEY) || "{}") as Cache;
  } catch {
    return {};
  }
}

/**
 * Fetch the current regional diesel price via the /api/diesel route.
 * Cached per-region in localStorage for a day. Returns null on failure
 * (throws with the server message so the caller can show why).
 */
export async function loadDiesel(region: Padd): Promise<DieselQuote> {
  const cache = readCache();
  const hit = cache[region];
  if (hit && Date.now() - hit.fetchedAt < MAX_AGE_MS) return hit.quote;

  const res = await fetch(`/api/diesel?region=${region}`);
  const json = await res.json();
  if (!res.ok || json?.price == null) {
    throw new Error(json?.error || `diesel ${res.status}`);
  }
  const quote: DieselQuote = {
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
