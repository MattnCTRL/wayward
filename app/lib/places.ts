/** Candidate towns + local sights, via the /api/places proxy (Overpass + Wikipedia). */

export type Town = {
  name: string;
  lat: number;
  lon: number;
  state?: string;
  population?: number;
};

export type Sight = {
  title: string;
  lat: number;
  lon: number;
  distM: number;
};

// Small per-session cache so re-planning from the same spot is instant.
const cache = new Map<string, unknown>();
const key = (kind: string, lat: number, lon: number, r: number) =>
  `${kind}:${lat.toFixed(2)},${lon.toFixed(2)}:${Math.round(r)}`;

export async function fetchTowns(lat: number, lon: number, radiusKm: number): Promise<Town[]> {
  const k = key("towns", lat, lon, radiusKm);
  if (cache.has(k)) return cache.get(k) as Town[];
  const res = await fetch(`/api/places?kind=towns&lat=${lat}&lon=${lon}&radiusKm=${radiusKm}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || `towns ${res.status}`);
  const towns = (json.towns ?? []) as Town[];
  cache.set(k, towns);
  return towns;
}

export type OvernightPolicy = { policy: string; maxHours: number | null; note: string };
export type RestArea = {
  name: string;
  lat: number;
  lon: number;
  state: string;
  kind: string;
  distMi: number;
  policy: OvernightPolicy | null;
};

/** Nearest rest area to a point (bundled OSM data), with the state overnight rule. */
export async function fetchNearestRest(lat: number, lon: number): Promise<RestArea | null> {
  try {
    const res = await fetch(`/api/places?kind=rest&lat=${lat}&lon=${lon}&radiusKm=48`);
    const json = await res.json();
    if (!res.ok) return null;
    const list = (json.rest ?? []) as RestArea[];
    return list.length ? list[0] : null;
  } catch {
    return null;
  }
}

export async function fetchSights(lat: number, lon: number, radiusKm: number): Promise<Sight[]> {
  const k = key("sights", lat, lon, radiusKm);
  if (cache.has(k)) return cache.get(k) as Sight[];
  try {
    const res = await fetch(`/api/places?kind=sights&lat=${lat}&lon=${lon}&radiusKm=${radiusKm}`);
    const json = await res.json();
    if (!res.ok) return []; // sights are a bonus — never block a plan on them
    const sights = (json.sights ?? []) as Sight[];
    cache.set(k, sights);
    return sights;
  } catch {
    return [];
  }
}
