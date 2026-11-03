"use client";

import { useState } from "react";
import { useTrip } from "@/app/components/TripContext";
import { useLegs } from "@/app/components/LegsContext";
import { forecastFor } from "@/app/lib/weather";
import { fmtDate } from "@/app/lib/schedule";
import ElevationChart from "@/app/components/ElevationChart";
import { useFuel } from "@/app/components/FuelContext";
import {
  appleMapsAt,
  appleMapsDir,
  appleMapsPlace,
  googleMapsDir,
} from "@/app/lib/maps";
import { PADD_LABEL } from "@/app/lib/fuel";
import type { Overnight, OvernightAllowed, Stop } from "@/app/types";

/** Drag-to-reorder wiring passed down from the Planner list. */
export type DragProps = {
  isDragging: boolean;
  registerRef: (el: HTMLElement | null) => void;
  onHandleDown: (e: React.PointerEvent) => void;
};

function Grip({ onPointerDown }: { onPointerDown: (e: React.PointerEvent) => void }) {
  return (
    <button
      onPointerDown={onPointerDown}
      onClick={(e) => e.stopPropagation()}
      className="shrink-0 cursor-grab touch-none select-none px-1 text-slate-300 hover:text-slate-500 active:cursor-grabbing"
      title="Drag to reorder"
      aria-label="Drag to reorder"
    >
      ⠿
    </button>
  );
}

const ALLOWED: OvernightAllowed[] = ["yes", "likely", "verify", "no"];
const ALLOWED_STYLE: Record<OvernightAllowed, string> = {
  yes: "bg-emerald-100 text-emerald-800",
  likely: "bg-lime-100 text-lime-800",
  verify: "bg-amber-100 text-amber-900",
  no: "bg-rose-100 text-rose-800",
};

function inputCls() {
  return "w-full rounded border border-slate-300 bg-white px-2 py-1 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500";
}


function Text({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-0.5 block text-[11px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <input
        className={inputCls()}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function Num({
  label,
  value,
  onChange,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
}) {
  return (
    <label className="block">
      <span className="mb-0.5 block text-[11px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <input
        type="number"
        step={step}
        className={inputCls()}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
  rows = 2,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-0.5 block text-[11px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <textarea
        className={inputCls() + " resize-y"}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function OvernightEditor({
  ov,
  onChange,
  onRemove,
}: {
  ov: Overnight;
  onChange: (o: Overnight) => void;
  onRemove: () => void;
}) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-2">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${ALLOWED_STYLE[ov.allowsOvernight]}`}
        >
          {ov.allowsOvernight === "verify" ? "verify legality" : ov.allowsOvernight}
        </span>
        <button
          onClick={onRemove}
          className="text-xs text-slate-400 hover:text-rose-600"
        >
          remove
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Text label="Type" value={ov.type} onChange={(v) => onChange({ ...ov, type: v })} />
        <Text label="Name" value={ov.name} onChange={(v) => onChange({ ...ov, name: v })} />
      </div>
      <div className="mt-2">
        <Text
          label="Location / address"
          value={ov.location}
          onChange={(v) => onChange({ ...ov, location: v })}
        />
      </div>
      <div className="mt-2 grid grid-cols-2 items-end gap-2">
        <label className="block">
          <span className="mb-0.5 block text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Overnight OK?
          </span>
          <select
            className={inputCls()}
            value={ov.allowsOvernight}
            onChange={(e) =>
              onChange({ ...ov, allowsOvernight: e.target.value as OvernightAllowed })
            }
          >
            {ALLOWED.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 pb-1.5 text-sm">
          <input
            type="checkbox"
            checked={ov.restroom}
            onChange={(e) => onChange({ ...ov, restroom: e.target.checked })}
          />
          Restroom on site
        </label>
      </div>
      <div className="mt-2">
        <Area label="Notes" value={ov.notes} onChange={(v) => onChange({ ...ov, notes: v })} />
      </div>
    </div>
  );
}

/* ------------------------------ via card ------------------------------ */

function ViaCard({ stop, drag }: { stop: Stop; drag: DragProps }) {
  const { selectedId, select, updateStop, deleteStop } = useTrip();
  const { isDragging, registerRef, onHandleDown } = drag;
  const selected = stop.id === selectedId;
  return (
    <div
      ref={registerRef}
      className={`flex items-center gap-1 rounded-lg border bg-amber-50/60 px-2 py-1.5 ${
        selected ? "border-amber-400" : "border-amber-200"
      } ${isDragging ? "opacity-60 shadow-lg ring-2 ring-amber-400" : ""}`}
    >
      <Grip onPointerDown={onHandleDown} />
      <span className="inline-block h-2.5 w-2.5 rotate-45 bg-amber-500" />
      <button
        onClick={() => select(selected ? null : stop.id)}
        className="min-w-0 flex-1 truncate text-left text-xs text-amber-900"
      >
        <input
          className="w-full bg-transparent text-xs font-medium text-amber-900 outline-none"
          value={stop.name}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => updateStop(stop.id, { name: e.target.value })}
        />
      </button>
      <span className="font-mono text-[10px] text-amber-700/70">
        {stop.lat.toFixed(2)},{stop.lon.toFixed(2)}
      </span>
      <button
        onClick={() => deleteStop(stop.id)}
        className="text-xs text-amber-400 hover:text-rose-600"
        title="remove via point"
      >
        ✕
      </button>
    </div>
  );
}

/* ------------------------------ main card ------------------------------ */

export default function StopCard({
  stop,
  index,
  drag,
}: {
  stop: Stop;
  index: number;
  drag: DragProps;
}) {
  const {
    settings,
    selectedId,
    select,
    updateStop,
    moveStop,
    deleteStop,
    toggleDone,
    addViaAfter,
  } = useTrip();
  const { legs, forecasts, dates, dayNumbers } = useLegs();
  const { priceForStop, regionForStop, byRegion } = useFuel();
  const { isDragging, registerRef, onHandleDown } = drag;
  const selected = stop.id === selectedId;
  const [showEdit, setShowEdit] = useState(false);

  if (stop.kind === "via") return <ViaCard stop={stop} drag={drag} />;

  const pf = stop.planetFitness;
  const bestOv = stop.overnight[0];
  const dayN = dayNumbers.get(stop.id) ?? index + 1;
  const date = dates.get(stop.id) ?? null;
  const wx = forecastFor(forecasts[index], date);
  const leg = index > 0 ? legs[index] : null;
  const vanH = leg ? leg.durationH * settings.speedFactor : null;
  const legMi = leg ? leg.distanceMi : stop.driveFromPrevMiles;
  const fuelGal = settings.mpg > 0 ? legMi / settings.mpg : 0;
  const legGas = priceForStop(stop);
  const legRegion = regionForStop(stop);
  const legQuote = legRegion ? byRegion[legRegion] : undefined;

  // One-tap driving directions to this stop, from current location.
  const navApple = appleMapsDir({ lat: stop.lat, lon: stop.lon });
  const navGoogle = googleMapsDir({ lat: stop.lat, lon: stop.lon });

  function setOvernight(i: number, o: Overnight) {
    const next = stop.overnight.slice();
    next[i] = o;
    updateStop(stop.id, { overnight: next });
  }
  function addOvernight() {
    updateStop(stop.id, {
      overnight: [
        ...stop.overnight,
        {
          type: "rest area",
          name: "",
          location: "",
          restroom: false,
          allowsOvernight: "verify",
          notes: "",
        },
      ],
    });
  }
  function removeOvernight(i: number) {
    updateStop(stop.id, { overnight: stop.overnight.filter((_, j) => j !== i) });
  }

  return (
    <div
      ref={registerRef}
      className={`rounded-lg border bg-white transition-shadow ${
        selected ? "border-sky-400 shadow-md" : "border-slate-200"
      } ${isDragging ? "opacity-70 shadow-lg ring-2 ring-sky-400" : ""}`}
    >
      {/* header */}
      <div className="flex items-start gap-2 p-3">
        <Grip onPointerDown={onHandleDown} />
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
            stop.done ? "bg-slate-400" : "bg-sky-600"
          }`}
        >
          {dayN}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            {/* inline-editable name — no need to open the editor */}
            <input
              className={`min-w-0 flex-1 truncate bg-transparent font-semibold outline-none focus:rounded focus:bg-sky-50 focus:px-1 ${
                stop.done ? "text-slate-400 line-through" : "text-slate-800"
              }`}
              value={stop.name}
              onChange={(e) => updateStop(stop.id, { name: e.target.value })}
              aria-label="Stop name"
            />
            {(stop.extraNights || 0) > 0 && (
              <span className="shrink-0 rounded bg-violet-100 px-1.5 py-0.5 text-[10px] font-semibold text-violet-700">
                {(stop.extraNights || 0) + 1} nights
              </span>
            )}
            <span className="flex shrink-0 items-center gap-0.5" title="Directions to this stop">
              <a
                href={navApple}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Directions — Apple Maps"
                aria-label="Directions in Apple Maps"
                className="rounded px-1.5 py-0.5 text-[11px] font-bold text-slate-400 hover:bg-slate-100 hover:text-sky-600"
              >
                A
              </a>
              <a
                href={navGoogle}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Directions — Google Maps"
                aria-label="Directions in Google Maps"
                className="rounded px-1.5 py-0.5 text-[11px] font-bold text-slate-400 hover:bg-slate-100 hover:text-emerald-600"
              >
                G
              </a>
            </span>
            <button
              onClick={() => select(selected ? null : stop.id)}
              className="shrink-0 rounded px-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label={selected ? "Collapse" : "Expand"}
            >
              {selected ? "▾" : "▸"}
            </button>
          </div>
          <button
            onClick={() => select(selected ? null : stop.id)}
            className="mt-0.5 flex w-full flex-wrap items-center gap-1.5 text-left text-[11px]"
          >
            {date && (
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600">
                📅 {fmtDate(date)}
              </span>
            )}
            {index > 0 && (
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
                🛻 {leg ? `${vanH!.toFixed(1)}h · ${leg.distanceMi}mi` : `${stop.driveFromPrevHours}h · ${stop.driveFromPrevMiles}mi (est)`}
              </span>
            )}
            {leg && leg.maxGradePct != null && leg.maxGradePct >= 4 && (
              <span
                className={`rounded px-1.5 py-0.5 font-medium ${
                  leg.maxGradePct >= 6
                    ? "bg-rose-100 text-rose-700"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                ⛰ {leg.maxGradePct}% grade
              </span>
            )}
            {(pf.available || pf.note) && (
              <span
                className={`rounded px-1.5 py-0.5 ${
                  pf.available
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {pf.available ? `🏋 PF${pf.open24h === "yes" ? " 24h" : ""}` : "no PF"}
              </span>
            )}
            {bestOv && (
              <span
                className={`rounded px-1.5 py-0.5 ${ALLOWED_STYLE[bestOv.allowsOvernight]}`}
              >
                🌙 {bestOv.type}
                {bestOv.restroom ? " · 🚻" : ""}
              </span>
            )}
            {wx && (
              <span
                className={`rounded px-1.5 py-0.5 font-medium ${
                  wx.highF >= 100
                    ? "bg-rose-100 text-rose-700"
                    : wx.highF >= 90
                      ? "bg-amber-100 text-amber-800"
                      : "bg-sky-100 text-sky-700"
                }`}
                title={`Forecast for ${date}: high ${wx.highF}°F / low ${wx.lowF}°F, ${wx.precipPct}% precip`}
              >
                {wx.highF >= 100 ? "🔥" : "☀️"} {wx.highF}°/{wx.lowF}°
                {wx.precipPct >= 40 ? ` · ☔${wx.precipPct}%` : ""}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* expanded detail */}
      {selected && (
        <div className="border-t border-slate-100 px-3 pb-3 pt-2 text-sm">
          {/* quick actions */}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => toggleDone(stop.id)}
              className={`rounded px-2 py-1 text-xs font-medium ${
                stop.done
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {stop.done ? "✓ done" : "mark done"}
            </button>
            <button
              onClick={() => moveStop(stop.id, -1)}
              className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600 hover:bg-slate-200"
            >
              ↑
            </button>
            <button
              onClick={() => moveStop(stop.id, 1)}
              className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600 hover:bg-slate-200"
            >
              ↓
            </button>
            <button
              onClick={() => addViaAfter(stop.id)}
              className="rounded bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800 hover:bg-amber-200"
              title="insert a draggable route-shaping point after this stop"
            >
              ◆ via
            </button>
            <button
              onClick={() => setShowEdit((s) => !s)}
              className="rounded bg-sky-100 px-2 py-1 text-xs font-medium text-sky-700 hover:bg-sky-200"
            >
              {showEdit ? "close editor" : "✎ edit"}
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete "${stop.name}"?`)) deleteStop(stop.id);
              }}
              className="ml-auto rounded px-2 py-1 text-xs text-slate-400 hover:text-rose-600"
            >
              delete
            </button>
          </div>

          {/* navigate — pick whichever app tracks your device better */}
          <div className="mb-3 grid grid-cols-2 gap-2">
            <a
              href={navApple}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-slate-800 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-slate-900"
            >
              🧭 Apple Maps
            </a>
            <a
              href={navGoogle}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-sky-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-sky-700"
            >
              🧭 Google Maps
            </a>
          </div>

          {/* terrain block */}
          {leg && (
            <div className="mb-3 rounded-md border border-slate-200 bg-slate-50/70 p-2">
              <div className="mb-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span>
                  <b className="text-slate-700">{leg.distanceMi} mi</b> road
                </span>
                <span>
                  <b className="text-slate-700">{vanH!.toFixed(1)} h</b> tow est.
                </span>
                {leg.ascentFt != null && (
                  <span>
                    ↗ <b className="text-slate-700">{leg.ascentFt.toLocaleString()} ft</b> climb
                  </span>
                )}
                {leg.maxGradePct != null && (
                  <span>
                    max <b className="text-slate-700">{leg.maxGradePct}%</b>
                  </span>
                )}
                <span
                  title={
                    legQuote
                      ? `${PADD_LABEL[legRegion!]} regular $${legQuote.price.toFixed(2)}/gal · week of ${legQuote.period} (EIA)`
                      : `Regular $${legGas.toFixed(2)}/gal (manual estimate)`
                  }
                >
                  ⛽ <b className="text-slate-700">{fuelGal.toFixed(1)} gal</b> ≈ $
                  {(fuelGal * legGas).toFixed(0)}
                  {legQuote && (
                    <span className="text-slate-400">
                      {" "}
                      · {PADD_LABEL[legRegion!]} ${legQuote.price.toFixed(2)}
                    </span>
                  )}
                </span>
              </div>
              {leg.profile && leg.profile.length > 1 && (
                <ElevationChart profile={leg.profile} />
              )}
            </div>
          )}

          {/* read view */}
          <dl className="space-y-2">
            {(pf.available || pf.note) && (
              <Row label="🏋 Planet Fitness">
                {pf.available ? (
                  <>
                    <div className="font-medium text-slate-700">
                      {pf.name || "Planet Fitness"}
                      {pf.open24h === "yes" && (
                        <span className="ml-1 text-emerald-600">· 24h</span>
                      )}
                    </div>
                    {pf.address && (
                      <a
                        href={appleMapsPlace(pf.address)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-600 hover:underline"
                      >
                        {pf.address} ↗
                      </a>
                    )}
                    {pf.note && <div className="text-slate-500">{pf.note}</div>}
                  </>
                ) : (
                  <span className="text-slate-500">{pf.note || "None nearby."}</span>
                )}
              </Row>
            )}

            <Row label="🌙 Overnight">
              {stop.overnight.length === 0 ? (
                <span className="text-slate-400">None yet — add one below.</span>
              ) : (
                <ul className="space-y-1.5">
                  {stop.overnight.map((o, i) => (
                    <li key={i} className="rounded bg-slate-50 p-1.5">
                      <span
                        className={`mr-1.5 rounded px-1 py-0.5 text-[10px] font-semibold uppercase ${ALLOWED_STYLE[o.allowsOvernight]}`}
                      >
                        {o.allowsOvernight === "verify" ? "verify" : o.allowsOvernight}
                      </span>
                      <span className="font-medium text-slate-700">{o.name || o.type}</span>
                      {o.restroom && <span title="restroom"> · 🚻</span>}
                      <div>
                        <a
                          href={
                            o.lat && o.lon
                              ? appleMapsAt(o.lat, o.lon, o.name || o.type)
                              : appleMapsPlace(o.location)
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="text-sky-600 hover:underline"
                        >
                          {o.location} ↗
                        </a>
                      </div>
                      {o.notes && <div className="text-slate-400">{o.notes}</div>}
                    </li>
                  ))}
                </ul>
              )}
            </Row>

            {stop.dogPotty && <Row label="🐾 Pet">{stop.dogPotty}</Row>}
            {stop.cautions && (
              <Row label="⚠ Cautions">
                <span className="text-amber-800">{stop.cautions}</span>
              </Row>
            )}
            {stop.userNotes && <Row label="📝 My notes">{stop.userNotes}</Row>}
            <Row label="🛏 Nights">
              <span className="inline-flex items-center gap-2">
                <button
                  onClick={() =>
                    updateStop(stop.id, {
                      extraNights: Math.max((stop.extraNights || 0) - 1, 0),
                    })
                  }
                  className="rounded bg-slate-100 px-2 text-slate-600 hover:bg-slate-200"
                >
                  −
                </button>
                <b>{(stop.extraNights || 0) + 1}</b>
                <button
                  onClick={() =>
                    updateStop(stop.id, {
                      extraNights: (stop.extraNights || 0) + 1,
                    })
                  }
                  className="rounded bg-slate-100 px-2 text-slate-600 hover:bg-slate-200"
                >
                  +
                </button>
                <span className="text-xs text-slate-400">
                  (extra nights shift all later dates)
                </span>
              </span>
            </Row>
            <Row label="📍 Coords">
              <span className="font-mono text-xs text-slate-500">
                {stop.lat}, {stop.lon}
              </span>
            </Row>
            {stop.sources && stop.sources.length > 0 && (
              <Row label="🔗 Sources">
                <div className="flex flex-col gap-0.5">
                  {stop.sources.map((u, i) => (
                    <a
                      key={i}
                      href={u}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate text-xs text-sky-600 hover:underline"
                    >
                      {u}
                    </a>
                  ))}
                </div>
              </Row>
            )}
          </dl>

          {/* edit form */}
          {showEdit && (
            <div className="mt-3 space-y-3 rounded-lg border border-slate-200 bg-slate-50/60 p-3">
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <Text
                    label="Name"
                    value={stop.name}
                    onChange={(v) => updateStop(stop.id, { name: v })}
                  />
                </div>
                <Text
                  label="State"
                  value={stop.state}
                  onChange={(v) => updateStop(stop.id, { state: v })}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Num
                  label="Drive hrs from prev (est)"
                  step={0.25}
                  value={stop.driveFromPrevHours}
                  onChange={(v) => updateStop(stop.id, { driveFromPrevHours: v })}
                />
                <Num
                  label="Drive miles from prev (est)"
                  value={stop.driveFromPrevMiles}
                  onChange={(v) => updateStop(stop.id, { driveFromPrevMiles: v })}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Num
                  label="Latitude"
                  step={0.0001}
                  value={stop.lat}
                  onChange={(v) => updateStop(stop.id, { lat: v })}
                />
                <Num
                  label="Longitude"
                  step={0.0001}
                  value={stop.lon}
                  onChange={(v) => updateStop(stop.id, { lon: v })}
                />
              </div>

              <fieldset className="rounded border border-slate-200 bg-white p-2">
                <legend className="px-1 text-[11px] font-semibold uppercase text-slate-500">
                  Planet Fitness
                </legend>
                <label className="mb-2 flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={pf.available}
                    onChange={(e) =>
                      updateStop(stop.id, {
                        planetFitness: { ...pf, available: e.target.checked },
                      })
                    }
                  />
                  PF within reach
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <Text
                    label="Club name"
                    value={pf.name || ""}
                    onChange={(v) =>
                      updateStop(stop.id, { planetFitness: { ...pf, name: v } })
                    }
                  />
                  <label className="block">
                    <span className="mb-0.5 block text-[11px] font-medium uppercase tracking-wide text-slate-500">
                      24 hours?
                    </span>
                    <select
                      className={inputCls()}
                      value={pf.open24h || "unknown"}
                      onChange={(e) =>
                        updateStop(stop.id, {
                          planetFitness: {
                            ...pf,
                            open24h: e.target.value as "yes" | "no" | "unknown",
                          },
                        })
                      }
                    >
                      <option value="unknown">unknown</option>
                      <option value="yes">yes</option>
                      <option value="no">no</option>
                    </select>
                  </label>
                </div>
                <div className="mt-2">
                  <Text
                    label="Address"
                    value={pf.address || ""}
                    onChange={(v) =>
                      updateStop(stop.id, { planetFitness: { ...pf, address: v } })
                    }
                  />
                </div>
                <div className="mt-2">
                  <Area
                    label="Note"
                    value={pf.note || ""}
                    onChange={(v) =>
                      updateStop(stop.id, { planetFitness: { ...pf, note: v } })
                    }
                  />
                </div>
              </fieldset>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase text-slate-500">
                    Overnight options
                  </span>
                  <button
                    onClick={addOvernight}
                    className="rounded bg-slate-200 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-300"
                  >
                    + add
                  </button>
                </div>
                <div className="space-y-2">
                  {stop.overnight.map((o, i) => (
                    <OvernightEditor
                      key={i}
                      ov={o}
                      onChange={(next) => setOvernight(i, next)}
                      onRemove={() => removeOvernight(i)}
                    />
                  ))}
                </div>
              </div>

              <Area
                label="Pet / walk notes"
                value={stop.dogPotty}
                onChange={(v) => updateStop(stop.id, { dogPotty: v })}
              />
              <Area
                label="Cautions"
                value={stop.cautions}
                onChange={(v) => updateStop(stop.id, { cautions: v })}
              />
              <Area
                label="My notes"
                rows={3}
                placeholder="Anything you want to remember for this stop…"
                value={stop.userNotes || ""}
                onChange={(v) => updateStop(stop.id, { userNotes: v })}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[92px_1fr] gap-2">
      <dt className="text-[11px] font-semibold uppercase leading-5 tracking-wide text-slate-400">
        {label}
      </dt>
      <dd className="text-slate-600">{children}</dd>
    </div>
  );
}
