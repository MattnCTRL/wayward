import type { LegData, Stop } from "@/app/types";
import { haversineMi, resampleLine } from "@/app/lib/geo";

/**
 * Route-AWARE heat: sample forecast highs at points ALONG the driven road
 * geometry (not just at stops), so the heat verdict + map reflect the corridor
 * the van actually crosses — the desert between two cool stops included.
 */

export type RouteHeatPoint = { lat: number; lon: number; mi: number; highF: number | null };
export type HotSpan = {
  fromMi: number;
  toMi: number;
  peakF: number;
  nearLat: number;
  nearLon: number;
  label: string | null;
};
export type RouteHeat = {
  points: RouteHeatPoint[];
  peakF: number | null;
  peakAtMi: number | null;
  hotSpans: HotSpan[];
  totalMi: number;
};

/** Concatenate every leg's road geometry, falling back to a stop→stop straight
 *  line for un-routed legs (mirrors MapView's legLines fallback) so an un-routed
 *  leg still contributes sample points. */
export function buildRouteLine(stops: Stop[], legs: (LegData | null)[]): [number, number][] {
  const line: [number, number][] = [];
  for (let i = 1; i < stops.length; i++) {
    const leg = legs[i];
    const seg: [number, number][] =
      leg && leg.geometry.length > 1
        ? leg.geometry
        : [
            [stops[i - 1].lat, stops[i - 1].lon],
            [stops[i].lat, stops[i].lon],
          ];
    for (let j = line.length > 0 ? 1 : 0; j < seg.length; j++) line.push(seg[j]); // skip shared endpoint
  }
  return line;
}

/** Even ~spacingMi-spaced [lat, lon, cumMi] samples along the route. Capped at 150. */
export function sampleRoute(line: [number, number][], spacingMi = 70): [number, number, number][] {
  if (line.length < 2) return line.map((p) => [p[0], p[1], 0] as [number, number, number]);
  let total = 0;
  for (let i = 1; i < line.length; i++) {
    total += haversineMi(line[i - 1][0], line[i - 1][1], line[i][0], line[i][1]);
  }
  const n = Math.min(150, Math.max(2, Math.ceil(total / spacingMi) + 1));
  return resampleLine(line, n);
}

export function routeSig(samples: [number, number, number][]): string {
  return samples.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("|");
}

const CACHE_KEY = "wayward.routeheat.v1";
const MAX_AGE_MS = 6 * 60 * 60 * 1000;

/** Chunked (≤75/call) multi-location Open-Meteo fetch; returns the 16-day AVERAGE
 *  high per point (same metric as the per-stop rows). Cached under its own key by
 *  the geometry signature. Never throws — failed points come back null. */
export async function fetchRouteHighs(
  points: { lat: number; lon: number }[],
  sig: string,
): Promise<(number | null)[]> {
  if (points.length === 0) return [];
  if (typeof window !== "undefined") {
    try {
      const c = JSON.parse(window.localStorage.getItem(CACHE_KEY) || "null");
      if (c && c.sig === sig && Date.now() - c.fetchedAt < MAX_AGE_MS) {
        return c.highs as (number | null)[];
      }
    } catch {
      /* ignore */
    }
  }

  const chunks: { lat: number; lon: number }[][] = [];
  for (let i = 0; i < points.length; i += 75) chunks.push(points.slice(i, i + 75));

  const results = await Promise.all(
    chunks.map(async (chunk) => {
      const lats = chunk.map((p) => p.lat.toFixed(4)).join(",");
      const lons = chunk.map((p) => p.lon.toFixed(4)).join(",");
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}` +
        `&daily=temperature_2m_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=16`;
      // Retry once — the app fires many Open-Meteo calls at once and can get
      // briefly rate-limited; a failed fetch must not masquerade as "cool".
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`wx ${res.status}`);
          const json = await res.json();
          const arr = Array.isArray(json) ? json : [json];
          return chunk.map((_, i) => {
            const d: (number | null)[] | undefined = arr[i]?.daily?.temperature_2m_max;
            const vals = (d ?? []).filter((x): x is number => x != null);
            return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
          });
        } catch {
          if (attempt === 0) await new Promise((r) => setTimeout(r, 900));
        }
      }
      return chunk.map(() => null);
    }),
  );

  const highs = results.flat();
  // Only cache a result that actually has data — never persist an all-null
  // (failed) fetch, or the route would look "cool" until the cache expires.
  if (typeof window !== "undefined" && highs.some((h) => h != null)) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), sig, highs }));
    } catch {
      /* ignore quota */
    }
  }
  return highs;
}

/** Coarse label for the hot region a point sits in — offline, no geocode call. */
export function regionLabel(lat: number, lon: number): string | null {
  const boxes: [number, number, number, number, string][] = [
    [32.5, 35.5, -117.5, -114, "the Mojave / SoCal desert"],
    [31, 37.2, -114.8, -109, "the Arizona desert"],
    [31, 37.2, -109, -103, "the New Mexico high desert"],
    [28, 34, -106, -99.5, "West Texas"],
    [34.8, 40, -122.2, -118.8, "California's Central Valley"],
    [33.5, 37.2, -103, -96, "the southern plains"],
    [30, 33.5, -98, -90, "the Gulf Coast plains"],
    [32.5, 34.2, -116, -114, "the low Colorado desert"],
  ];
  for (const [s, n, w, e, label] of boxes) {
    if (lat >= s && lat <= n && lon >= w && lon <= e) return label;
  }
  return null;
}

/** Assemble the RouteHeat view: scale sample mileage to routed miles, find the
 *  peak, and group consecutive over-limit samples into hot spans. */
export function assembleRouteHeat(
  samples: [number, number, number][],
  highs: (number | null)[],
  limitF: number,
  roadTotalMi: number,
): RouteHeat {
  const lineTotal = samples.length ? samples[samples.length - 1][2] : 0;
  const scale = lineTotal > 0 && roadTotalMi > 0 ? roadTotalMi / lineTotal : 1;
  const points: RouteHeatPoint[] = samples.map((s, i) => ({
    lat: s[0],
    lon: s[1],
    mi: Math.round(s[2] * scale),
    highF: highs[i] ?? null,
  }));

  let peakF: number | null = null;
  let peakAtMi: number | null = null;
  for (const p of points) {
    if (p.highF != null && (peakF == null || p.highF > peakF)) {
      peakF = p.highF;
      peakAtMi = p.mi;
    }
  }

  const hotSpans: HotSpan[] = [];
  let cur: HotSpan | null = null;
  for (const p of points) {
    if (p.highF != null && p.highF > limitF) {
      if (!cur) {
        cur = {
          fromMi: p.mi,
          toMi: p.mi,
          peakF: p.highF,
          nearLat: p.lat,
          nearLon: p.lon,
          label: regionLabel(p.lat, p.lon),
        };
      } else {
        cur.toMi = p.mi;
        if (p.highF > cur.peakF) {
          cur.peakF = p.highF;
          cur.nearLat = p.lat;
          cur.nearLon = p.lon;
          cur.label = regionLabel(p.lat, p.lon) ?? cur.label;
        }
      }
    } else if (cur) {
      hotSpans.push(cur);
      cur = null;
    }
  }
  if (cur) hotSpans.push(cur);

  return { points, peakF, peakAtMi, hotSpans, totalMi: Math.round(roadTotalMi) };
}
