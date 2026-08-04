"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTrip } from "@/app/components/TripContext";
import { useLegs } from "@/app/components/LegsContext";
import {
  assembleRouteHeat,
  buildRouteLine,
  fetchRouteHighs,
  routeSig,
  sampleRoute,
  type RouteHeat,
} from "@/app/lib/routeHeat";

type RouteHeatValue = { heat: RouteHeat | null; loading: boolean; limitF: number };

const Ctx = createContext<RouteHeatValue | null>(null);

export function RouteHeatProvider({ children }: { children: React.ReactNode }) {
  const { trip, settings } = useTrip();
  const { legs, totals } = useLegs();
  const limitF = settings.maxComfortF ?? 90;
  const stops = trip.stops;

  const [raw, setRaw] = useState<{
    samples: [number, number, number][];
    highs: (number | null)[];
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const gen = useRef(0);
  const lastSig = useRef<string>("");

  // Refetch only when the sampled PATH changes (leg geometry / stop coords),
  // not when unrelated settings change. Legs stream in from OSRM one-by-one,
  // so a 500ms debounce coalesces them + the fallback→routed transition.
  const geoSig = useMemo(
    () =>
      stops.map((s) => `${s.lat.toFixed(3)},${s.lon.toFixed(3)}`).join(";") +
      "#" +
      legs.map((l) => (l ? `${l.geometry.length}:${Math.round(l.distanceMi)}` : "x")).join("|"),
    [stops, legs],
  );

  useEffect(() => {
    const myGen = ++gen.current;
    const t = setTimeout(async () => {
      if (stops.length < 2) {
        setRaw(null);
        setLoading(false);
        return;
      }
      const line = buildRouteLine(stops, legs);
      const samples = sampleRoute(line);
      const sig = routeSig(samples);
      if (sig === lastSig.current) return; // path unchanged since last fetch
      setLoading(true);
      const highs = await fetchRouteHighs(
        samples.map((s) => ({ lat: s[0], lon: s[1] })),
        sig,
      );
      if (gen.current !== myGen) return; // superseded by a newer route
      lastSig.current = sig;
      setRaw({ samples, highs });
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geoSig]);

  // Heat view recomputes instantly when the limit changes — no refetch.
  const heat = useMemo(
    () => (raw ? assembleRouteHeat(raw.samples, raw.highs, limitF, totals.routedMi || 0) : null),
    [raw, limitF, totals.routedMi],
  );

  const value = useMemo<RouteHeatValue>(
    () => ({ heat, loading, limitF }),
    [heat, loading, limitF],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useRouteHeat() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useRouteHeat must be used within RouteHeatProvider");
  return v;
}
