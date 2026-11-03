/**
 * Active NWS alerts for the states the route crosses, via the free
 * api.weather.gov alerts feed (CORS-enabled, no key). Filtered to events that
 * matter on the road — wind, winter weather, ice, fog, flooding, storms —
 * because a Beach Hazards Statement won't close I-80.
 */

export type RoadAlert = {
  id: string;
  state: string;
  event: string;
  severity: "Extreme" | "Severe" | "Moderate" | "Minor" | "Unknown";
  headline: string;
  areaDesc: string;
  ends: string | null;
};

/** Per-state 511 / road-condition sites along the corridor. */
export const ROAD_LINKS: { state: string; label: string; url: string }[] = [
  { state: "UT", label: "UDOT Traffic", url: "https://www.udottraffic.utah.gov/" },
  { state: "WY", label: "WYDOT I-80 (closures & wind)", url: "https://www.wyoroad.info/" },
  { state: "NE", label: "Nebraska 511", url: "https://new.511.nebraska.gov/" },
  { state: "MO", label: "MoDOT Traveler Map", url: "https://traveler.modot.org/map/" },
  { state: "IL", label: "Illinois Getting Around", url: "https://www.gettingaroundillinois.com/" },
  { state: "KY", label: "Kentucky GoKY", url: "https://goky.ky.gov/" },
  { state: "TN", label: "TN SmartWay", url: "https://smartway.tn.gov/traffic" },
];

const ROAD_EVENT = /wind|winter|snow|ice|blizzard|freez|frost|fog|dust|storm|flood|tornado|cold|avalanche/i;

const CACHE_KEY = "wayward.alerts.v1";
const MAX_AGE_MS = 30 * 60 * 1000; // NWS alerts move fast — 30 min

const SEV_ORDER: Record<RoadAlert["severity"], number> = {
  Extreme: 0,
  Severe: 1,
  Moderate: 2,
  Minor: 3,
  Unknown: 4,
};

type AlertsCache = { fetchedAt: number; statesKey: string; alerts: RoadAlert[] };

type NwsFeature = {
  id: string;
  properties: {
    event?: string;
    severity?: string;
    headline?: string;
    areaDesc?: string;
    ends?: string | null;
    expires?: string | null;
  };
};

/**
 * Fetch active road-relevant alerts for a list of state codes. Statewide feed —
 * an alert may sit off-route, so it's an advisory list, not a verdict.
 * Returns null on total failure (stale cache beats nothing).
 */
export async function loadAlerts(states: string[]): Promise<RoadAlert[] | null> {
  const uniq = [...new Set(states.map((s) => s.trim().toUpperCase()).filter((s) => /^[A-Z]{2}$/.test(s)))];
  if (uniq.length === 0) return [];
  const statesKey = uniq.sort().join(",");

  let cached: AlertsCache | null = null;
  if (typeof window !== "undefined") {
    try {
      cached = JSON.parse(window.localStorage.getItem(CACHE_KEY) || "null") as AlertsCache | null;
    } catch {
      cached = null;
    }
    if (cached && cached.statesKey === statesKey && Date.now() - cached.fetchedAt < MAX_AGE_MS) {
      return cached.alerts;
    }
  }

  try {
    const res = await fetch(
      `https://api.weather.gov/alerts/active?area=${statesKey}&status=actual&message_type=alert`,
      { headers: { Accept: "application/geo+json" } },
    );
    if (!res.ok) throw new Error(`alerts ${res.status}`);
    const json = await res.json();
    const feats: NwsFeature[] = json.features ?? [];
    const seen = new Set<string>();
    const alerts: RoadAlert[] = [];
    for (const f of feats) {
      const p = f.properties || {};
      const event = p.event || "Alert";
      if (!ROAD_EVENT.test(event)) continue;
      if (seen.has(f.id)) continue;
      seen.add(f.id);
      // NWS doesn't return the state on the alert — recover it from areaDesc/id
      // by matching one of the requested states in the zone codes of the id.
      const state =
        uniq.find((st) => new RegExp(`\\b${st}[CZ]\\d{3}\\b`).test(f.id)) ??
        uniq.find((st) => (p.areaDesc || "").includes(`, ${st}`)) ??
        "";
      const sevRaw = (p.severity || "Unknown") as RoadAlert["severity"];
      alerts.push({
        id: f.id,
        state,
        event,
        severity: SEV_ORDER[sevRaw] != null ? sevRaw : "Unknown",
        headline: p.headline || event,
        areaDesc: p.areaDesc || "",
        ends: p.ends || p.expires || null,
      });
    }
    alerts.sort((a, b) => SEV_ORDER[a.severity] - SEV_ORDER[b.severity] || a.event.localeCompare(b.event));
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ fetchedAt: Date.now(), statesKey, alerts } satisfies AlertsCache),
        );
      } catch {
        /* ignore quota */
      }
    }
    return alerts;
  } catch {
    return cached?.statesKey === statesKey ? cached.alerts : null;
  }
}
