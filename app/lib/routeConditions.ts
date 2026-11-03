import type { LegData, Stop } from "@/app/types";
import { haversineMi, resampleLine } from "@/app/lib/geo";

/**
 * Route-AWARE driving conditions for a tow rig: sample the forecast at points
 * ALONG the driven road geometry (not just at stops) and flag the three things
 * that end a trailer day — WIND, SNOW, and hard cold (ice) — over the next
 * 5 days. The verdict + map coloring reflect the corridor actually crossed,
 * Wyoming's wind alleys between two calm stops included.
 */

export type Risk = "ok" | "caution" | "alert";

export type RoutePoint = {
  lat: number;
  lon: number;
  mi: number;
  /** worst daily max gust over the window, mph */
  gustMph: number | null;
  /** total snowfall over the window, inches */
  snowIn: number | null;
  /** coldest low over the window, °F */
  lowF: number | null;
  /** warmest high over the window, °F */
  highF: number | null;
};

export type RiskSpan = {
  fromMi: number;
  toMi: number;
  risk: Risk;
  /** worst offending numbers in the span, pre-formatted */
  reason: string;
  nearLat: number;
  nearLon: number;
  label: string | null;
};

export type RouteConditions = {
  points: RoutePoint[];
  /** worst gust anywhere on the route, mph */
  peakGustMph: number | null;
  peakGustAtMi: number | null;
  /** most snowfall at any sample, inches */
  maxSnowIn: number | null;
  /** coldest low anywhere on the route */
  minLowF: number | null;
  riskSpans: RiskSpan[];
  totalMi: number;
};

/** Towing thresholds for a light 5x8 trailer. WYDOT starts restricting light,
 *  high-profile trailers around 45–55 mph gusts; 35+ already demands both hands. */
export const GUST_CAUTION = 35;
export const GUST_ALERT = 45;
export const SNOW_CAUTION_IN = 0.5;
export const SNOW_ALERT_IN = 2;
export const COLD_CAUTION_F = 15;
export const COLD_ALERT_F = 0;

export function riskOf(p: RoutePoint): Risk {
  if (p.gustMph == null && p.snowIn == null && p.lowF == null) return "ok";
  if (
    (p.gustMph != null && p.gustMph >= GUST_ALERT) ||
    (p.snowIn != null && p.snowIn >= SNOW_ALERT_IN) ||
    (p.lowF != null && p.lowF <= COLD_ALERT_F)
  ) {
    return "alert";
  }
  if (
    (p.gustMph != null && p.gustMph >= GUST_CAUTION) ||
    (p.snowIn != null && p.snowIn >= SNOW_CAUTION_IN) ||
    (p.lowF != null && p.lowF <= COLD_CAUTION_F)
  ) {
    return "caution";
  }
  return "ok";
}

export function riskReason(p: RoutePoint): string {
  const parts: string[] = [];
  if (p.gustMph != null && p.gustMph >= GUST_CAUTION) parts.push(`gusts to ${p.gustMph} mph`);
  if (p.snowIn != null && p.snowIn >= SNOW_CAUTION_IN) parts.push(`${p.snowIn.toFixed(1)}" snow`);
  if (p.lowF != null && p.lowF <= COLD_CAUTION_F) parts.push(`lows to ${p.lowF}°F`);
  return parts.join(" · ");
}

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
export function sampleRoute(line: [number, number][], spacingMi = 50): [number, number, number][] {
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

const CACHE_KEY = "wayward.routecond.v1";
const MAX_AGE_MS = 3 * 60 * 60 * 1000;
const FORECAST_DAYS = 5;

export type PointWx = {
  gustMph: number | null;
  snowIn: number | null;
  lowF: number | null;
  highF: number | null;
};

/** Chunked (≤75/call) multi-location Open-Meteo fetch; returns per-point
 *  worst-case stats over the next FORECAST_DAYS. Cached by geometry signature.
 *  Never throws — failed points come back null. */
export async function fetchRouteWx(
  points: { lat: number; lon: number }[],
  sig: string,
): Promise<PointWx[]> {
  if (points.length === 0) return [];
  if (typeof window !== "undefined") {
    try {
      const c = JSON.parse(window.localStorage.getItem(CACHE_KEY) || "null");
      if (c && c.sig === sig && Date.now() - c.fetchedAt < MAX_AGE_MS) {
        return c.wx as PointWx[];
      }
    } catch {
      /* ignore */
    }
  }

  const chunks: { lat: number; lon: number }[][] = [];
  for (let i = 0; i < points.length; i += 75) chunks.push(points.slice(i, i + 75));

  const empty: PointWx = { gustMph: null, snowIn: null, lowF: null, highF: null };

  const results = await Promise.all(
    chunks.map(async (chunk) => {
      const lats = chunk.map((p) => p.lat.toFixed(4)).join(",");
      const lons = chunk.map((p) => p.lon.toFixed(4)).join(",");
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}` +
        `&daily=wind_gusts_10m_max,snowfall_sum,temperature_2m_min,temperature_2m_max` +
        `&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch` +
        `&timezone=auto&forecast_days=${FORECAST_DAYS}`;
      // Retry once — the app fires many Open-Meteo calls at once and can get
      // briefly rate-limited; a failed fetch must not masquerade as "calm".
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`wx ${res.status}`);
          const json = await res.json();
          const arr = Array.isArray(json) ? json : [json];
          return chunk.map((_, i) => {
            const d = arr[i]?.daily;
            if (!d) return empty;
            const nums = (xs: (number | null)[] | undefined) =>
              (xs ?? []).filter((x): x is number => x != null);
            const gusts = nums(d.wind_gusts_10m_max);
            const snow = nums(d.snowfall_sum);
            const lows = nums(d.temperature_2m_min);
            const highs = nums(d.temperature_2m_max);
            return {
              gustMph: gusts.length ? Math.round(Math.max(...gusts)) : null,
              snowIn: snow.length ? +snow.reduce((a, b) => a + b, 0).toFixed(1) : null,
              lowF: lows.length ? Math.round(Math.min(...lows)) : null,
              highF: highs.length ? Math.round(Math.max(...highs)) : null,
            } satisfies PointWx;
          });
        } catch {
          if (attempt === 0) await new Promise((r) => setTimeout(r, 900));
        }
      }
      return chunk.map(() => empty);
    }),
  );

  const wx = results.flat();
  // Only cache a result that actually has data — never persist an all-null
  // (failed) fetch, or the route would look "calm" until the cache expires.
  if (typeof window !== "undefined" && wx.some((w) => w.gustMph != null)) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), sig, wx }));
    } catch {
      /* ignore quota */
    }
  }
  return wx;
}

/** Coarse label for the corridor a point sits in — offline, no geocode call. */
export function regionLabel(lat: number, lon: number): string | null {
  const boxes: [number, number, number, number, string][] = [
    [40.8, 41.6, -112.3, -111.0, "the Wasatch Front / Weber Canyon"],
    [40.8, 41.5, -111.0, -110.2, "Echo Canyon & the Three Sisters (Evanston)"],
    [41.2, 42.3, -110.2, -107.0, "the Red Desert (Rock Springs–Rawlins)"],
    [41.0, 42.1, -107.0, -105.3, "Elk Mountain / Arlington — I-80's worst wind alley"],
    [40.9, 41.6, -105.6, -104.6, "Sherman Summit / the Laramie Range"],
    [40.8, 41.4, -104.6, -102.5, "the Cheyenne–Sidney high plains"],
    [40.5, 41.4, -102.5, -98.5, "the western Nebraska plains"],
    [40.3, 41.2, -98.5, -95.5, "eastern Nebraska"],
    [38.8, 40.3, -95.6, -93.9, "the I-29 Missouri River corridor"],
    [38.5, 39.4, -94.9, -89.9, "the I-70 Missouri corridor"],
    [37.6, 38.9, -90.3, -88.0, "southern Illinois"],
    [36.4, 37.6, -89.4, -86.4, "the Paducah–Clarksville I-24 corridor"],
    [35.6, 36.4, -87.4, -86.2, "middle Tennessee"],
  ];
  for (const [s, n, w, e, label] of boxes) {
    if (lat >= s && lat <= n && lon >= w && lon <= e) return label;
  }
  return null;
}

/** Assemble the RouteConditions view: scale sample mileage to routed miles,
 *  find the worst numbers, and group consecutive at-risk samples into spans. */
export function assembleRouteConditions(
  samples: [number, number, number][],
  wx: PointWx[],
  roadTotalMi: number,
): RouteConditions {
  const lineTotal = samples.length ? samples[samples.length - 1][2] : 0;
  const scale = lineTotal > 0 && roadTotalMi > 0 ? roadTotalMi / lineTotal : 1;
  const points: RoutePoint[] = samples.map((s, i) => ({
    lat: s[0],
    lon: s[1],
    mi: Math.round(s[2] * scale),
    gustMph: wx[i]?.gustMph ?? null,
    snowIn: wx[i]?.snowIn ?? null,
    lowF: wx[i]?.lowF ?? null,
    highF: wx[i]?.highF ?? null,
  }));

  let peakGustMph: number | null = null;
  let peakGustAtMi: number | null = null;
  let maxSnowIn: number | null = null;
  let minLowF: number | null = null;
  for (const p of points) {
    if (p.gustMph != null && (peakGustMph == null || p.gustMph > peakGustMph)) {
      peakGustMph = p.gustMph;
      peakGustAtMi = p.mi;
    }
    if (p.snowIn != null && (maxSnowIn == null || p.snowIn > maxSnowIn)) maxSnowIn = p.snowIn;
    if (p.lowF != null && (minLowF == null || p.lowF < minLowF)) minLowF = p.lowF;
  }

  const riskSpans: RiskSpan[] = [];
  let cur: RiskSpan | null = null;
  let curWorst: RoutePoint | null = null;
  const sev: Record<Risk, number> = { ok: 0, caution: 1, alert: 2 };
  for (const p of points) {
    const r = riskOf(p);
    if (r !== "ok") {
      if (!cur) {
        cur = {
          fromMi: p.mi,
          toMi: p.mi,
          risk: r,
          reason: riskReason(p),
          nearLat: p.lat,
          nearLon: p.lon,
          label: regionLabel(p.lat, p.lon),
        };
        curWorst = p;
      } else {
        cur.toMi = p.mi;
        const worseGust = (p.gustMph ?? 0) > (curWorst?.gustMph ?? 0);
        if (sev[r] > sev[cur.risk] || (sev[r] === sev[cur.risk] && worseGust)) {
          cur.risk = sev[r] > sev[cur.risk] ? r : cur.risk;
          cur.reason = riskReason(p);
          cur.nearLat = p.lat;
          cur.nearLon = p.lon;
          cur.label = regionLabel(p.lat, p.lon) ?? cur.label;
          curWorst = p;
        }
      }
    } else if (cur) {
      riskSpans.push(cur);
      cur = null;
      curWorst = null;
    }
  }
  if (cur) riskSpans.push(cur);

  return {
    points,
    peakGustMph,
    peakGustAtMi,
    maxSnowIn,
    minLowF,
    riskSpans,
    totalMi: Math.round(roadTotalMi),
  };
}
