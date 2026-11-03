"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useCallback, useEffect, useMemo, useRef } from "react";
import {
  Circle,
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import { useTrip } from "@/app/components/TripContext";
import { useLegs } from "@/app/components/LegsContext";
import { useLocation } from "@/app/components/LocationContext";
import { useNextLeg } from "@/app/components/NextLegContext";
import { useRouteConditions } from "@/app/components/RouteConditionsContext";
import { useFuel } from "@/app/components/FuelContext";
import { appleMapsAt, appleMapsDir, googleMapsDir } from "@/app/lib/maps";
import { riskOf, type Risk, type RoutePoint } from "@/app/lib/routeConditions";
import { paddForState } from "@/app/lib/fuel";
import { superchargers, type ChargerSite } from "@/app/data/chargers";
import { fuelStops, gasBuddyUrl, type FuelStop } from "@/app/data/fuelStops";
import type { LegData, Stop } from "@/app/types";

type Role = "start" | "end" | "launch" | "normal";

function roleOf(stop: Stop, i: number, total: number): Role {
  const n = `${stop.name} ${stop.state}`.toLowerCase();
  if (n.includes("starbase") || n.includes("boca chica")) return "launch";
  if (i === 0) return "start";
  if (i === total - 1) return "end";
  return "normal";
}

const COLORS: Record<Role, string> = {
  start: "#059669",
  end: "#e11d48",
  launch: "#7c3aed",
  normal: "#0284c7",
};

/** Leg color by steepness — flags what the T1N will feel. */
function gradeColor(leg: LegData | null): string {
  if (!leg || leg.maxGradePct == null) return "#475569"; // unknown: slate
  if (leg.maxGradePct >= 6) return "#dc2626"; // steep: red
  if (leg.maxGradePct >= 4) return "#d97706"; // moderate: amber
  return "#0284c7"; // easy: sky
}

function pinIcon(label: string, role: Role, selected: boolean, done: boolean) {
  const bg = done ? "#64748b" : COLORS[role];
  const ring = selected ? "box-shadow:0 0 0 4px rgba(245,158,11,.85);" : "";
  const size = selected ? 34 : 28;
  const glyph = role === "launch" ? "🚀" : label;
  const fontSize = role === "launch" ? 15 : selected ? 14 : 12;
  return L.divIcon({
    className: "wayward-pin",
    html: `<div style="
      width:${size}px;height:${size}px;border-radius:50% 50% 50% 0;
      background:${bg};transform:rotate(-45deg);${ring}
      border:2px solid #fff;display:flex;align-items:center;justify-content:center;
      ${done ? "opacity:.6;" : ""}">
        <span style="transform:rotate(45deg);color:#fff;font-weight:700;font-size:${fontSize}px;line-height:1;">${glyph}</span>
      </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

function viaIcon(selected: boolean) {
  const size = selected ? 18 : 14;
  return L.divIcon({
    className: "wayward-pin",
    html: `<div style="
      width:${size}px;height:${size}px;transform:rotate(45deg);
      background:#f59e0b;border:2px solid #fff;
      ${selected ? "box-shadow:0 0 0 4px rgba(245,158,11,.5);" : ""}"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function MapController({
  stops,
  selectedId,
}: {
  stops: Stop[];
  selectedId: string | null;
}) {
  const map = useMap();
  const didFit = useRef(false);
  // Fly target queued while the map is hidden (mobile "Stops" tab keeps the
  // map at display:none → size 0×0, and Leaflet's flyTo math on a zero-size
  // container produces NaN coordinates and throws, killing the React tree).
  const pendingFly = useRef<[number, number] | null>(null);

  const hasSize = useCallback(() => {
    const size = map.getSize();
    return size.x > 0 && size.y > 0;
  }, [map]);

  const fit = useCallback(() => {
    if (didFit.current || stops.length === 0 || !hasSize()) return;
    if (stops.length === 1) {
      map.setView([stops[0].lat, stops[0].lon], 6);
    } else {
      const bounds = L.latLngBounds(stops.map((s) => [s.lat, s.lon]));
      map.fitBounds(bounds, { padding: [40, 40] });
    }
    didFit.current = true;
  }, [map, stops, hasSize]);

  useEffect(() => {
    fit();
  }, [fit]);

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      map.invalidateSize();
      fit();
      // The map just became visible (e.g. Map tab opened) — honor a queued
      // selection center without animation.
      if (pendingFly.current && hasSize()) {
        try {
          map.setView(pendingFly.current, Math.max(map.getZoom(), 9), {
            animate: false,
          });
        } catch {
          /* never let a map hiccup take down the app */
        }
        pendingFly.current = null;
      }
    });
    ro.observe(map.getContainer());
    return () => ro.disconnect();
  }, [map, fit, hasSize]);

  useEffect(() => {
    if (!selectedId) return;
    const s = stops.find((x) => x.id === selectedId);
    if (!s) return;
    if (!hasSize()) {
      pendingFly.current = [s.lat, s.lon];
      return;
    }
    try {
      map.flyTo([s.lat, s.lon], Math.max(map.getZoom(), 9), { duration: 0.6 });
    } catch {
      /* zero-size or mid-teardown map — ignore */
    }
  }, [map, selectedId, stops, hasSize]);

  return null;
}

/** "You are here" blue dot, with a heading arrow when moving. */
function youAreHereIcon(heading: number | null) {
  const arrow =
    heading != null
      ? `<div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%) rotate(${heading}deg);transform-origin:50% 19px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:9px solid #2563eb;"></div>`
      : "";
  return L.divIcon({
    className: "wayward-here",
    html: `<div style="position:relative;width:18px;height:18px;">${arrow}
      <div style="width:18px;height:18px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 0 0 2px rgba(37,99,235,.35),0 1px 5px rgba(0,0,0,.4);"></div>
    </div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

/** Live position dot + accuracy halo. */
function LocationLayer() {
  const { fix } = useLocation();
  if (!fix) return null;
  return (
    <>
      {fix.accuracyM > 25 && (
        <Circle
          center={[fix.lat, fix.lon]}
          radius={fix.accuracyM}
          pathOptions={{
            color: "#2563eb",
            weight: 1,
            opacity: 0.4,
            fillColor: "#3b82f6",
            fillOpacity: 0.1,
          }}
          interactive={false}
        />
      )}
      <Marker
        position={[fix.lat, fix.lon]}
        icon={youAreHereIcon(fix.heading)}
        zIndexOffset={2000}
        interactive={false}
      />
    </>
  );
}

/** Heat color for a candidate's forecast high. */
function heatColor(f: number | null): string {
  if (f == null) return "#94a3b8";
  if (f >= 100) return "#e11d48";
  if (f >= 90) return "#f59e0b";
  if (f >= 80) return "#eab308";
  return "#0ea5e9";
}

function candidateIcon(highF: number | null, focused: boolean) {
  const size = focused ? 30 : 24;
  return L.divIcon({
    className: "wayward-candidate",
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${heatColor(highF)};
      border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4);display:flex;align-items:center;
      justify-content:center;color:#fff;font-weight:700;font-size:10px;">${highF ?? "?"}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

/** Trailer-risk color for a conditions sample. */
const RISK_COLORS: Record<Risk, string> = {
  ok: "#0ea5e9",
  caution: "#f59e0b",
  alert: "#e11d48",
};

/** Nearest conditions sample's risk to a point (squared-degree distance is fine here). */
function nearestRisk(lat: number, lon: number, points: RoutePoint[]): Risk {
  let best = Infinity;
  let r: Risk = "ok";
  for (const p of points) {
    const d = (p.lat - lat) ** 2 + (p.lon - lon) ** 2;
    if (d < best) {
      best = d;
      r = riskOf(p);
    }
  }
  return r;
}

/** Split a leg's geometry into color-runs by the nearest sample's risk band. */
function riskSegments(
  line: [number, number][],
  points: RoutePoint[],
): { color: string; pts: [number, number][] }[] {
  if (line.length < 2) return [];
  const colorAt = (v: [number, number]) => RISK_COLORS[nearestRisk(v[0], v[1], points)];
  const out: { color: string; pts: [number, number][] }[] = [];
  let seg: [number, number][] = [line[0]];
  let color = colorAt(line[0]);
  for (let i = 1; i < line.length; i++) {
    const v = line[i];
    const c = colorAt(v);
    seg.push(v);
    if (c !== color) {
      out.push({ color, pts: seg });
      seg = [v]; // start next run at the shared vertex → no visual gap
      color = c;
    }
  }
  if (seg.length > 1) out.push({ color, pts: seg });
  return out;
}

/* --------------------- superchargers & fuel stops ---------------------- */

function chargerIcon(slow: boolean) {
  return L.divIcon({
    className: "wayward-charger",
    html: `<div style="width:20px;height:20px;border-radius:50%;background:${slow ? "#9f1239" : "#e82127"};
      border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4);display:flex;align-items:center;
      justify-content:center;color:#fff;font-size:11px;line-height:1;">⚡</div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
}

function fuelIcon() {
  return L.divIcon({
    className: "wayward-fuel",
    html: `<div style="width:19px;height:19px;border-radius:4px;background:#334155;
      border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4);display:flex;align-items:center;
      justify-content:center;font-size:10px;line-height:1;">⛽</div>`,
    iconSize: [19, 19],
    iconAnchor: [9, 9],
  });
}

function NavLinks({ lat, lon, label }: { lat: number; lon: number; label: string }) {
  return (
    <div className="flex gap-2">
      <a
        href={appleMapsAt(lat, lon, label)}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-sky-600 hover:underline"
      >
        🧭 Apple
      </a>
      <a
        href={googleMapsDir({ lat, lon })}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-emerald-600 hover:underline"
      >
        🧭 Google
      </a>
    </div>
  );
}

/** Tesla Superchargers along the corridor — the Model Y's rope of pearls. */
function ChargerLayer() {
  return (
    <>
      {superchargers.map((c: ChargerSite) => (
        <Marker
          key={`sc-${c.lat}-${c.lon}`}
          position={[c.lat, c.lon]}
          icon={chargerIcon(c.maxKw < 150)}
          zIndexOffset={300}
        >
          <Tooltip direction="top" offset={[0, -12]} opacity={1}>
            <span className="text-xs">
              <b>⚡ {c.name}</b> · {c.stalls}× {c.maxKw} kW
            </span>
          </Tooltip>
          <Popup>
            <div className="text-xs">
              <div className="mb-0.5 font-semibold text-slate-800">⚡ {c.name}</div>
              <div className="text-slate-600">{c.address}</div>
              <div className="my-1 text-slate-600">
                <b>{c.stalls} stalls</b> · up to <b>{c.maxKw} kW</b> ({c.gen})
              </div>
              {c.note && <div className="mb-1 text-amber-700">{c.note}</div>}
              <NavLinks lat={c.lat} lon={c.lon} label={c.name} />
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}

/** Trailer-friendly truck stops with the live regional gas price. */
function FuelStopLayer() {
  const { byRegion } = useFuel();
  return (
    <>
      {fuelStops.map((f: FuelStop) => {
        const padd = paddForState(f.state);
        const q = padd ? byRegion[padd] : undefined;
        return (
          <Marker
            key={`fs-${f.lat}-${f.lon}`}
            position={[f.lat, f.lon]}
            icon={fuelIcon()}
            zIndexOffset={250}
          >
            <Tooltip direction="top" offset={[0, -12]} opacity={1}>
              <span className="text-xs">
                <b>⛽ {f.name}</b>
                {q ? ` · ~$${q.price.toFixed(2)}/gal` : ""}
              </span>
            </Tooltip>
            <Popup>
              <div className="text-xs">
                <div className="mb-0.5 font-semibold text-slate-800">⛽ {f.name}</div>
                <div className="text-slate-600">
                  {f.town}, {f.state} — {f.exit}
                </div>
                {q && (
                  <div className="my-1 text-slate-700">
                    Regular ≈ <b>${q.price.toFixed(2)}/gal</b>
                    <span className="text-slate-400"> · {q.label} {q.period}</span>
                  </div>
                )}
                {f.note && <div className="mb-1 text-amber-700">{f.note}</div>}
                <div className="mb-1">
                  <a
                    href={gasBuddyUrl(f)}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-violet-600 hover:underline"
                  >
                    exact prices on GasBuddy ↗
                  </a>
                </div>
                <NavLinks lat={f.lat} lon={f.lon} label={f.name} />
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
}

/** Temp-colored markers for the Next Leg Advisor's candidate towns. */
function CandidateLayer() {
  const { options, focus } = useNextLeg();
  if (options.length === 0) return null;
  return (
    <>
      {options.map((o) => (
        <Marker
          key={`${o.town.name}-${o.town.lat}`}
          position={[o.town.lat, o.town.lon]}
          icon={candidateIcon(o.highF, focus === o.town.name)}
          zIndexOffset={1500}
        >
          <Tooltip direction="top" offset={[0, -12]} opacity={1}>
            <span className="text-xs">
              <b>{o.town.name}</b> · {o.highF ?? "?"}°F · {o.reasons[1]}
            </span>
          </Tooltip>
        </Marker>
      ))}
    </>
  );
}

/** Recenter the map on each new fix while "following" is on. */
function FollowController() {
  const map = useMap();
  const { fix, following } = useLocation();
  const last = useRef<string>("");
  useEffect(() => {
    if (!following || !fix) return;
    const key = `${fix.lat},${fix.lon}`;
    if (key === last.current) return;
    last.current = key;
    try {
      map.setView([fix.lat, fix.lon], Math.max(map.getZoom(), 12), {
        animate: true,
      });
    } catch {
      /* zero-size / mid-teardown map — ignore */
    }
  }, [map, fix, following]);
  return null;
}

/** Floating map control: start locating, then toggle follow. */
function LocateButton() {
  const { status, fix, following, setFollowing, start } = useLocation();
  const active = status === "active" || status === "locating";
  const label =
    status === "locating"
      ? "Locating…"
      : status === "denied" || status === "unsupported"
        ? "Location unavailable"
        : following
          ? "Following — tap to stop"
          : fix
            ? "Recenter / follow me"
            : "Show my location";
  return (
    <button
      onClick={() => (active && fix ? setFollowing(!following) : start())}
      title={label}
      aria-label={label}
      className={`absolute right-3 top-3 z-[500] flex h-10 w-10 items-center justify-center rounded-full border text-lg shadow-md ${
        following
          ? "border-sky-500 bg-sky-600 text-white"
          : "border-slate-300 bg-white/95 text-slate-700 hover:bg-white"
      }`}
    >
      {status === "locating" ? "…" : following ? "🎯" : "📍"}
    </button>
  );
}

export default function MapView() {
  const { trip, selectedId, select, updateStop } = useTrip();
  const { legs, dayNumbers } = useLegs();
  const { cond } = useRouteConditions();
  const stops = trip.stops;

  const legLines = useMemo(
    () =>
      stops.map((s, i) => {
        if (i === 0) return null;
        const leg = legs[i];
        if (leg && leg.geometry.length > 1) return leg.geometry;
        return [
          [stops[i - 1].lat, stops[i - 1].lon],
          [s.lat, s.lon],
        ] as [number, number][];
      }),
    [stops, legs],
  );

  return (
    <div className="relative h-full w-full">
    <MapContainer
      center={[39.5, -98.35]}
      zoom={4}
      className="h-full w-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {legLines.map((line, i) => {
        if (!line) return null;
        const leg = legs[i];
        const routed = !!leg;
        const tip = leg ? (
          <Tooltip sticky opacity={0.95}>
            <div className="text-xs">
              <b>
                → {stops[i].name.split(",")[0]}: {leg.distanceMi} mi
              </b>
              {leg.ascentFt != null && (
                <>
                  <br />↗ {leg.ascentFt.toLocaleString()} ft climb · max {leg.maxGradePct}%
                </>
              )}
            </div>
          </Tooltip>
        ) : null;

        // Risk coloring (default when route conditions are loaded with real
        // data): red where wind/snow/cold threaten the trailer, blue where
        // calm — the map agrees with the panel.
        if (cond && cond.peakGustMph != null && cond.points.length > 0) {
          const segs = riskSegments(line, cond.points);
          return segs.map((sg, j) => (
            <Polyline
              key={`leg-${stops[i].id}-h${j}`}
              positions={sg.pts}
              pathOptions={{
                color: sg.color,
                weight: routed ? 5 : 3,
                opacity: routed ? 0.85 : 0.4,
                dashArray: routed ? undefined : "1 8",
              }}
              eventHandlers={{ click: () => select(stops[i].id) }}
            >
              {j === 0 ? tip : null}
            </Polyline>
          ));
        }

        // Fallback before heat loads: grade coloring.
        return (
          <Polyline
            key={`leg-${stops[i].id}`}
            positions={line}
            pathOptions={{
              color: gradeColor(leg),
              weight: routed ? 4 : 3,
              opacity: routed ? 0.8 : 0.4,
              dashArray: routed ? undefined : "1 8",
            }}
            eventHandlers={{ click: () => select(stops[i].id) }}
          >
            {tip}
          </Polyline>
        );
      })}

      {stops.map((s, i) => {
        const selected = s.id === selectedId;
        if (s.kind === "via") {
          return (
            <Marker
              key={s.id}
              position={[s.lat, s.lon]}
              draggable
              icon={viaIcon(selected)}
              zIndexOffset={500}
              eventHandlers={{
                click: () => select(s.id),
                dragend: (e) => {
                  const ll = (e.target as L.Marker).getLatLng();
                  updateStop(s.id, {
                    lat: +ll.lat.toFixed(5),
                    lon: +ll.lng.toFixed(5),
                  });
                },
              }}
            >
              <Tooltip direction="top" offset={[0, -10]} opacity={1}>
                <span className="text-xs">via — drag to reshape route</span>
              </Tooltip>
            </Marker>
          );
        }
        const role = roleOf(s, i, stops.length);
        const dayN = dayNumbers.get(s.id) ?? i + 1;
        return (
          <Marker
            key={s.id}
            position={[s.lat, s.lon]}
            draggable
            icon={pinIcon(String(dayN), role, selected, !!s.done)}
            zIndexOffset={selected ? 1000 : 0}
            eventHandlers={{
              click: () => select(s.id),
              dragend: (e) => {
                const ll = (e.target as L.Marker).getLatLng();
                updateStop(s.id, {
                  lat: +ll.lat.toFixed(5),
                  lon: +ll.lng.toFixed(5),
                });
              },
            }}
          >
            <Tooltip direction="top" offset={[0, -28]} opacity={1}>
              <span className="text-xs font-semibold">
                {dayN}. {s.name}
              </span>
            </Tooltip>
            <Popup>
              <div className="text-xs">
                <div className="mb-1 font-semibold text-slate-800">
                  {dayN}. {s.name}
                </div>
                <div className="flex gap-2">
                  <a
                    href={appleMapsDir({ lat: s.lat, lon: s.lon })}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-sky-600 hover:underline"
                  >
                    🧭 Apple Maps
                  </a>
                  <a
                    href={googleMapsDir({ lat: s.lat, lon: s.lon })}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-emerald-600 hover:underline"
                  >
                    🧭 Google Maps
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}

      <ChargerLayer />
      <FuelStopLayer />
      <CandidateLayer />
      <LocationLayer />
      <FollowController />
      <MapController stops={stops} selectedId={selectedId} />
    </MapContainer>
      <LocateButton />
    </div>
  );
}
