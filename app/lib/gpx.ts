import type { LegData, Stop, Trip } from "@/app/types";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Build a GPX file: waypoints for every overnight stop plus (when routing has
 * resolved) a track following the real road geometry. Importable by Garmin,
 * OsmAnd, Gaia, organic maps, etc. — good offline backup for dead-cell zones.
 */
export function buildGpx(trip: Trip, legs: (LegData | null)[]): string {
  const wpts = trip.stops
    .filter((s) => s.kind !== "via")
    .map(
      (s, i) => `  <wpt lat="${s.lat}" lon="${s.lon}">
    <name>${esc(`${i}. ${s.name}`)}</name>
    <desc>${esc(
      [
        s.planetFitness?.available
          ? `PF: ${s.planetFitness.name || "yes"}${s.planetFitness.address ? " — " + s.planetFitness.address : ""}`
          : "No PF nearby",
        s.overnight?.[0]
          ? `Overnight: ${s.overnight[0].name || s.overnight[0].type} — ${s.overnight[0].location}`
          : "",
        s.cautions || "",
      ]
        .filter(Boolean)
        .join(" | "),
    )}</desc>
  </wpt>`,
    )
    .join("\n");

  const trkpts = trip.stops
    .map((s, i) => {
      const leg = legs[i];
      if (i > 0 && leg && leg.geometry.length > 1) {
        return leg.geometry
          .map(([lat, lon]) => `      <trkpt lat="${lat}" lon="${lon}"/>`)
          .join("\n");
      }
      return `      <trkpt lat="${s.lat}" lon="${s.lon}"/>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Wayward" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>${esc(trip.title)}</name></metadata>
${wpts}
  <trk>
    <name>${esc(trip.title)} — route</name>
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
</gpx>
`;
}
