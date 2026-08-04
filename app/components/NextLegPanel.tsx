"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTrip } from "@/app/components/TripContext";
import { useLocation } from "@/app/components/LocationContext";
import { useNextLeg } from "@/app/components/NextLegContext";
import {
  buildCoolRoute,
  buildCoolRouteTo,
  planNextLeg,
  type Priority,
} from "@/app/lib/legPlanner";
import { geoLabel, geocodePlace, type GeoResult } from "@/app/lib/geocode";

function heatClass(f: number | null) {
  if (f == null) return "bg-slate-100 text-slate-500";
  if (f >= 100) return "bg-rose-200 text-rose-800";
  if (f >= 90) return "bg-amber-200 text-amber-900";
  if (f >= 80) return "bg-yellow-100 text-yellow-800";
  return "bg-sky-100 text-sky-700";
}

const PRIORITIES: { key: Priority; label: string }[] = [
  { key: "cool", label: "Coolest" },
  { key: "balanced", label: "Balanced" },
  { key: "progress", label: "Progress" },
];

export default function NextLegPanel() {
  const { trip, settings, updateSettings, addNextStop, stripToDestinations, applyCoolRoute } =
    useTrip();
  const { fix } = useLocation();
  const { options, setOptions, setFocus } = useNextLeg();

  const dests = useMemo(
    () => trip.stops.filter((s) => s.kind !== "via" && !s.name?.startsWith("📍")),
    [trip.stops],
  );
  const defaultDestId = useMemo(() => {
    const sb = dests.find((s) => /starbase|boca chica/i.test(s.name));
    return sb?.id ?? dests[dests.length - 1]?.id ?? "";
  }, [dests]);

  const [destId, setDestId] = useState("");
  const [maxDriveH, setMaxDriveH] = useState(3);
  const maxHighF = settings.maxComfortF ?? 90; // shared heat ceiling
  const [priority, setPriority] = useState<Priority>("cool");
  const [loading, setLoading] = useState(false);
  const [building, setBuilding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Free-text final destination (geocoded) — you're no longer stuck with Franklin.
  const [destQuery, setDestQuery] = useState("");
  const [destResults, setDestResults] = useState<GeoResult[]>([]);
  const [destination, setDestination] = useState<GeoResult | null>(null);
  const [searching, setSearching] = useState(false);

  async function searchDest() {
    if (destQuery.trim().length < 2) return;
    setSearching(true);
    try {
      setDestResults(await geocodePlace(destQuery));
    } finally {
      setSearching(false);
    }
  }

  const allHot = options.length > 0 && options.every((o) => o.highF != null && o.highF > maxHighF);
  // The coolest picks may head AWAY from the destination (up the coast/north)
  // because the direct line is desert — surface that reasoning, don't hide it.
  const coolDetour =
    options.length > 0 && priority === "cool" && (options[0]?.progressMi ?? 0) < 40;

  // Auto-scroll results into view — they render below the fold otherwise.
  const resultsRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (options.length > 0) {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [options]);

  const dest = dests.find((s) => s.id === (destId || defaultDestId)) ?? null;

  const origin =
    fix ??
    (() => {
      const pin = trip.stops.find((s) => s.name?.startsWith("📍")) ?? trip.stops[0];
      return pin ? { lat: pin.lat, lon: pin.lon } : null;
    })();

  async function run() {
    if (!origin || !dest) return;
    setLoading(true);
    setError(null);
    setOptions([]);
    try {
      const opts = await planNextLeg(
        { lat: origin.lat, lon: origin.lon },
        { lat: dest.lat, lon: dest.lon },
        { maxDriveH, maxHighF, priority, speedFactor: settings.speedFactor, limit: 4 },
      );
      setOptions(opts);
      if (opts.length === 0) setError("No candidates in range — try a longer max drive.");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  // One click → a whole multi-stop COOL route. With a destination it routes the
  // long cool way TO it; without one it just follows the cool corridor north.
  async function buildCool() {
    if (!origin) return;
    setBuilding(true);
    setError(null);
    setOptions([]);
    try {
      // Resolve a typed-but-not-picked destination so "franklin tn" + click just works.
      let dest = destination;
      if (!dest && destQuery.trim().length >= 2) {
        const results = await geocodePlace(destQuery);
        if (results.length === 0) {
          setError(`Couldn't find "${destQuery.trim()}" — try a city like "Franklin, TN".`);
          return;
        }
        dest = results[0];
        setDestination(dest);
        setDestResults([]);
      }

      // Always start the route at YOUR location — never the old seed's first stop.
      const stops: { name: string; lat: number; lon: number; state?: string }[] = [
        { name: "📍 Current location", lat: origin.lat, lon: origin.lon },
      ];
      if (dest) {
        const chain = await buildCoolRouteTo(
          { lat: origin.lat, lon: origin.lon },
          { lat: dest.lat, lon: dest.lon },
          { maxDriveH, ceilingF: maxHighF, maxHops: 40 },
        );
        stops.push(...chain.map((t) => ({ name: t.name, lat: t.lat, lon: t.lon, state: t.state })));
        stops.push({ name: dest.name, lat: dest.lat, lon: dest.lon, state: dest.admin1 });
      } else {
        const chain = await buildCoolRoute(
          { lat: origin.lat, lon: origin.lon },
          { maxDriveH, ceilingF: maxHighF, hops: 6 },
        );
        stops.push(...chain.map((t) => ({ name: t.name, lat: t.lat, lon: t.lon, state: t.state })));
      }
      if (stops.length === 0) {
        setError("Couldn't build a route — try a longer max drive.");
        return;
      }
      applyCoolRoute(stops);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBuilding(false);
    }
  }

  const inputCls =
    "w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm outline-none focus:border-emerald-500";

  return (
    <div className="rounded-lg border border-emerald-200 bg-emerald-50">
      <div className="flex items-center justify-between gap-2 p-3">
        <span className="text-sm font-semibold text-emerald-900">🧭 Next leg advisor</span>
        <button
          onClick={() => {
            if (confirm("Clear the pre-planned route? Keeps your current location and your final destination — you'll plan the cool legs between them from here."))
              stripToDestinations();
          }}
          className="shrink-0 rounded border border-emerald-300 bg-white px-2 py-0.5 text-[11px] font-medium text-emerald-700 hover:bg-emerald-100"
          title="Drop the rigid pre-planned stops; keep your destinations"
        >
          clear old route
        </button>
      </div>

      <div className="space-y-2 border-t border-emerald-200 px-3 pb-3 pt-2">
        {/* final destination — type any place, no longer stuck with Franklin */}
        <div>
          <span className="mb-0.5 block text-[11px] font-medium uppercase text-emerald-800">
            Final destination (optional)
          </span>
          {destination ? (
            <div className="flex items-center gap-2 rounded border border-emerald-300 bg-white px-2 py-1 text-sm">
              <span className="min-w-0 flex-1 truncate font-medium text-emerald-800">
                📍 {geoLabel(destination)}
              </span>
              <button
                onClick={() => {
                  setDestination(null);
                  setDestQuery("");
                }}
                className="shrink-0 text-slate-400 hover:text-rose-600"
                title="Clear destination"
              >
                ✕
              </button>
            </div>
          ) : (
            <>
              <div className="flex gap-1">
                <input
                  className={inputCls}
                  value={destQuery}
                  placeholder="e.g. Bozeman, MT or Bend, OR"
                  onChange={(e) => setDestQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && searchDest()}
                />
                <button
                  onClick={searchDest}
                  disabled={searching}
                  className="shrink-0 rounded bg-emerald-600 px-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  {searching ? "…" : "🔍"}
                </button>
              </div>
              {destResults.length > 0 && (
                <ul className="mt-1 overflow-hidden rounded border border-slate-200">
                  {destResults.map((g, i) => (
                    <li key={i}>
                      <button
                        onClick={() => {
                          setDestination(g);
                          setDestResults([]);
                          setDestQuery("");
                        }}
                        className="block w-full px-2 py-1 text-left text-[12px] text-slate-700 hover:bg-emerald-50"
                      >
                        {geoLabel(g)}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>

        {/* PRIMARY: one click → a whole cool route on the map */}
        <button
          onClick={buildCool}
          disabled={building || !origin}
          className="w-full rounded-md bg-sky-600 px-3 py-2.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-50"
        >
          {building
            ? "Building your cool route… (up to a minute)"
            : destination
              ? `🧊 Build cool route to ${geoLabel(destination)}`
              : destQuery.trim().length >= 2
                ? `🧊 Build cool route to ${destQuery.trim()}`
                : "🧊 Build a cool route (north)"}
        </button>
        <p className="text-[10px] leading-4 text-slate-500">
          {destination || destQuery.trim().length >= 2
            ? `Routes the cool way to ${destination ? geoLabel(destination) : destQuery.trim()} — north to escape the heat, then east — keeping stops under ${maxHighF}°F. Long, but cool. Replaces the current route (~1 min to build).`
            : `Lays cool stops up the coast/north. Type a destination above to route cool all the way there.`}
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <label className="block">
            <span className="mb-0.5 block text-[11px] font-medium uppercase text-emerald-800">
              Max drive (h)
            </span>
            <input
              type="number"
              step="0.5"
              min="0.5"
              className={inputCls}
              value={maxDriveH}
              onChange={(e) => setMaxDriveH(+e.target.value || 3)}
            />
          </label>
          <label className="block">
            <span className="mb-0.5 block text-[11px] font-medium uppercase text-emerald-800">
              Keep under (°F)
            </span>
            <input
              type="number"
              step="1"
              className={inputCls}
              value={maxHighF}
              onChange={(e) => updateSettings({ maxComfortF: +e.target.value || 90 })}
            />
          </label>
        </div>

        <div className="border-t border-emerald-100 pt-2 text-[11px] font-semibold uppercase text-emerald-800">
          — or find one stop at a time —
        </div>
        {/* controls */}
        <label className="block">
          <span className="mb-0.5 block text-[11px] font-medium uppercase text-emerald-800">
            Heading toward
          </span>
          <select
            className={inputCls}
            value={destId || defaultDestId}
            onChange={(e) => setDestId(e.target.value)}
          >
            {dests.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <div>
          <span className="mb-0.5 block text-[11px] font-medium uppercase text-emerald-800">
            Priority
          </span>
          <div className="flex gap-1">
            {PRIORITIES.map((p) => (
              <button
                key={p.key}
                onClick={() => setPriority(p.key)}
                className={`flex-1 rounded px-2 py-1 text-xs font-semibold ${
                  priority === p.key
                    ? "bg-emerald-600 text-white"
                    : "border border-emerald-300 bg-white text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={run}
          disabled={loading || !origin || !dest}
          className="w-full rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? "Finding options…" : "Find my next-leg options"}
        </button>
        {!origin && (
          <p className="text-[11px] text-amber-700">
            Tap <b>Locate me</b> above first, so I know where you are starting from.
          </p>
        )}
        {error && <p className="text-[11px] text-rose-700">{error}</p>}

        {allHot && (
          <p className="rounded bg-rose-100 px-2 py-1 text-[11px] leading-4 text-rose-800">
            ⚠ Nothing under {maxHighF}°F within {maxDriveH} h — these are just the
            coolest options in range. Consider a shorter hop, a rest day in the AC, or
            aiming a cooler direction.
          </p>
        )}

        {coolDetour && (
          <p className="rounded bg-sky-50 px-2 py-1 text-[11px] leading-4 text-sky-800">
            🌲 <b>Recommending the cooler path.</b> The coolest stops head up the coast /
            north — driving straight toward {dest?.name.split(",")[0] ?? "your destination"}{" "}
            would cross 100°+ desert. This keeps you and the dog under {maxHighF}°F, per your
            protocol. Take the ★ top pick and repeat each leg to follow the cool corridor.
          </p>
        )}

        {/* results */}
        {options.length > 0 && (
          <ul ref={resultsRef} className="space-y-2 pt-1">
            {options.map((o, i) => (
              <li
                key={o.town.name + o.town.lat}
                onMouseEnter={() => setFocus(o.town.name)}
                onMouseLeave={() => setFocus(null)}
                className={`rounded-md border bg-white p-2 ${
                  i === 0 ? "border-emerald-400 shadow-sm" : "border-slate-200"
                }`}
              >
                <div className="flex items-center gap-2">
                  {i === 0 && (
                    <span className="shrink-0 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      ★ Top
                    </span>
                  )}
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">
                    {o.town.name}
                  </span>
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold ${heatClass(o.highF)}`}
                  >
                    {o.highF != null ? `${o.highF}°F` : "—"}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">{o.reasons.join(" · ")}</div>
                {o.rest ? (
                  <div
                    className={`mt-1 rounded px-1.5 py-0.5 text-[11px] ${
                      o.rest.policy?.policy === "allowed" || o.rest.policy?.policy === "limited"
                        ? "bg-emerald-50 text-emerald-800"
                        : o.rest.policy?.policy === "prohibited"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-amber-50 text-amber-800"
                    }`}
                    title={o.rest.policy?.note ?? ""}
                  >
                    🅿 <b>{o.rest.name}</b> · {o.rest.distMi} mi ·{" "}
                    {o.rest.policy
                      ? o.rest.policy.policy === "allowed"
                        ? `🌙 ${o.rest.state} overnight OK`
                        : o.rest.policy.policy === "limited"
                          ? `🌙 ${o.rest.state} overnight (${o.rest.policy.maxHours}h limit)`
                          : o.rest.policy.policy === "prohibited"
                            ? `⛔ ${o.rest.state}: no overnight`
                            : `❓ ${o.rest.state}: verify signs`
                      : "verify overnight rules"}
                  </div>
                ) : (
                  <div className="mt-1 text-[11px] text-slate-400">
                    🌙 no rest area within ~30 mi
                  </div>
                )}
                {o.sights.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {o.sights.slice(0, 4).map((s) => (
                      <span
                        key={s.title}
                        className="rounded bg-violet-100 px-1.5 py-0.5 text-[10px] text-violet-700"
                        title={`${(s.distM / 1609.34).toFixed(1)} mi from town center`}
                      >
                        📸 {s.title}
                      </span>
                    ))}
                  </div>
                )}
                <button
                  onClick={() => {
                    addNextStop({
                      name: o.town.state ? `${o.town.name}, ${o.town.state}` : o.town.name,
                      lat: o.town.lat,
                      lon: o.town.lon,
                      state: o.town.state,
                    });
                    setOptions([]);
                    setFocus(null);
                  }}
                  className="mt-1.5 w-full rounded bg-slate-800 px-2 py-1 text-xs font-semibold text-white hover:bg-slate-900"
                >
                  ✓ Make {o.town.name} my next stop
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
