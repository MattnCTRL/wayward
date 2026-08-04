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

/** A single geolocation fix, normalized from the browser Geolocation API. */
export type Fix = {
  lat: number;
  lon: number;
  /** reported accuracy radius, meters (bigger = coarser) */
  accuracyM: number;
  /** heading in degrees (0 = N), or null when stationary / unavailable */
  heading: number | null;
  /** ground speed in m/s, or null when unavailable */
  speedMps: number | null;
  ts: number;
};

type Status = "idle" | "locating" | "active" | "denied" | "unsupported" | "error";

type LocationValue = {
  fix: Fix | null;
  status: Status;
  error: string | null;
  /** whether the map should recenter on each new fix */
  following: boolean;
  setFollowing: (b: boolean) => void;
  /** begin (or resume) watching position — call from a user gesture */
  start: () => void;
  /** stop watching */
  stop: () => void;
};

const Ctx = createContext<LocationValue | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [fix, setFix] = useState<Fix | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [following, setFollowing] = useState(false);
  const watchId = useRef<number | null>(null);

  const start = useCallback(() => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setStatus("unsupported");
      setError("This browser doesn't support location.");
      return;
    }
    if (typeof window !== "undefined" && !window.isSecureContext) {
      setStatus("unsupported");
      setError(
        "Location needs a secure (https) connection. On your iPad, open the deployed https site — not the http dev address.",
      );
      return;
    }
    setFollowing(true);
    if (watchId.current != null) return; // already watching
    setStatus("locating");
    setError(null);
    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const c = pos.coords;
        setFix({
          lat: c.latitude,
          lon: c.longitude,
          accuracyM: c.accuracy ?? 0,
          heading:
            c.heading != null && !Number.isNaN(c.heading) ? c.heading : null,
          speedMps:
            c.speed != null && !Number.isNaN(c.speed) ? c.speed : null,
          ts: pos.timestamp,
        });
        setStatus("active");
        setError(null);
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          if (watchId.current != null) {
            navigator.geolocation.clearWatch(watchId.current);
            watchId.current = null;
          }
          setStatus("denied");
          setError(
            "Location permission denied. Enable it in Settings → Safari → Location (or tap ‘AA’ → Website Settings), then tap Locate again.",
          );
        } else {
          // POSITION_UNAVAILABLE / TIMEOUT — a weak or absent fix (desktop,
          // indoors, Wi-Fi-only iPad). Surface it instead of spinning forever;
          // the watch stays alive and recovers to "active" if a fix later arrives.
          setStatus((s) => (s === "active" ? "active" : "error"));
          setError(
            err.code === err.TIMEOUT
              ? "Location is taking a while — still trying. You can plan from your start stop meanwhile."
              : "Can't get a location fix right now (weak GPS/Wi-Fi, or on desktop). Planning still works from your start stop — tap Retry to try again.",
          );
        }
      },
      { enableHighAccuracy: true, maximumAge: 4000, timeout: 20000 },
    );
  }, []);

  const stop = useCallback(() => {
    if (watchId.current != null && typeof navigator !== "undefined") {
      navigator.geolocation.clearWatch(watchId.current);
    }
    watchId.current = null;
    setStatus("idle");
    setFollowing(false);
  }, []);

  // Cleanup-only: release the watch if the app unmounts.
  useEffect(
    () => () => {
      if (watchId.current != null && typeof navigator !== "undefined") {
        navigator.geolocation.clearWatch(watchId.current);
      }
    },
    [],
  );

  const value = useMemo<LocationValue>(
    () => ({ fix, status, error, following, setFollowing, start, stop }),
    [fix, status, error, following, start, stop],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocation() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLocation must be used within LocationProvider");
  return v;
}
