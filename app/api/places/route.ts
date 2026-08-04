import cities from "@/app/data/us-cities.json";
import restAreas from "@/app/data/rest-areas.json";
import overnightPolicy from "@/app/data/rest-overnight-policy.json";
import { haversineMi } from "@/app/lib/geo";

/**
 * GET /api/places?kind=towns|sights&lat=&lon=&radiusKm=
 *
 *  - towns  → bundled US cities dataset (GeoNames pop≥5000, public domain).
 *             Local + instant + 100% reliable — no flaky external geo API on
 *             the critical path for someone planning legs on the road.
 *  - sights → Wikipedia geosearch (notable places near a point, ≤10 km).
 */

type City = { n: string; s: string; lat: number; lon: number; p: number };
const CITIES = cities as City[];

type RestArea = { n: string; s: string; lat: number; lon: number; k: string; c?: number };
const REST = restAreas as RestArea[];
type Policy = { policy: string; maxHours: number | null; note: string };
const POLICY = overnightPolicy as Record<string, Policy>;

const WIKI = "https://en.wikipedia.org/w/api.php";

async function fetchWithTimeout(url: string, init: RequestInit, ms: number) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

export async function GET(request: Request): Promise<Response> {
  const u = new URL(request.url);
  const kind = u.searchParams.get("kind");
  const lat = Number(u.searchParams.get("lat"));
  const lon = Number(u.searchParams.get("lon"));
  const radiusKm = Number(u.searchParams.get("radiusKm") || "150");

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return Response.json({ error: "lat and lon are required numbers." }, { status: 400 });
  }
  const radiusMi = Math.max(1, Math.min(radiusKm, 400)) * 0.621371;

  if (kind === "towns") {
    const inRange = CITIES.map((c) => ({ c, d: haversineMi(lat, lon, c.lat, c.lon) }))
      .filter((x) => x.d <= radiusMi)
      .sort((a, b) => a.d - b.d);
    // Distance-STRATIFIED sample: cap per 40-mi ring so far towns are always
    // returned (in dense metros the closest-N are all nearby, which starved the
    // route builder of the far towns it needs to make big cool jumps).
    const ringMi = 40;
    const perRing = 45;
    const ringCount = new Map<number, number>();
    const picked: { c: City; d: number }[] = [];
    for (const x of inRange) {
      const ring = Math.floor(x.d / ringMi);
      const n = ringCount.get(ring) ?? 0;
      if (n < perRing) {
        ringCount.set(ring, n + 1);
        picked.push(x);
      }
      if (picked.length >= 240) break;
    }
    const towns = picked.map((x) => ({
      name: x.c.n,
      lat: x.c.lat,
      lon: x.c.lon,
      state: x.c.s,
      population: x.c.p,
    }));
    return Response.json({ towns });
  }

  if (kind === "rest") {
    const rest = REST.map((r) => ({ r, d: haversineMi(lat, lon, r.lat, r.lon) }))
      .filter((x) => x.d <= radiusMi && !x.r.c) // exclude OSM-flagged closed
      .sort((a, b) => a.d - b.d)
      .slice(0, 8)
      .map((x) => ({
        name: x.r.n,
        lat: x.r.lat,
        lon: x.r.lon,
        state: x.r.s,
        kind: x.r.k,
        distMi: Math.round(x.d * 10) / 10,
        policy: POLICY[x.r.s] ?? null,
      }));
    return Response.json({ rest });
  }

  if (kind === "sights") {
    try {
      const gsradius = Math.min(Math.round(radiusMi * 1609.34), 10000); // Wikipedia caps at 10 km
      const wurl = `${WIKI}?action=query&list=geosearch&gscoord=${lat}%7C${lon}&gsradius=${gsradius}&gslimit=20&format=json`;
      const res = await fetchWithTimeout(
        wurl,
        { headers: { "User-Agent": "Wayward/1.0 (van-trip planner)", Accept: "application/json" } },
        15000,
      );
      if (!res.ok) return Response.json({ sights: [] });
      const json = await res.json();
      const sights = (json.query?.geosearch ?? []).map(
        (g: { title: string; lat: number; lon: number; dist: number }) => ({
          title: g.title,
          lat: g.lat,
          lon: g.lon,
          distM: Math.round(g.dist),
        }),
      );
      return Response.json({ sights });
    } catch {
      return Response.json({ sights: [] }); // sights are a bonus, never fatal
    }
  }

  return Response.json({ error: "kind must be 'towns' or 'sights'." }, { status: 400 });
}
