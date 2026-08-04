import type { LegData, ProfilePoint } from "@/app/types";
import { decodePolyline, resampleLine } from "@/app/lib/geo";

const OSRM = "https://router.project-osrm.org/route/v1/driving";
const ELEV = "https://api.open-meteo.com/v1/elevation";
const CACHE_KEY = "wayward.legs.v1";

/** Persisted per-leg cache entry (geometry kept as the encoded polyline). */
type CachedLeg = {
  poly: string;
  distanceMi: number;
  durationH: number;
  ascentFt: number | null;
  descentFt: number | null;
  maxGradePct: number | null;
  profile: ProfilePoint[] | null;
};

type CacheMap = Record<string, CachedLeg>;

export function legKey(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): string {
  const r = (x: number) => x.toFixed(4);
  return `${r(a.lat)},${r(a.lon)}|${r(b.lat)},${r(b.lon)}`;
}

function readCache(): CacheMap {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

let cache: CacheMap | null = null;
function getCache(): CacheMap {
  if (!cache) cache = readCache();
  return cache;
}

function persistCache() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(getCache()));
  } catch {
    // Quota exceeded — drop the oldest half and retry once.
    try {
      const c = getCache();
      const keys = Object.keys(c);
      for (const k of keys.slice(0, Math.ceil(keys.length / 2))) delete c[k];
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(c));
    } catch {
      /* give up quietly */
    }
  }
}

function toLegData(c: CachedLeg): LegData {
  return {
    geometry: decodePolyline(c.poly),
    distanceMi: c.distanceMi,
    durationH: c.durationH,
    ascentFt: c.ascentFt,
    descentFt: c.descentFt,
    maxGradePct: c.maxGradePct,
    profile: c.profile,
  };
}

export function getCachedLeg(key: string): LegData | null {
  const c = getCache()[key];
  return c ? toLegData(c) : null;
}

/* ------------------------- elevation computation ------------------------- */

function computeElevationStats(
  samples: [number, number, number][], // lat, lon, cumMi
  elevationsM: number[],
): Pick<CachedLeg, "ascentFt" | "descentFt" | "maxGradePct" | "profile"> {
  const M_TO_FT = 3.28084;
  // 3-point smoothing: simplified route geometry can drop samples onto canyon
  // walls beside the road, producing phantom grade spikes.
  const smoothed = elevationsM.map((_, i) => {
    const a = elevationsM[Math.max(i - 1, 0)];
    const b = elevationsM[i];
    const c = elevationsM[Math.min(i + 1, elevationsM.length - 1)];
    return (a + b + c) / 3;
  });
  const profile: ProfilePoint[] = samples.map((s, i) => ({
    mi: +s[2].toFixed(2),
    ft: Math.round((smoothed[i] ?? 0) * M_TO_FT),
  }));
  let ascent = 0;
  let descent = 0;
  for (let i = 1; i < profile.length; i++) {
    const dFt = profile[i].ft - profile[i - 1].ft;
    if (dFt > 0) ascent += dFt;
    else descent -= dFt;
  }
  // Max SUSTAINED grade: net change over a ~2-mile rolling window. This is
  // what a loaded T1N actually feels on a climb, and it ignores single-sample
  // noise entirely.
  const WINDOW_MI = 2;
  let maxGrade = 0;
  let j = 0;
  for (let i = 0; i < profile.length; i++) {
    while (profile[i].mi - profile[j].mi > WINDOW_MI) j++;
    if (i > j) {
      const dMi = profile[i].mi - profile[j].mi;
      if (dMi >= 0.75) {
        const grade =
          (Math.abs(profile[i].ft - profile[j].ft) / (dMi * 5280)) * 100;
        if (grade > maxGrade) maxGrade = grade;
      }
    }
  }
  return {
    ascentFt: Math.round(ascent),
    descentFt: Math.round(descent),
    maxGradePct: +maxGrade.toFixed(1),
    profile,
  };
}

/* ------------------------------ fetch layer ------------------------------ */

async function fetchRoute(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): Promise<CachedLeg> {
  const url = `${OSRM}/${a.lon},${a.lat};${b.lon},${b.lat}?overview=simplified&geometries=polyline&alternatives=false&steps=false`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`OSRM ${res.status}`);
  const json = await res.json();
  if (json.code !== "Ok" || !json.routes?.[0]) throw new Error("no route");
  const r = json.routes[0];
  return {
    poly: r.geometry as string,
    distanceMi: +(r.distance / 1609.34).toFixed(1),
    durationH: +(r.duration / 3600).toFixed(2),
    ascentFt: null,
    descentFt: null,
    maxGradePct: null,
    profile: null,
  };
}

async function fetchElevation(entry: CachedLeg): Promise<void> {
  const line = decodePolyline(entry.poly);
  // ≤75 samples keeps us inside Open-Meteo's 100-coord limit per call
  const samples = resampleLine(line, Math.min(75, Math.max(line.length, 2)));
  const lats = samples.map((s) => s[0].toFixed(4)).join(",");
  const lons = samples.map((s) => s[1].toFixed(4)).join(",");
  const res = await fetch(`${ELEV}?latitude=${lats}&longitude=${lons}`);
  if (!res.ok) throw new Error(`elevation ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json.elevation)) throw new Error("bad elevation payload");
  Object.assign(entry, computeElevationStats(samples, json.elevation));
}

/* --------------------------- polite fetch queue -------------------------- */

let queue: Promise<void> = Promise.resolve();
const GAP_MS = 250; // be polite to the public OSRM demo server

/**
 * Fetch (or return cached) leg data between two points. Requests are
 * serialized with a small gap. Elevation failures degrade gracefully —
 * the route still returns, stats stay null and retry next session.
 */
export function loadLeg(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): Promise<LegData | null> {
  const key = legKey(a, b);
  const hit = getCache()[key];
  if (hit && hit.profile) return Promise.resolve(toLegData(hit));

  const run = queue.then(async () => {
    try {
      let entry = getCache()[key];
      if (!entry) {
        entry = await fetchRoute(a, b);
        getCache()[key] = entry;
        persistCache();
        await new Promise((r) => setTimeout(r, GAP_MS));
      }
      if (!entry.profile) {
        try {
          await fetchElevation(entry);
          persistCache();
        } catch {
          /* keep route without elevation; retried on next load */
        }
        await new Promise((r) => setTimeout(r, GAP_MS));
      }
      return toLegData(entry);
    } catch {
      return null;
    }
  });
  // keep the chain alive regardless of individual failures
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function clearLegCache(): void {
  cache = {};
  if (typeof window !== "undefined") window.localStorage.removeItem(CACHE_KEY);
}
