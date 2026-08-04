/** Initial great-circle bearing from point 1 → point 2, in degrees (0 = N). */
export function bearingDeg(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δλ = toRad(lon2 - lon1);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

/** 8-point compass label (N, NE, E, …) for a bearing in degrees. */
export function compass8(deg: number): string {
  return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(deg / 45) % 8];
}

/** Great-circle distance in miles. */
export function haversineMi(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 3958.8; // earth radius, mi
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Decode a Google/OSRM encoded polyline (precision 5) into [lat, lon] pairs. */
export function decodePolyline(str: string): [number, number][] {
  const coords: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lon = 0;
  while (index < str.length) {
    for (const which of [0, 1] as const) {
      let result = 0;
      let shift = 0;
      let byte: number;
      do {
        byte = str.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      const delta = result & 1 ? ~(result >> 1) : result >> 1;
      if (which === 0) lat += delta;
      else lon += delta;
    }
    coords.push([lat / 1e5, lon / 1e5]);
  }
  return coords;
}

/**
 * Resample a polyline to at most `n` points, evenly spaced by distance,
 * returning [lat, lon, cumulativeMi] triples.
 */
export function resampleLine(
  line: [number, number][],
  n: number,
): [number, number, number][] {
  if (line.length === 0) return [];
  // cumulative distances
  const cum: number[] = [0];
  for (let i = 1; i < line.length; i++) {
    cum.push(
      cum[i - 1] +
        haversineMi(line[i - 1][0], line[i - 1][1], line[i][0], line[i][1]),
    );
  }
  const total = cum[cum.length - 1];
  if (total === 0 || line.length <= n) {
    return line.map((p, i) => [p[0], p[1], cum[i]]);
  }
  const out: [number, number, number][] = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const target = (total * k) / (n - 1);
    while (j < cum.length - 2 && cum[j + 1] < target) j++;
    const span = cum[j + 1] - cum[j] || 1;
    const t = (target - cum[j]) / span;
    out.push([
      line[j][0] + (line[j + 1][0] - line[j][0]) * t,
      line[j][1] + (line[j + 1][1] - line[j][1]) * t,
      target,
    ]);
  }
  return out;
}
