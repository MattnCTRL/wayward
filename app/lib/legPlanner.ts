import { haversineMi } from "@/app/lib/geo";
import {
  fetchNearestRest,
  fetchSights,
  fetchTowns,
  type RestArea,
  type Sight,
  type Town,
} from "@/app/lib/places";

export type Priority = "cool" | "balanced" | "progress";

export type LatLon = { lat: number; lon: number };

export type PlanOpts = {
  maxDriveH?: number;
  maxHighF?: number;
  priority?: Priority;
  speedFactor?: number;
  limit?: number;
};

export type LegOption = {
  town: Town;
  highF: number | null;
  driveH: number | null;
  driveMi: number | null;
  progressMi: number;
  score: number;
  reasons: string[];
  sights: Sight[];
  /** nearest rest area + the state's overnight-parking rule (null if none near) */
  rest: RestArea | null;
};

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Near-term high (max of today/tomorrow) per town. Retries with backoff so a
 *  long route build doesn't degrade when Open-Meteo briefly rate-limits. */
async function fetchHighs(towns: Town[]): Promise<(number | null)[]> {
  if (towns.length === 0) return [];
  const lats = towns.map((t) => t.lat.toFixed(4)).join(",");
  const lons = towns.map((t) => t.lon.toFixed(4)).join(",");
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}` +
    `&daily=temperature_2m_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=2`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`wx ${res.status}`);
      const json = await res.json();
      const arr = Array.isArray(json) ? json : [json];
      return towns.map((_, i) => {
        const d: (number | null)[] | undefined = arr[i]?.daily?.temperature_2m_max;
        const vals = (d ?? []).filter((x): x is number => x != null);
        return vals.length ? Math.round(Math.max(...vals)) : null;
      });
    } catch {
      if (attempt < 2) await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
    }
  }
  return towns.map(() => null);
}

/** Van drive time (h) + distance (mi) from one origin to many towns — one OSRM table call. */
async function osrmTable(
  from: LatLon,
  towns: Town[],
  speedFactor: number,
): Promise<{ durH: (number | null)[]; distMi: (number | null)[] }> {
  try {
    const coords = [from, ...towns].map((p) => `${p.lon},${p.lat}`).join(";");
    const url = `https://router.project-osrm.org/table/v1/driving/${coords}?sources=0&annotations=duration,distance`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`osrm ${res.status}`);
    const json = await res.json();
    const dur: (number | null)[] = json.durations?.[0] ?? [];
    const dist: (number | null)[] = json.distances?.[0] ?? [];
    return {
      durH: towns.map((_, i) => (dur[i + 1] != null ? (dur[i + 1]! / 3600) * speedFactor : null)),
      distMi: towns.map((_, i) => (dist[i + 1] != null ? dist[i + 1]! / 1609.34 : null)),
    };
  } catch {
    return { durH: towns.map(() => null), distMi: towns.map(() => null) };
  }
}

/**
 * Suggest and rank candidate next stops from `from` toward `to`, scoring on
 * heat (cooler = better), forward progress, and drive-time fit. Returns the
 * top options with local sights attached.
 */
export async function planNextLeg(
  from: LatLon,
  to: LatLon,
  opts: PlanOpts = {},
): Promise<LegOption[]> {
  const {
    maxDriveH = 3,
    maxHighF = 85,
    priority = "balanced",
    speedFactor = 1.15,
    limit = 4,
  } = opts;

  // Candidate towns within a generous day's crow-flies range.
  const maxDriveMi = maxDriveH * 55 * 1.25; // crow-flies proxy for drivable range
  const radiusKm = Math.max(40, maxDriveMi * 1.609);
  const all = await fetchTowns(from.lat, from.lon, radiusKm);

  const dFrom = haversineMi(from.lat, from.lon, to.lat, to.lon);
  let cand = all
    .map((t) => ({ t, crow: haversineMi(from.lat, from.lon, t.lat, t.lon) }))
    .filter((x) => x.crow > 8 && x.crow <= maxDriveMi) // not here, and within range
    .map((x) => ({ ...x, prog: dFrom - haversineMi(x.t.lat, x.t.lon, to.lat, to.lon) }));
  if (priority === "cool") {
    // Chasing cool trumps direction — a cool northern/lateral hop is fine even if
    // it's "backward" from the destination. Give a nearest-first spread; scoring
    // (temp-heavy) picks the coolest.
    cand = cand.sort((a, b) => a.crow - b.crow);
  } else {
    cand = cand
      .filter((x) => x.prog > -35) // don't send you backward when you want progress
      .sort((a, b) => b.prog - a.prog);
  }
  const towns = cand.slice(0, 20).map((x) => x.t);
  if (towns.length === 0) return [];

  const [table, highs] = await Promise.all([osrmTable(from, towns, speedFactor), fetchHighs(towns)]);

  const rows = towns
    .map((t, i) => ({
      town: t,
      highF: highs[i],
      driveH: table.durH[i],
      driveMi: table.distMi[i],
      progressMi: dFrom - haversineMi(t.lat, t.lon, to.lat, to.lon),
    }))
    .filter((r) => r.driveH != null && r.driveH <= maxDriveH * 1.35);
  if (rows.length === 0) return [];

  const W = {
    cool: { t: 0.6, p: 0.2, d: 0.2 },
    balanced: { t: 0.4, p: 0.35, d: 0.25 },
    progress: { t: 0.2, p: 0.55, d: 0.25 },
  }[priority];

  const scored = rows
    .map((r) => {
      const tempScore = r.highF == null ? 0.5 : clamp01(1 - (r.highF - 60) / 45); // 60°F→1, 105°F→0
      const progScore = clamp01(r.progressMi / Math.max(r.driveMi!, 1));
      const driveScore = r.driveH! <= maxDriveH ? 1 : clamp01(1 - (r.driveH! - maxDriveH));
      const score = W.t * tempScore + W.p * progScore + W.d * driveScore;
      const reasons: string[] = [];
      if (r.highF != null) reasons.push(`${r.highF}°F high${r.highF > maxHighF ? " ⚠" : ""}`);
      reasons.push(`${r.driveH!.toFixed(1)} h · ${Math.round(r.driveMi!)} mi`);
      reasons.push(
        r.progressMi >= 0
          ? `${Math.round(r.progressMi)} mi closer`
          : `${Math.round(-r.progressMi)} mi lateral`,
      );
      return { ...r, score, reasons, sights: [] as Sight[], rest: null as RestArea | null };
    })
    .sort((a, b) => b.score - a.score);

  // Hard heat ceiling: only offer stops at/under the limit. If nothing nearby
  // is cool enough, fall back to the coolest options (all flagged hot).
  const underLimit = scored.filter((o) => o.highF == null || o.highF <= maxHighF);
  const pool = underLimit.length ? underLimit : scored;

  // Look up overnight parking for a shortlist, then RANK stops that have a legal
  // overnight spot first — the whole point is a stop you can actually sleep at.
  const shortlist = pool.slice(0, Math.max(limit + 3, 6));
  await Promise.all(
    shortlist.map(async (o) => {
      o.rest = await fetchNearestRest(o.town.lat, o.town.lon);
    }),
  );
  const canSleep = (o: (typeof shortlist)[number]) =>
    o.rest && o.rest.policy && o.rest.policy.policy !== "prohibited" ? 1 : 0;
  shortlist.sort((a, b) => canSleep(b) - canSleep(a) || b.score - a.score);
  const result = shortlist.slice(0, limit);

  await Promise.all(
    result.map(async (o) => {
      o.sights = await fetchSights(o.town.lat, o.town.lon, 12);
    }),
  );

  return result;
}

/**
 * Build a multi-stop COOL route from `from` — no destination. Each hop takes the
 * coolest reachable town, leaning north (the cool escape from summer heat), so it
 * lays down a drivable string of cool stops instead of one option at a time.
 */
export async function buildCoolRoute(
  from: LatLon,
  opts: { maxDriveH?: number; hops?: number; ceilingF?: number } = {},
): Promise<Town[]> {
  const { maxDriveH = 3.5, hops = 6, ceilingF = 90 } = opts;
  const maxDriveMi = maxDriveH * 55 * 1.25;
  const seen = new Set<string>();
  const out: Town[] = [];
  let cur = from;

  for (let i = 0; i < hops; i++) {
    let all: Town[];
    try {
      all = await fetchTowns(cur.lat, cur.lon, Math.max(40, maxDriveMi * 1.609));
    } catch {
      break;
    }
    const cand = all
      .map((t) => ({ t, crow: haversineMi(cur.lat, cur.lon, t.lat, t.lon) }))
      .filter((x) => x.crow >= 30 && x.crow <= maxDriveMi && !seen.has(x.t.name))
      .slice(0, 26);
    if (cand.length === 0) break;

    const towns = cand.map((x) => x.t);
    const highs = await fetchHighs(towns);
    const rows = towns.map((t, j) => ({ t, highF: highs[j] ?? 999 }));
    rows.sort((a, b) => a.highF - b.highF);
    const coolest = rows[0].highF;
    // among the coolest towns (within the ceiling), take the northernmost so the
    // route actually progresses up the cool corridor instead of clustering.
    const band = rows.filter((r) => r.highF <= Math.min(ceilingF, coolest + 8));
    const pool = band.length ? band : [rows[0]];
    const pick = pool.sort((a, b) => b.t.lat - a.t.lat)[0];
    seen.add(pick.t.name);
    out.push(pick.t);
    cur = { lat: pick.t.lat, lon: pick.t.lon };
  }
  return out;
}

/**
 * Build a cool route TOWARD a destination, the long way if needed. Uses a moving
 * "corridor" target: head NORTH to a cool crossing latitude, then EAST toward the
 * destination's longitude at high (cool) latitude, then down to the destination.
 * Each hop takes the cool town closest to the current corridor target — so it
 * naturally follows the cool summer route (coast → northern tier → down) instead
 * of frying on the direct line. Validated SLO→TN: coast→OR→MT→ND→MN, mostly <90°F.
 */
export async function buildCoolRouteTo(
  from: LatLon,
  dest: LatLon,
  opts: { maxDriveH?: number; ceilingF?: number; maxHops?: number; crossLat?: number } = {},
): Promise<Town[]> {
  const { maxDriveH = 5, ceilingF = 92, maxHops = 24, crossLat = 43 } = opts;
  const maxDriveMi = maxDriveH * 55 * 1.25;
  const seen = new Set<string>();
  const out: Town[] = [];
  let cur = { lat: from.lat, lon: from.lon };

  const target = () => {
    // Phase 1: climb north to the cool crossing latitude (drift slightly east).
    if (cur.lat < crossLat - 1) return { lat: crossLat, lon: cur.lon + (dest.lon - cur.lon) * 0.12 };
    // Phase 2: run east toward the destination's longitude, staying high/cool.
    if (Math.abs(cur.lon - dest.lon) > 7) return { lat: Math.max(cur.lat, dest.lat + 7), lon: dest.lon };
    // Phase 3: drop to the destination.
    return dest;
  };

  for (let i = 0; i < maxHops; i++) {
    if (haversineMi(cur.lat, cur.lon, dest.lat, dest.lon) <= maxDriveMi * 1.15) break;
    const tgt = target();
    let all: Town[];
    try {
      all = await fetchTowns(cur.lat, cur.lon, Math.max(40, maxDriveMi * 1.609));
    } catch {
      break;
    }
    const cand = all
      .map((t) => ({ t, crow: haversineMi(cur.lat, cur.lon, t.lat, t.lon) }))
      .filter(
        (x) =>
          x.crow >= 50 &&
          x.crow <= maxDriveMi &&
          !seen.has(x.t.name) &&
          // no clustering / backtracking: keep new stops ≥55 mi from every prior one
          out.every((o) => haversineMi(o.lat, o.lon, x.t.lat, x.t.lon) >= 55),
      )
      .map((x) => ({ ...x, toTgt: haversineMi(x.t.lat, x.t.lon, tgt.lat, tgt.lon) }))
      .sort((a, b) => a.toTgt - b.toTgt)
      .slice(0, 26);
    if (cand.length === 0) break;

    const highs = await fetchHighs(cand.map((x) => x.t));
    const rows = cand.map((x, j) => ({ t: x.t, toTgt: x.toTgt, highF: highs[j] ?? 999 }));
    // Relax the ceiling on the final approach — a warm destination (e.g. TN in
    // July) can't be reached under a strict cap, so allow the descent to converge.
    const distToDest = haversineMi(cur.lat, cur.lon, dest.lat, dest.lon);
    const eff = distToDest < maxDriveMi * 4 ? Math.max(ceilingF, 96) : ceilingF;
    const cool = rows.filter((r) => r.highF <= eff);
    const pool = cool.length ? cool : [rows.slice().sort((a, b) => a.highF - b.highF)[0]];
    // biggest cool jump toward the corridor target (closest-to-target = most progress)
    const pick = pool.sort((a, b) => a.toTgt - b.toTgt)[0];
    seen.add(pick.t.name);
    out.push(pick.t);
    cur = { lat: pick.t.lat, lon: pick.t.lon };
    await new Promise((r) => setTimeout(r, 150)); // pace API calls over a long build
  }
  return out;
}
