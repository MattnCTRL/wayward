"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTrip } from "@/app/components/TripContext";
import { useLegs } from "@/app/components/LegsContext";
import StopCard from "@/app/components/StopCard";
import NextLegPanel from "@/app/components/NextLegPanel";
import BranchPicker from "@/app/components/BranchPicker";
import { buildGpx } from "@/app/lib/gpx";
import { branches } from "@/app/data/branches";
import { useFuel } from "@/app/components/FuelContext";
import { useLocation } from "@/app/components/LocationContext";
import { useRouteConditions } from "@/app/components/RouteConditionsContext";
import { PADD_LABEL, paddsInTrip } from "@/app/lib/fuel";
import { loadAlerts, ROAD_LINKS, type RoadAlert } from "@/app/lib/alerts";
import { CORRIDOR_STATES } from "@/app/data/trip.data";
import { bearingDeg, compass8, haversineMi } from "@/app/lib/geo";

const MapView = dynamic(() => import("@/app/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-slate-100 text-slate-400">
      Loading map…
    </div>
  ),
});

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-lg font-bold leading-none text-slate-800">{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}

/* --------------------------- settings popover --------------------------- */

function SettingsPanel({ onClose }: { onClose: () => void }) {
  const { trip, settings, updateSettings } = useTrip();
  const { byRegion, loading, error, refresh } = useFuel();

  // Regions the route currently passes through — priced live, per leg.
  const routeRegions = useMemo(() => paddsInTrip(trip.stops), [trip.stops]);

  return (
    <div className="absolute right-0 top-full z-[900] mt-1 w-72 rounded-lg border border-slate-200 bg-white p-3 shadow-xl">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-700">⚙ Trip settings</h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
          ✕
        </button>
      </div>
      <div className="space-y-2 text-sm">
        <label className="block">
          <span className="mb-0.5 block text-[11px] font-medium uppercase text-slate-500">
            Departure date (drives schedule + weather)
          </span>
          <input
            type="date"
            className="w-full rounded border border-slate-300 px-2 py-1"
            value={settings.startDate || ""}
            onChange={(e) =>
              updateSettings({ startDate: e.target.value || undefined })
            }
          />
        </label>
        <div className="grid grid-cols-3 gap-2">
          <label className="block">
            <span className="mb-0.5 block text-[11px] font-medium uppercase text-slate-500">
              Truck MPG (towing)
            </span>
            <input
              type="number"
              step="0.5"
              className="w-full rounded border border-slate-300 px-2 py-1"
              value={settings.mpg}
              onChange={(e) => updateSettings({ mpg: +e.target.value || 13 })}
            />
          </label>
          <label className="block">
            <span className="mb-0.5 block text-[11px] font-medium uppercase text-slate-500">
              Gas $/gal (fallback)
            </span>
            <input
              type="number"
              step="0.05"
              className="w-full rounded border border-slate-300 px-2 py-1"
              value={settings.fuelPrice}
              onChange={(e) =>
                updateSettings({ fuelPrice: +e.target.value || 4 })
              }
            />
          </label>
          <label className="block">
            <span className="mb-0.5 block text-[11px] font-medium uppercase text-slate-500">
              Speed factor
            </span>
            <input
              type="number"
              step="0.05"
              className="w-full rounded border border-slate-300 px-2 py-1"
              value={settings.speedFactor}
              onChange={(e) =>
                updateSettings({ speedFactor: +e.target.value || 1.2 })
              }
            />
          </label>
        </div>
        <p className="text-[11px] leading-4 text-slate-400">
          Speed factor scales car drive-times up for towing (1.2 = 20% slower —
          the 55 mph U-Haul discipline). Fuel figures use MPG × regular gas.
        </p>

        {/* live regional regular gas from the EIA open API — auto-applied per leg */}
        <div className="rounded-md border border-slate-200 bg-slate-50 p-2">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              ⛽ Live regular gas by region (EIA)
            </span>
            <button
              onClick={refresh}
              disabled={loading}
              className="shrink-0 rounded bg-sky-600 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {loading ? "…" : "↻ Refresh"}
            </button>
          </div>
          {routeRegions.length === 0 ? (
            <p className="text-[11px] text-slate-400">
              No recognized U.S. regions on the route yet.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {routeRegions.map((r) => {
                const q = byRegion[r];
                return (
                  <li key={r} className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-600">{PADD_LABEL[r]}</span>
                    <span className={q ? "font-semibold text-emerald-700" : "text-slate-400"}>
                      {q ? `$${q.price.toFixed(2)} · ${q.period}` : "—"}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          {error && <p className="mt-1 text-[11px] leading-4 text-rose-600">{error}</p>}
          <p className="mt-1 text-[10px] leading-4 text-slate-400">
            Each leg is priced by the region it ends in; regions load automatically
            as your route changes. Weekly average, not per-station. Regions without a
            live price fall back to the value above. Needs a free EIA_API_KEY in
            .env.local.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- my location ------------------------------ */

function LocationPanel() {
  const { fix, status, error, following, setFollowing, start } = useLocation();
  const { trip, setStartHere, headFromHere } = useTrip();

  const stops = trip.stops.filter(
    (s) => s.kind !== "via" && !s.name?.startsWith("📍"),
  );
  let nearest: (typeof stops)[number] | null = null;
  let nearestMi = Infinity;
  if (fix) {
    for (const s of stops) {
      const d = haversineMi(fix.lat, fix.lon, s.lat, s.lon);
      if (d < nearestMi) {
        nearestMi = d;
        nearest = s;
      }
    }
  }
  const passed = fix && nearest ? stops.indexOf(nearest) : 0;
  const dest = stops[stops.length - 1] ?? null;
  const destMi = fix && dest ? haversineMi(fix.lat, fix.lon, dest.lat, dest.lon) : null;
  const heading =
    fix && nearest ? compass8(bearingDeg(fix.lat, fix.lon, nearest.lat, nearest.lon)) : "";
  const mph = fix?.speedMps != null ? Math.round(fix.speedMps * 2.23694) : null;
  const accM = fix?.accuracyM ?? 0;
  const accLabel =
    accM < 1609 ? `±${Math.round(accM * 3.281)} ft` : `±${(accM / 1609.34).toFixed(1)} mi`;
  const coarse = accM > 500; // ≳0.3 mi — likely a Wi-Fi/IP fix, not GPS

  return (
    <div className="rounded-lg border border-sky-200 bg-sky-50">
      <div className="flex items-center justify-between gap-2 p-3">
        <span className="text-sm font-semibold text-sky-900">📍 My location</span>
        <button
          onClick={() => (fix ? setFollowing(!following) : start())}
          className={`shrink-0 rounded px-2.5 py-1 text-xs font-semibold ${
            following
              ? "bg-sky-600 text-white"
              : "border border-sky-300 bg-white text-sky-700 hover:bg-sky-100"
          }`}
        >
          {status === "locating"
            ? "Locating…"
            : status === "error"
              ? "Retry"
              : fix
                ? following
                  ? "🎯 Following"
                  : "Follow on map"
                : "Locate me"}
        </button>
      </div>
      <div className="border-t border-sky-200 px-3 pb-3 pt-2">
        {(status === "denied" || status === "unsupported" || status === "error") && error && (
          <p className="text-[12px] leading-4 text-rose-700">{error}</p>
        )}
        {status === "idle" && (
          <p className="text-[12px] leading-4 text-slate-500">
            Tap <b>Locate me</b> to show your live position on the map and re-anchor the
            trip to where you are. Needs https — on iPad, open the deployed site.
          </p>
        )}
        {(status === "locating" || status === "active") && !fix && (
          <p className="text-[12px] text-slate-500">Getting a fix…</p>
        )}
        {fix && (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-slate-600">
              <span className="font-mono">
                {fix.lat.toFixed(4)}, {fix.lon.toFixed(4)}
              </span>
              <span className={coarse ? "text-amber-700" : "text-emerald-700"}>{accLabel}</span>
              {mph != null && mph > 1 && <span>🛻 {mph} mph</span>}
            </div>
            {coarse && (
              <p className="text-[11px] leading-4 text-amber-700">
                Approximate fix — Wi-Fi-only iPads have no GPS chip. An iPhone or cellular
                iPad will track much more precisely.
              </p>
            )}
            {nearest && (
              <div className="text-[12px] text-slate-700">
                Nearest stop: <b>{nearest.name}</b> — {nearestMi.toFixed(1)} mi {heading}
              </div>
            )}
            {dest && destMi != null && nearest?.id !== dest.id && (
              <div className="text-[12px] text-slate-700">
                Destination: <b>{dest.name}</b> — {Math.round(destMi)} mi
              </div>
            )}
            <div className="mt-1 space-y-1">
              <button
                onClick={() => {
                  if (
                    confirm(
                      `Re-route from your location? This drops the ${passed} stop${passed === 1 ? "" : "s"} you've already passed and keeps ${stops.length - passed} ahead${dest ? ` (on to ${dest.name.split(",")[0]})` : ""}.`,
                    )
                  )
                    headFromHere(fix.lat, fix.lon);
                }}
                className="w-full rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                🧭 Re-route from here{passed > 0 ? ` — trim ${passed} passed` : ""}
              </button>
              <button
                onClick={() => {
                  if (
                    confirm("Insert your current location as a new first stop (keeps all stops)?")
                  )
                    setStartHere(fix.lat, fix.lon);
                }}
                className="w-full rounded px-3 py-1 text-[11px] font-medium text-slate-500 hover:bg-slate-100"
              >
                or just set as start, keep all stops
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------ route conditions check ------------------------ */

function RouteConditionsPanel() {
  const { cond, loading } = useRouteConditions();
  const [open, setOpen] = useState(true);
  const fmt = (m: number) => m.toLocaleString();

  // Route sampling not back yet, or the fetch failed → say so honestly.
  // NEVER claim "calm the whole way" without road data.
  if (!cond || cond.peakGustMph == null) {
    return loading ? (
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[12px] text-slate-500">
        🌬 Checking wind, snow & cold along the road…
      </div>
    ) : (
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[12px] text-slate-500">
        🌬 Road conditions unavailable — retrying on the next route change.
      </div>
    );
  }

  const { peakGustMph, maxSnowIn, minLowF, riskSpans } = cond;
  const hasAlert = riskSpans.some((s) => s.risk === "alert");
  const allCalm = riskSpans.length === 0;
  const tone = allCalm
    ? "border-emerald-200 bg-emerald-50"
    : hasAlert
      ? "border-rose-200 bg-rose-50"
      : "border-amber-200 bg-amber-50";
  const toneText = allCalm ? "text-emerald-900" : hasAlert ? "text-rose-900" : "text-amber-900";
  const toneSub = allCalm ? "text-emerald-700" : hasAlert ? "text-rose-700" : "text-amber-700";

  return (
    <div className={`rounded-lg border ${tone}`}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between p-3 text-left"
      >
        <span className={`text-sm font-semibold ${toneText}`}>
          🌬 Trailer conditions — next 5 days
          <span className={`ml-2 text-xs font-normal ${toneSub}`}>
            {allCalm ? `calm · gusts ≤ ${peakGustMph} mph` : `peak gusts ${peakGustMph} mph`}
          </span>
        </span>
        <span className={toneSub}>{open ? "▾" : "▸"}</span>
      </button>
      {open && (
        <div className="border-t border-slate-200/60 px-3 pb-3 pt-2 text-sm">
          <p className="text-slate-700">
            {allCalm
              ? `✓ The road between your stops — not just the endpoints — stays under 35 mph gusts, essentially snow-free, and above ${minLowF ?? "?"}°F lows. Tow-friendly the whole way.`
              : `The road crosses ${riskSpans.length} stretch${riskSpans.length > 1 ? "es" : ""} that deserve${riskSpans.length > 1 ? "" : "s"} respect with a 5x8 behind you:`}
          </p>
          {!allCalm && (
            <ul className="mt-1.5 space-y-1">
              {riskSpans.slice(0, 6).map((h, i) => (
                <li key={i} className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="min-w-0 truncate text-slate-700">
                    {h.label ?? `mile ${fmt(h.fromMi)}–${fmt(h.toMi)}`}
                    {h.label && (
                      <span className="text-slate-400">
                        {" "}
                        · {fmt(h.fromMi)}–{fmt(h.toMi)} mi
                      </span>
                    )}
                  </span>
                  <span
                    className={`shrink-0 font-semibold ${h.risk === "alert" ? "text-rose-700" : "text-amber-700"}`}
                  >
                    {h.reason}
                  </span>
                </li>
              ))}
              {riskSpans.length > 6 && (
                <li className="text-[11px] text-slate-400">
                  +{riskSpans.length - 6} more stretches…
                </li>
              )}
            </ul>
          )}
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] text-slate-500">
            <span>💨 peak gust <b>{peakGustMph} mph</b></span>
            {maxSnowIn != null && maxSnowIn > 0 && (
              <span>❄️ up to <b>{maxSnowIn}&quot;</b> snow</span>
            )}
            {minLowF != null && (
              <span>🥶 coldest low <b>{minLowF}°F</b></span>
            )}
          </div>
          <p className="mt-1.5 text-[10px] leading-4 text-slate-400">
            Worst case over the NEXT 5 DAYS, sampled every ~50 mi ALONG the driven route.
            Amber = gusts ≥35 mph, snow ≥0.5&quot;, or lows ≤15°F. Red = gusts ≥45, snow ≥2&quot;,
            or ≤0°F — park the trailer. WYDOT restricts light trailers near those gusts.
          </p>
        </div>
      )}
    </div>
  );
}

/* ------------------------- NWS road advisories -------------------------- */

const SEV_STYLE: Record<RoadAlert["severity"], string> = {
  Extreme: "bg-rose-600 text-white",
  Severe: "bg-rose-100 text-rose-800",
  Moderate: "bg-amber-100 text-amber-800",
  Minor: "bg-slate-100 text-slate-600",
  Unknown: "bg-slate-100 text-slate-500",
};

function AdvisoriesPanel() {
  const { trip } = useTrip();
  const [alerts, setAlerts] = useState<RoadAlert[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  const states = useMemo(() => {
    const set = new Set(CORRIDOR_STATES);
    for (const s of trip.stops) if (s.state) set.add(s.state.trim().toUpperCase());
    return [...set];
  }, [trip.stops]);
  const statesKey = states.join(",");

  useEffect(() => {
    let alive = true;
    setFailed(false);
    loadAlerts(statesKey.split(",")).then((a) => {
      if (!alive) return;
      if (a === null) setFailed(true);
      else setAlerts(a);
    });
    return () => {
      alive = false;
    };
  }, [statesKey]);

  const n = alerts?.length ?? 0;
  const worst = alerts?.[0]?.severity;
  const badge =
    alerts == null
      ? failed
        ? "feed unreachable"
        : "checking…"
      : n === 0
        ? "none active"
        : `${n} active`;

  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between p-3 text-left"
      >
        <span className="text-sm font-semibold text-slate-800">
          ⚠️ Road advisories (NWS)
          <span
            className={`ml-2 rounded px-1.5 py-0.5 text-xs font-normal ${
              n > 0 ? SEV_STYLE[worst ?? "Minor"] : "text-slate-400"
            }`}
          >
            {badge}
          </span>
        </span>
        <span className="text-slate-400">{open ? "▾" : "▸"}</span>
      </button>
      {open && (
        <div className="border-t border-slate-100 px-3 pb-3 pt-2 text-sm">
          {alerts == null && !failed && (
            <p className="text-[12px] text-slate-400">Fetching active alerts…</p>
          )}
          {failed && (
            <p className="text-[12px] text-rose-600">
              Couldn&apos;t reach api.weather.gov — use the state links below.
            </p>
          )}
          {alerts != null && n === 0 && (
            <p className="text-[12px] text-emerald-700">
              ✓ No active road-weather alerts in {states.join(", ")}.
            </p>
          )}
          {alerts != null && n > 0 && (
            <ul className="space-y-1.5">
              {alerts.slice(0, 10).map((a) => (
                <li key={a.id} className="text-[12px] leading-4">
                  <span
                    className={`mr-1.5 rounded px-1 py-0.5 text-[10px] font-semibold uppercase ${SEV_STYLE[a.severity]}`}
                  >
                    {a.state || a.severity}
                  </span>
                  <span className="font-medium text-slate-700">{a.event}</span>
                  <span className="text-slate-400"> — {a.areaDesc.split(";").slice(0, 3).join(";")}{a.areaDesc.split(";").length > 3 ? "…" : ""}</span>
                </li>
              ))}
              {n > 10 && <li className="text-[11px] text-slate-400">+{n - 10} more…</li>}
            </ul>
          )}
          <p className="mt-2 text-[10px] leading-4 text-slate-400">
            Statewide NWS feed filtered to road-relevant events (wind, winter, ice, flood,
            fog) — an alert can sit off-route. Refreshes every 30 min.
          </p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
            {ROAD_LINKS.map((l) => (
              <a
                key={l.state}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-sky-600 hover:underline"
              >
                {l.state}: {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------- interactive checklist ------------------------ */

const CHECKS_KEY = "wayward.checks.v1";

function useChecks(): [Set<string>, (k: string) => void] {
  const [checks, setChecks] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKS_KEY);
      if (raw) setChecks(new Set(JSON.parse(raw) as string[]));
    } catch {
      /* ignore */
    }
  }, []);
  const toggle = (k: string) => {
    setChecks((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      try {
        window.localStorage.setItem(CHECKS_KEY, JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  };
  return [checks, toggle];
}

function OverviewPanel() {
  const { trip } = useTrip();
  const ov = trip.overview;
  const [open, setOpen] = useState(false);
  const [checks, toggleCheck] = useChecks();
  if (!ov) return null;

  const done = ov.opsChecklist.filter((_, i) => checks.has(`ops-${i}`)).length;

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between p-3 text-left"
      >
        <span className="text-sm font-semibold text-amber-900">
          🧊 Trip briefing — weather, towing & charging
          <span className="ml-2 text-xs font-normal text-amber-700">
            checklist {done}/{ov.opsChecklist.length}
          </span>
        </span>
        <span className="text-amber-700">{open ? "▾" : "▸"}</span>
      </button>
      {open && (
        <div className="space-y-3 border-t border-amber-200 p-3 text-sm text-slate-700">
          {ov.weatherAdvice && (
            <Block title="Weather & season">{ov.weatherAdvice}</Block>
          )}
          {ov.towingAdvice && <Block title="Towing the 5x8">{ov.towingAdvice}</Block>}
          {ov.chargingAdvice && (
            <Block title="Model Y / Superchargers">{ov.chargingAdvice}</Block>
          )}
          {ov.opsChecklist && ov.opsChecklist.length > 0 && (
            <Block title="Ops checklist (tap to check off)">
              <ul className="space-y-1">
                {ov.opsChecklist.map((l, i) => {
                  const k = `ops-${i}`;
                  const checked = checks.has(k);
                  return (
                    <li key={i}>
                      <button
                        onClick={() => toggleCheck(k)}
                        className={`flex w-full items-start gap-2 rounded p-1 text-left hover:bg-amber-100/60 ${
                          checked ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                            checked
                              ? "border-emerald-500 bg-emerald-500 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {checked ? "✓" : ""}
                        </span>
                        <span className={checked ? "line-through" : ""}>{l}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Block>
          )}
          {ov.generalCautions && ov.generalCautions.length > 0 && (
            <Block title="General cautions">
              <ul className="list-disc pl-4">
                {ov.generalCautions.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </Block>
          )}
        </div>
      )}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
        {title}
      </div>
      <div className="text-slate-600">{children}</div>
    </div>
  );
}

/* --------------------------------- shell -------------------------------- */

export default function Planner() {
  const {
    trip,
    addStopAfter,
    reorderStop,
    resetToSeed,
    importTrip,
    exportTrip,
    selectedId,
  } = useTrip();
  const { legs, progress, totals } = useLegs();
  const fileRef = useRef<HTMLInputElement>(null);
  const [mobileView, setMobileView] = useState<"list" | "map">("list");
  const [showSettings, setShowSettings] = useState(false);
  const [showBranches, setShowBranches] = useState(false);

  // Header subtitle + legend derived from the CURRENT trip (not hardcoded).
  const routeTitle = useMemo(() => {
    const rs = trip.stops.filter((s) => s.kind !== "via");
    if (rs.length === 0) return "";
    const lbl = (s: (typeof rs)[number]) =>
      s.name.startsWith("📍") ? "You" : s.name.split(",")[0];
    return rs.length >= 2 ? `${lbl(rs[0])} → ${lbl(rs[rs.length - 1])}` : lbl(rs[0]);
  }, [trip.stops]);
  const hasStarbase = useMemo(
    () => trip.stops.some((s) => /starbase|boca chica/i.test(s.name)),
    [trip.stops],
  );

  // --- drag-to-reorder stops (pointer-based → works on touch + mouse) ---
  const rowRefs = useRef<Map<string, HTMLElement>>(new Map());
  const draggingIdRef = useRef<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const startDrag = useCallback((id: string, e: React.PointerEvent) => {
    e.preventDefault();
    draggingIdRef.current = id;
    setDraggingId(id);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* pointer capture is best-effort */
    }
  }, []);

  useEffect(() => {
    if (!draggingId) return;
    const onMove = (e: PointerEvent) => {
      const id = draggingIdRef.current;
      if (!id) return;
      const y = e.clientY;
      // insertion index = how many *other* rows sit above the pointer
      let target = 0;
      for (const s of trip.stops) {
        if (s.id === id) continue;
        const el = rowRefs.current.get(s.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (y > r.top + r.height / 2) target++;
      }
      const cur = trip.stops.findIndex((s) => s.id === id);
      if (cur !== -1 && target !== cur) reorderStop(id, target);
    };
    const onEnd = () => {
      draggingIdRef.current = null;
      setDraggingId(null);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
    };
  }, [draggingId, trip.stops, reorderStop]);

  const overnights = useMemo(
    () => trip.stops.filter((s) => s.kind !== "via").length,
    [trip.stops],
  );

  function download(name: string, content: string, type: string) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  function doImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importTrip(String(reader.result));
      if (!res.ok) alert("Import failed: " + res.error);
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div className="flex h-screen flex-col">
      {/* header */}
      <header className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-200 bg-white px-4 py-2">
        <div className="mr-auto">
          <h1 className="text-base font-bold text-slate-800">
            🧭 Wayward
            <span className="ml-2 hidden font-normal text-slate-400 sm:inline">
              {routeTitle}
            </span>
          </h1>
          {progress < 1 && (
            <div className="text-[10px] text-slate-400">
              routing roads… {Math.round(progress * 100)}%
            </div>
          )}
        </div>
        <div className="flex items-center gap-4">
          <Stat value={`${overnights}`} label="stops" />
          <Stat
            value={totals.routedMi.toLocaleString()}
            label={totals.allRouted ? "road mi" : "mi (est)"}
          />
          <Stat value={`${totals.routedH}`} label="drive hrs" />
          <Stat value={`$${totals.fuelCost}`} label={`${totals.fuelGal} gal`} />
        </div>
        <div className="relative flex items-center gap-1.5">
          {branches.length > 0 && (
            <button
              onClick={() => setShowBranches(true)}
              className="rounded bg-violet-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-700"
            >
              🛣 Route options
            </button>
          )}
          <button
            onClick={() => addStopAfter(selectedId)}
            className="rounded bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
          >
            + Stop
          </button>
          <button
            onClick={() => setShowSettings((s) => !s)}
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            ⚙
          </button>
          <button
            onClick={() =>
              download("wayward-trip.json", exportTrip(), "application/json")
            }
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            JSON
          </button>
          <button
            onClick={() =>
              download("wayward-route.gpx", buildGpx(trip, legs), "application/gpx+xml")
            }
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
            title="GPX waypoints + road track for offline nav apps"
          >
            GPX
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            Import
          </button>
          <button
            onClick={() => {
              if (
                confirm(
                  "Clear the trip and start fresh? Keeps your current location; removes all other stops.",
                )
              )
                resetToSeed();
            }}
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            Reset
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={doImport}
            className="hidden"
          />
          {showSettings && (
            <SettingsPanel onClose={() => setShowSettings(false)} />
          )}
        </div>
      </header>

      {/* mobile view toggle */}
      <div className="flex shrink-0 border-b border-slate-200 bg-white md:hidden">
        <button
          onClick={() => setMobileView("list")}
          className={`flex-1 py-2.5 text-sm font-semibold ${
            mobileView === "list"
              ? "border-b-2 border-sky-600 text-sky-700"
              : "text-slate-500"
          }`}
        >
          ☰ Stops
        </button>
        <button
          onClick={() => setMobileView("map")}
          className={`flex-1 py-2.5 text-sm font-semibold ${
            mobileView === "map"
              ? "border-b-2 border-sky-600 text-sky-700"
              : "text-slate-500"
          }`}
        >
          🗺 Map
        </button>
      </div>

      {/* body */}
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <aside
          className={`thin-scroll w-full flex-1 flex-col overflow-y-auto border-r border-slate-200 bg-slate-50 md:w-[400px] md:flex-none ${
            mobileView === "map" ? "hidden md:flex" : "flex"
          }`}
        >
          <div className="space-y-2 p-3">
            <LocationPanel />
            <RouteConditionsPanel />
            <AdvisoriesPanel />
            <NextLegPanel />
            <OverviewPanel />
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-1 pt-1 text-[10px] text-slate-400">
              <Legend color="#059669" label="start" />
              {hasStarbase && <Legend color="#7c3aed" label="Starbase" />}
              <Legend color="#e11d48" label="end" />
              <span className="text-slate-400">· trailer risk:</span>
              <Legend color="#0ea5e9" label="calm" />
              <Legend color="#f59e0b" label="caution" />
              <Legend color="#e11d48" label="alert" />
              <span className="text-slate-400">· ⚡ supercharger · ⛽ gas</span>
              <span className="ml-auto">drag pins & ◆ vias</span>
            </div>
            {trip.stops.map((s, i) => (
              <StopCard
                key={s.id}
                stop={s}
                index={i}
                drag={{
                  isDragging: draggingId === s.id,
                  registerRef: (el) => {
                    if (el) rowRefs.current.set(s.id, el);
                    else rowRefs.current.delete(s.id);
                  },
                  onHandleDown: (e) => startDrag(s.id, e),
                }}
              />
            ))}
            <button
              onClick={() => addStopAfter(null)}
              className="w-full rounded-lg border border-dashed border-slate-300 py-2 text-xs text-slate-500 hover:border-sky-400 hover:text-sky-600"
            >
              + Add a stop at the end
            </button>
          </div>
        </aside>

        <main
          className={`relative min-h-0 min-w-0 flex-1 ${
            mobileView === "list" ? "hidden md:block" : "block"
          }`}
        >
          <MapView />
        </main>
      </div>

      {showBranches && <BranchPicker onClose={() => setShowBranches(false)} />}
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span
        className="inline-block h-2.5 w-2.5 rounded-full"
        style={{ background: color }}
      />
      {label}
    </span>
  );
}
