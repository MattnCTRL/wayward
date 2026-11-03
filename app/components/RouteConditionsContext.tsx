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
  assembleRouteConditions,
  buildRouteLine,
  fetchRouteWx,
  routeSig,
  sampleRoute,
  type RouteConditions,
} from "@/app/lib/routeConditions";

type RouteConditionsValue = { cond: RouteConditions | null; loading: boolean };

const Ctx = createContext<RouteConditionsValue | null>(null);

export function RouteConditionsProvider({ children }: { children: React.ReactNode }) {
  const { trip } = useTrip();
  const { legs, totals } = useLegs();
  const stops = trip.stops;

  const [raw, setRaw] = useState<{
    samples: [number, number, number][];
    wx: Awaited<ReturnType<typeof fetchRouteWx>>;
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
      const wx = await fetchRouteWx(
        samples.map((s) => ({ lat: s[0], lon: s[1] })),
        sig,
      );
      if (gen.current !== myGen) return; // superseded by a newer route
      lastSig.current = sig;
      setRaw({ samples, wx });
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geoSig]);

  const cond = useMemo(
    () => (raw ? assembleRouteConditions(raw.samples, raw.wx, totals.routedMi || 0) : null),
    [raw, totals.routedMi],
  );

  const value = useMemo<RouteConditionsValue>(() => ({ cond, loading }), [cond, loading]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useRouteConditions() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useRouteConditions must be used within RouteConditionsProvider");
  return v;
}
