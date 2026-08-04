"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { LegData } from "@/app/types";
import { legKey, loadLeg, getCachedLeg } from "@/app/lib/routing";
import { loadForecasts, type StopForecast } from "@/app/lib/weather";
import { computeDates, computeDayNumbers } from "@/app/lib/schedule";
import { useTrip } from "@/app/components/TripContext";
import { useFuel } from "@/app/components/FuelContext";

export type LegsState = {
  /** legs[i] = drive INTO stops[i]; legs[0] = null */
  legs: (LegData | null)[];
  /** fraction of legs resolved (routing) */
  progress: number;
  /** forecasts positionally aligned with trip.stops */
  forecasts: (StopForecast | undefined)[];
  /** stopId -> planned ISO date */
  dates: Map<string, string>;
  /** stopId -> overnight day number */
  dayNumbers: Map<string, number>;
  totals: {
    routedMi: number;
    routedH: number; // van-adjusted
    allRouted: boolean;
    fuelGal: number;
    fuelCost: number;
  };
};

const Ctx = createContext<LegsState | null>(null);

export function LegsProvider({ children }: { children: React.ReactNode }) {
  const { trip, settings } = useTrip();
  const { priceForStop } = useFuel();
  const stops = trip.stops;

  const [legs, setLegs] = useState<(LegData | null)[]>([]);
  const [forecasts, setForecasts] = useState<(StopForecast | undefined)[]>([]);
  const genRef = useRef(0);

  // Signature of the coordinates chain — refetch only when it changes.
  const coordSig = useMemo(
    () => stops.map((s) => `${s.lat.toFixed(4)},${s.lon.toFixed(4)}`).join("|"),
    [stops],
  );

  /* ------------------------------ routing ------------------------------ */
  useEffect(() => {
    const gen = ++genRef.current;
    // Immediate pass from cache, then fetch the misses.
    const initial: (LegData | null)[] = stops.map((s, i) =>
      i === 0 ? null : getCachedLeg(legKey(stops[i - 1], s)),
    );
    setLegs(initial);
    stops.forEach((s, i) => {
      if (i === 0) return;
      const cached = initial[i];
      if (cached && cached.profile) return;
      loadLeg(stops[i - 1], s).then((leg) => {
        if (genRef.current !== gen || !leg) return;
        setLegs((prev) => {
          const next = prev.slice();
          next[i] = leg;
          return next;
        });
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coordSig]);

  /* ------------------------------ weather ------------------------------ */
  // Forecasts are positionally aligned with trip.stops, so the signature must
  // cover EVERY stop (vias included) — any insertion shifts the alignment.
  const overnightSig = useMemo(
    () => stops.map((s) => `${s.lat.toFixed(2)},${s.lon.toFixed(2)}`).join("|"),
    [stops],
  );
  useEffect(() => {
    let alive = true;
    loadForecasts(stops).then((fc) => {
      if (alive && fc) setForecasts(fc);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overnightSig]);

  /* ---------------------------- derived state --------------------------- */
  const dates = useMemo(() => computeDates(trip), [trip]);
  const dayNumbers = useMemo(() => computeDayNumbers(stops), [stops]);

  const value = useMemo<LegsState>(() => {
    const resolved = legs.filter(Boolean).length;
    const expected = Math.max(stops.length - 1, 1);
    let routedMi = 0;
    let routedH = 0;
    let fuelCost = 0; // summed per-leg using each leg's regional diesel price
    let allRouted = stops.length > 1;
    stops.forEach((s, i) => {
      if (i === 0) return;
      const leg = legs[i];
      let legMi: number;
      if (leg) {
        legMi = leg.distanceMi;
        routedH += leg.durationH * settings.speedFactor;
      } else {
        legMi = s.driveFromPrevMiles || 0;
        routedH += s.driveFromPrevHours || 0;
        allRouted = false;
      }
      routedMi += legMi;
      const legGal = settings.mpg > 0 ? legMi / settings.mpg : 0;
      fuelCost += legGal * priceForStop(s);
    });
    const fuelGal = settings.mpg > 0 ? routedMi / settings.mpg : 0;
    return {
      legs,
      progress: resolved / expected,
      forecasts,
      dates,
      dayNumbers,
      totals: {
        routedMi: Math.round(routedMi),
        routedH: +routedH.toFixed(1),
        allRouted,
        fuelGal: +fuelGal.toFixed(1),
        fuelCost: Math.round(fuelCost),
      },
    };
  }, [legs, stops, forecasts, dates, dayNumbers, settings, priceForStop]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLegs() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLegs must be used within LegsProvider");
  return v;
}
