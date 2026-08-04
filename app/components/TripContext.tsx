"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Branch, BranchOption, Stop, Trip, TripSettings } from "@/app/types";
import { DEFAULT_SETTINGS } from "@/app/types";
import { loadTrip, saveTrip, newId } from "@/app/lib/storage";
import { haversineMi } from "@/app/lib/geo";
import { seedTrip } from "@/app/data/seed";

type TripContextValue = {
  trip: Trip;
  settings: TripSettings;
  selectedId: string | null;
  select: (id: string | null) => void;
  updateStop: (id: string, patch: Partial<Stop>) => void;
  moveStop: (id: string, dir: -1 | 1) => void;
  reorderStop: (id: string, toIndex: number) => void;
  deleteStop: (id: string) => void;
  addStopAfter: (id: string | null) => void;
  addViaAfter: (id: string) => void;
  /** insert (or update) a "current location" stop at the front of the trip */
  setStartHere: (lat: number, lon: number) => void;
  /** re-anchor at current location and drop the stops now behind you */
  headFromHere: (lat: number, lon: number) => void;
  /** append a chosen Next-Leg-Advisor pick right after your current position */
  addNextStop: (partial: { name: string; lat: number; lon: number; state?: string }) => void;
  /** drop the pre-planned intermediate route; keep current location + destinations */
  stripToDestinations: () => void;
  /** replace the trip with a cool chain from your start (drops the destination) */
  applyCoolRoute: (chain: { name: string; lat: number; lon: number; state?: string }[]) => void;
  toggleDone: (id: string) => void;
  setTitle: (title: string) => void;
  updateSettings: (patch: Partial<TripSettings>) => void;
  applyBranch: (branch: Branch, option: BranchOption) => { ok: boolean; error?: string };
  resetToSeed: () => void;
  importTrip: (raw: string) => { ok: boolean; error?: string };
  exportTrip: () => string;
};

const Ctx = createContext<TripContextValue | null>(null);

function blankStop(): Stop {
  return {
    id: newId(),
    kind: "overnight",
    name: "New stop",
    state: "",
    lat: 39.5,
    lon: -98.35,
    driveFromPrevHours: 2,
    driveFromPrevMiles: 120,
    planetFitness: { available: false, note: "" },
    overnight: [],
    dogPotty: "",
    cautions: "",
    userNotes: "",
    extraNights: 0,
  };
}

export function TripProvider({ children }: { children: React.ReactNode }) {
  const [trip, setTrip] = useState<Trip>(() => seedTrip());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const hydrated = useRef(false);

  // Load persisted trip after mount (avoids SSR/localStorage mismatch).
  useEffect(() => {
    setTrip(loadTrip());
    hydrated.current = true;
  }, []);

  // Persist on change (only after initial hydration).
  useEffect(() => {
    if (hydrated.current) saveTrip(trip);
  }, [trip]);

  const select = useCallback((id: string | null) => setSelectedId(id), []);

  const updateStop = useCallback((id: string, patch: Partial<Stop>) => {
    setTrip((t) => ({
      ...t,
      stops: t.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  }, []);

  const moveStop = useCallback((id: string, dir: -1 | 1) => {
    setTrip((t) => {
      const idx = t.stops.findIndex((s) => s.id === id);
      const j = idx + dir;
      if (idx < 0 || j < 0 || j >= t.stops.length) return t;
      const stops = t.stops.slice();
      [stops[idx], stops[j]] = [stops[j], stops[idx]];
      return { ...t, stops };
    });
  }, []);

  /** Move a stop to an absolute index in the list (used by drag-to-reorder). */
  const reorderStop = useCallback((id: string, toIndex: number) => {
    setTrip((t) => {
      const from = t.stops.findIndex((s) => s.id === id);
      if (from < 0 || toIndex < 0 || toIndex >= t.stops.length || from === toIndex) {
        return t;
      }
      const stops = t.stops.slice();
      const [moved] = stops.splice(from, 1);
      stops.splice(toIndex, 0, moved);
      return { ...t, stops };
    });
  }, []);

  const deleteStop = useCallback((id: string) => {
    setTrip((t) => ({ ...t, stops: t.stops.filter((s) => s.id !== id) }));
    setSelectedId((cur) => (cur === id ? null : cur));
  }, []);

  const addStopAfter = useCallback((id: string | null) => {
    setTrip((t) => {
      const s = blankStop();
      const stops = t.stops.slice();
      const idx = id ? stops.findIndex((x) => x.id === id) : stops.length - 1;
      stops.splice(idx + 1, 0, s);
      return { ...t, stops };
    });
  }, []);

  /** Insert a route-shaping via point midway between a stop and the next. */
  const addViaAfter = useCallback((id: string) => {
    setTrip((t) => {
      const idx = t.stops.findIndex((x) => x.id === id);
      if (idx < 0 || idx >= t.stops.length - 1) return t;
      const a = t.stops[idx];
      const b = t.stops[idx + 1];
      const via: Stop = {
        ...blankStop(),
        kind: "via",
        name: "Via point",
        lat: +((a.lat + b.lat) / 2).toFixed(4),
        lon: +((a.lon + b.lon) / 2).toFixed(4),
        driveFromPrevHours: 0,
        driveFromPrevMiles: 0,
      };
      const stops = t.stops.slice();
      stops.splice(idx + 1, 0, via);
      return { ...t, stops };
    });
  }, []);

  /** Re-anchor the trip to the user's current GPS position. If the first stop
   *  is already a "current location" pin, move it; otherwise insert one. */
  const setStartHere = useCallback((lat: number, lon: number) => {
    const at = { lat: +lat.toFixed(5), lon: +lon.toFixed(5) };
    setTrip((t) => {
      const stops = t.stops.slice();
      if (stops[0]?.name?.startsWith("📍")) {
        stops[0] = { ...stops[0], ...at, driveFromPrevHours: 0, driveFromPrevMiles: 0 };
      } else {
        stops.unshift({
          ...blankStop(),
          name: "📍 Current location",
          state: "",
          ...at,
          driveFromPrevHours: 0,
          driveFromPrevMiles: 0,
        });
      }
      return { ...t, stops };
    });
  }, []);

  /**
   * Re-route from the current position: keep the nearest stop ahead and
   * everything after it, drop the stops already behind you, and put a
   * "current location" pin at the front. Vias before the cut go too.
   */
  const headFromHere = useCallback((lat: number, lon: number) => {
    const at = { lat: +lat.toFixed(5), lon: +lon.toFixed(5) };
    setTrip((t) => {
      // nearest real destination stop (skip vias and any prior 📍 pin)
      let cut = -1;
      let best = Infinity;
      t.stops.forEach((s, i) => {
        if (s.kind === "via" || s.name?.startsWith("📍")) return;
        const d = haversineMi(at.lat, at.lon, s.lat, s.lon);
        if (d < best) {
          best = d;
          cut = i;
        }
      });
      const kept = cut >= 0 ? t.stops.slice(cut) : t.stops.slice();
      // first kept stop's inbound drive becomes a straight-line estimate from
      // here; OSRM refines it once the coordinate chain re-routes.
      if (kept[0]) {
        const mi = Math.round(haversineMi(at.lat, at.lon, kept[0].lat, kept[0].lon) * 1.2);
        kept[0] = {
          ...kept[0],
          driveFromPrevMiles: mi,
          driveFromPrevHours: +(mi / 55).toFixed(1),
        };
      }
      const start: Stop = {
        ...blankStop(),
        name: "📍 Current location",
        state: "",
        ...at,
        driveFromPrevHours: 0,
        driveFromPrevMiles: 0,
      };
      return { ...t, stops: [start, ...kept] };
    });
    setSelectedId(null);
  }, []);

  /** Insert an advisor pick right after the first stop (your location/start). */
  const addNextStop = useCallback(
    (partial: { name: string; lat: number; lon: number; state?: string }) => {
      setTrip((t) => {
        const s: Stop = {
          ...blankStop(),
          name: partial.name,
          state: partial.state ?? "",
          lat: +partial.lat.toFixed(5),
          lon: +partial.lon.toFixed(5),
          driveFromPrevHours: 0,
          driveFromPrevMiles: 0,
        };
        const stops = t.stops.slice();
        stops.splice(Math.min(1, stops.length), 0, s);
        return { ...t, stops };
      });
    },
    [],
  );

  /** Keep only your current location (the 📍 pin / first stop) and the final
   *  destination — clears the rigid pre-planned route for leg-by-leg planning. */
  const stripToDestinations = useCallback(() => {
    setTrip((t) => {
      const lastIdx = t.stops.length - 1;
      const kept = t.stops.filter((s, i) => {
        if (s.kind === "via") return false;
        if (s.name?.startsWith("📍")) return true;
        return i === 0 || i === lastIdx;
      });
      return { ...t, stops: kept };
    });
    setSelectedId(null);
  }, []);

  /** REPLACE the whole trip with the given cool route. The caller includes the
   *  start (your actual location) as chain[0] — we never keep the old first stop,
   *  so a route no longer opens in Portland just because the seed did. */
  const applyCoolRoute = useCallback(
    (chain: { name: string; lat: number; lon: number; state?: string }[]) => {
      setTrip((t) => ({
        ...t,
        stops: chain.map((c) => ({
          ...blankStop(),
          name: c.state ? `${c.name}, ${c.state}` : c.name,
          state: c.state ?? "",
          lat: +c.lat.toFixed(5),
          lon: +c.lon.toFixed(5),
          driveFromPrevHours: 0,
          driveFromPrevMiles: 0,
        })),
      }));
      setSelectedId(null);
    },
    [],
  );

  const toggleDone = useCallback((id: string) => {
    setTrip((t) => ({
      ...t,
      stops: t.stops.map((s) => (s.id === id ? { ...s, done: !s.done } : s)),
    }));
  }, []);

  const setTitle = useCallback((title: string) => {
    setTrip((t) => ({ ...t, title }));
  }, []);

  const updateSettings = useCallback((patch: Partial<TripSettings>) => {
    setTrip((t) => ({
      ...t,
      settings: { ...DEFAULT_SETTINGS, ...(t.settings || {}), ...patch },
    }));
  }, []);

  /**
   * Replace the span between a branch's anchor stops (exclusive) with the
   * chosen option's stops, and update the rejoin stop's drive-from-prev.
   */
  const applyBranch = useCallback(
    (branch: Branch, option: BranchOption): { ok: boolean; error?: string } => {
      let error: string | undefined;
      setTrip((t) => {
        const fromIdx = t.stops.findIndex(
          (s) => s.kind !== "via" && s.name.startsWith(branch.fromPrefix),
        );
        const toIdx = t.stops.findIndex(
          (s, i) =>
            i > fromIdx && s.kind !== "via" && s.name.startsWith(branch.toPrefix),
        );
        if (fromIdx < 0 || toIdx < 0) {
          error = `Couldn't find the anchor stops ("${branch.fromPrefix}" → "${branch.toPrefix}"). If you renamed or deleted them, restore them first.`;
          return t;
        }
        const newStops: Stop[] = option.stops.map((s) => ({
          ...s,
          id: newId(),
          kind: s.kind || "overnight",
          extraNights: s.extraNights || 0,
        }));
        const stops = [
          ...t.stops.slice(0, fromIdx + 1),
          ...newStops,
          ...t.stops.slice(toIdx),
        ];
        // update the rejoin stop's inbound drive
        const rejoin = stops[fromIdx + 1 + newStops.length];
        if (rejoin) {
          stops[fromIdx + 1 + newStops.length] = {
            ...rejoin,
            driveFromPrevHours: option.rejoinDrive.hours,
            driveFromPrevMiles: option.rejoinDrive.miles,
          };
        }
        return {
          ...t,
          stops,
          branchChoices: { ...(t.branchChoices || {}), [branch.id]: option.id },
        };
      });
      setSelectedId(null);
      return error ? { ok: false, error } : { ok: true };
    },
    [],
  );

  // Reset clears to a FRESH trip (keeping your current-location pin + settings) —
  // NOT the old Portland→Texas seed. Import a JSON to restore that if ever needed.
  const resetToSeed = useCallback(() => {
    setTrip((t) => {
      const pin = t.stops.find((s) => s.name?.startsWith("📍"));
      return {
        title: "New trip",
        stops: pin ? [{ ...pin, driveFromPrevHours: 0, driveFromPrevMiles: 0 }] : [],
        overview: null,
        settings: { ...DEFAULT_SETTINGS, ...(t.settings || {}) },
        branchChoices: {},
      };
    });
    setSelectedId(null);
  }, []);

  const importTrip = useCallback((raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Trip;
      if (!parsed || !Array.isArray(parsed.stops)) {
        return { ok: false, error: "JSON has no 'stops' array." };
      }
      parsed.stops = parsed.stops.map((s, i) => ({
        ...s,
        id: s.id || `imp-${i}`,
      }));
      parsed.settings = { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) };
      setTrip(parsed);
      setSelectedId(null);
      return { ok: true };
    } catch (e) {
      return { ok: false, error: (e as Error).message };
    }
  }, []);

  const exportTrip = useCallback(() => JSON.stringify(trip, null, 2), [trip]);

  const settings = useMemo(
    () => ({ ...DEFAULT_SETTINGS, ...(trip.settings || {}) }),
    [trip.settings],
  );

  const value = useMemo<TripContextValue>(
    () => ({
      trip,
      settings,
      selectedId,
      select,
      updateStop,
      moveStop,
      reorderStop,
      deleteStop,
      addStopAfter,
      addViaAfter,
      setStartHere,
      headFromHere,
      addNextStop,
      stripToDestinations,
      applyCoolRoute,
      toggleDone,
      setTitle,
      updateSettings,
      applyBranch,
      resetToSeed,
      importTrip,
      exportTrip,
    }),
    [
      trip,
      settings,
      selectedId,
      select,
      updateStop,
      moveStop,
      reorderStop,
      deleteStop,
      addStopAfter,
      addViaAfter,
      setStartHere,
      headFromHere,
      addNextStop,
      stripToDestinations,
      applyCoolRoute,
      toggleDone,
      setTitle,
      updateSettings,
      applyBranch,
      resetToSeed,
      importTrip,
      exportTrip,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTrip() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useTrip must be used within TripProvider");
  return v;
}
