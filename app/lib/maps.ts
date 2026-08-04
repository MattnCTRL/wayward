/**
 * Apple Maps deep links. On macOS / iOS these open the native Maps app;
 * elsewhere they fall back to the Apple Maps web view.
 * URL scheme ref: https://developer.apple.com/library/archive/featuredarticles/iPhoneURLScheme_Reference/MapLinks/MapLinks.html
 */

const BASE = "https://maps.apple.com/";

type LatLon = { lat: number; lon: number };

/** Driving directions to `dest`. With no `origin`, Maps routes from the
 *  device's current location — the one-tap "navigate me there" case. */
export function appleMapsDir(dest: LatLon, origin?: LatLon | null): string {
  const parts = [`daddr=${dest.lat},${dest.lon}`, "dirflg=d"];
  if (origin) parts.unshift(`saddr=${origin.lat},${origin.lon}`);
  return `${BASE}?${parts.join("&")}`;
}

/** Drop a pin at coordinates, labelled if given. */
export function appleMapsAt(lat: number, lon: number, label?: string): string {
  const q = encodeURIComponent(label || `${lat},${lon}`);
  return `${BASE}?ll=${lat},${lon}&q=${q}`;
}

/** Search Apple Maps for a free-text place / address. */
export function appleMapsPlace(query: string): string {
  return `${BASE}?q=${encodeURIComponent(query)}`;
}

/* --------------------------- Google Maps ---------------------------------
 * Same idea via the Google Maps URL API. Opens the Google Maps app on devices
 * that have it, else the web. Google uses a different location stack than Apple
 * — handy when Apple Maps won't track well on a given device.
 * Ref: https://developers.google.com/maps/documentation/urls/get-started
 */

/** Driving directions to `dest`; routes from current location when `origin` omitted. */
export function googleMapsDir(dest: LatLon, origin?: LatLon | null): string {
  const o = origin ? `&origin=${origin.lat},${origin.lon}` : "";
  return `https://www.google.com/maps/dir/?api=1${o}&destination=${dest.lat},${dest.lon}&travelmode=driving`;
}

/** Drop a pin / search Google Maps at coordinates. */
export function googleMapsAt(lat: number, lon: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
}

/** Search Google Maps for a free-text place / address. */
export function googleMapsPlace(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
