"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Stop } from "@/app/types";
import {
  baselineQuote,
  loadDiesel,
  paddForState,
  paddsInTrip,
  type DieselQuote,
  type Padd,
} from "@/app/lib/fuel";
import { useTrip } from "@/app/components/TripContext";

type FuelValue = {
  /** diesel price per region — bundled baseline, overridden by a live fetch */
  byRegion: Partial<Record<Padd, DieselQuote>>;
  /** true once a live (non-baseline) price has loaded */
  live: boolean;
  loading: boolean;
  error: string | null;
  /** PADD region a stop sits in (null for vias / unknown states) */
  regionForStop: (stop: Stop) => Padd | null;
  /** diesel $/gal to charge a leg ending at this stop (regional, else fallback) */
  priceForStop: (stop: Stop) => number;
  /** fetch live diesel for the route's regions (EIA → Serper → baseline) */
  refresh: () => void;
};

const Ctx = createContext<FuelValue | null>(null);

export function FuelProvider({ children }: { children: React.ReactNode }) {
  const { trip, settings } = useTrip();
  const regions = useMemo(() => paddsInTrip(trip.stops), [trip.stops]);

  // Live overrides fetched on demand; empty by default (NO auto-fetch, so the
  // browser console stays clean even without an EIA/Serper key).
  const [overrides, setOverrides] = useState<Partial<Record<Padd, DieselQuote>>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Every route region gets a semi-accurate DIESEL baseline instantly (no API);
  // a live value overrides it once the user hits refresh.
  const byRegion = useMemo(() => {
    const m: Partial<Record<Padd, DieselQuote>> = {};
    for (const r of regions) m[r] = overrides[r] ?? baselineQuote(r);
    return m;
  }, [regions, overrides]);

  const refresh = useCallback(() => {
    if (regions.length === 0) return;
    setLoading(true);
    setError(null);
    (async () => {
      const results = await Promise.allSettled(regions.map((r) => loadDiesel(r)));
      const next: Partial<Record<Padd, DieselQuote>> = {};
      let firstErr: string | null = null;
      results.forEach((res, i) => {
        if (res.status === "fulfilled") next[regions[i]] = res.value;
        else if (!firstErr) firstErr = (res.reason as Error).message;
      });
      if (Object.keys(next).length) setOverrides((prev) => ({ ...prev, ...next }));
      if (firstErr && Object.keys(next).length === 0) setError(firstErr);
      setLoading(false);
    })();
  }, [regions]);

  const regionForStop = useCallback(
    (stop: Stop): Padd | null => (stop.kind === "via" ? null : paddForState(stop.state)),
    [],
  );

  const fallback = settings.dieselPrice;
  const priceForStop = useCallback(
    (stop: Stop): number => {
      const r = regionForStop(stop);
      const q = r ? byRegion[r] : undefined;
      return q ? q.price : fallback;
    },
    [byRegion, fallback, regionForStop],
  );

  const value = useMemo<FuelValue>(
    () => ({
      byRegion,
      live: Object.values(overrides).some((q) => q && q.source !== "baseline"),
      loading,
      error,
      regionForStop,
      priceForStop,
      refresh,
    }),
    [byRegion, overrides, loading, error, regionForStop, priceForStop, refresh],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useFuel() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useFuel must be used within FuelProvider");
  return v;
}
