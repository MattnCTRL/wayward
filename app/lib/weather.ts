import type { Stop } from "@/app/types";

const API = "https://api.open-meteo.com/v1/forecast";
const CACHE_KEY = "wayward.wx.v1";
const MAX_AGE_MS = 6 * 60 * 60 * 1000; // refetch every 6h

export type DayForecast = {
  date: string; // yyyy-mm-dd
  highF: number;
  lowF: number;
  precipPct: number;
};

export type StopForecast = {
  lat: number;
  lon: number;
  days: DayForecast[];
};

type WxCache = {
  fetchedAt: number;
  coordsHash: string;
  forecasts: StopForecast[];
};

function coordsHash(stops: Stop[]): string {
  return stops.map((s) => `${s.lat.toFixed(2)},${s.lon.toFixed(2)}`).join(";");
}

function readCache(): WxCache | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as WxCache) : null;
  } catch {
    return null;
  }
}

/**
 * Fetch 16-day forecasts for every stop in ONE Open-Meteo multi-location call.
 * Returns forecasts positionally aligned with `stops`. Cached for 6h.
 */
export async function loadForecasts(
  stops: Stop[],
): Promise<StopForecast[] | null> {
  if (stops.length === 0) return [];
  const hash = coordsHash(stops);
  const cached = readCache();
  if (
    cached &&
    cached.coordsHash === hash &&
    Date.now() - cached.fetchedAt < MAX_AGE_MS
  ) {
    return cached.forecasts;
  }
  try {
    const lats = stops.map((s) => s.lat.toFixed(4)).join(",");
    const lons = stops.map((s) => s.lon.toFixed(4)).join(",");
    const url =
      `${API}?latitude=${lats}&longitude=${lons}` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&temperature_unit=fahrenheit&timezone=auto&forecast_days=16`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`forecast ${res.status}`);
    const json = await res.json();
    const arr = Array.isArray(json) ? json : [json];
    const forecasts: StopForecast[] = arr.map(
      (loc: {
        latitude: number;
        longitude: number;
        daily: {
          time: string[];
          temperature_2m_max: number[];
          temperature_2m_min: number[];
          precipitation_probability_max: (number | null)[];
        };
      }) => ({
        lat: loc.latitude,
        lon: loc.longitude,
        days: loc.daily.time.map((date, i) => ({
          date,
          highF: Math.round(loc.daily.temperature_2m_max[i]),
          lowF: Math.round(loc.daily.temperature_2m_min[i]),
          precipPct: loc.daily.precipitation_probability_max[i] ?? 0,
        })),
      }),
    );
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            fetchedAt: Date.now(),
            coordsHash: hash,
            forecasts,
          } satisfies WxCache),
        );
      } catch {
        /* ignore quota */
      }
    }
    return forecasts;
  } catch {
    // stale cache beats nothing
    return cached?.coordsHash === hash ? cached.forecasts : null;
  }
}

/** Pick the forecast day matching a planned ISO date, if inside the window. */
export function forecastFor(
  fc: StopForecast | undefined,
  isoDate: string | null,
): DayForecast | null {
  if (!fc || !isoDate) return null;
  return fc.days.find((d) => d.date === isoDate) ?? null;
}
