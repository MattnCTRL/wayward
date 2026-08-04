/** Free place search via Open-Meteo's geocoding API (no key). Type any city,
 *  with or without a state ("Franklin, TN", "franklin tn", "Bend OR"). */

export type GeoResult = {
  name: string;
  lat: number;
  lon: number;
  admin1?: string; // state/region
  country?: string;
};

const US_STATES: Record<string, string> = {
  al: "Alabama", ak: "Alaska", az: "Arizona", ar: "Arkansas", ca: "California",
  co: "Colorado", ct: "Connecticut", de: "Delaware", fl: "Florida", ga: "Georgia",
  hi: "Hawaii", id: "Idaho", il: "Illinois", in: "Indiana", ia: "Iowa",
  ks: "Kansas", ky: "Kentucky", la: "Louisiana", me: "Maine", md: "Maryland",
  ma: "Massachusetts", mi: "Michigan", mn: "Minnesota", ms: "Mississippi",
  mo: "Missouri", mt: "Montana", ne: "Nebraska", nv: "Nevada", nh: "New Hampshire",
  nj: "New Jersey", nm: "New Mexico", ny: "New York", nc: "North Carolina",
  nd: "North Dakota", oh: "Ohio", ok: "Oklahoma", or: "Oregon", pa: "Pennsylvania",
  ri: "Rhode Island", sc: "South Carolina", sd: "South Dakota", tn: "Tennessee",
  tx: "Texas", ut: "Utah", vt: "Vermont", va: "Virginia", wa: "Washington",
  wv: "West Virginia", wi: "Wisconsin", wy: "Wyoming", dc: "District of Columbia",
};

async function search(term: string): Promise<GeoResult[]> {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(term)}&count=8&language=en&format=json`,
    );
    if (!res.ok) return [];
    const json = await res.json();
    return ((json.results ?? []) as {
      name: string;
      latitude: number;
      longitude: number;
      admin1?: string;
      country_code?: string;
    }[]).map((r) => ({
      name: r.name,
      lat: r.latitude,
      lon: r.longitude,
      admin1: r.admin1,
      country: r.country_code,
    }));
  } catch {
    return [];
  }
}

export async function geocodePlace(q: string): Promise<GeoResult[]> {
  const raw = q.trim();
  if (raw.length < 2) return [];

  const cityPart = raw.split(",")[0].trim();
  const words = cityPart.split(/\s+/);
  // intended state: text after a comma, else the trailing token ("franklin tn")
  const tail = (raw.includes(",") ? raw.split(",").slice(1).join(" ") : words[words.length - 1])
    .trim()
    .toLowerCase();
  const wantState =
    US_STATES[tail] ?? Object.values(US_STATES).find((s) => s.toLowerCase() === tail) ?? null;

  // Try the city name; if the tail was a state token, also try dropping it.
  const terms: string[] = [];
  if (wantState && words.length > 1) terms.push(words.slice(0, -1).join(" "));
  terms.push(cityPart);

  for (const term of terms) {
    if (term.length < 2) continue;
    let results = await search(term);
    if (results.length === 0) continue;
    if (wantState) {
      const inState = results.filter((r) => r.admin1?.toLowerCase() === wantState.toLowerCase());
      results = [...inState, ...results.filter((r) => r.admin1?.toLowerCase() !== wantState.toLowerCase())];
    }
    return results.slice(0, 6);
  }
  return [];
}

/** Label like "Franklin, Tennessee". */
export function geoLabel(g: GeoResult): string {
  return g.admin1 ? `${g.name}, ${g.admin1}` : `${g.name}${g.country ? `, ${g.country}` : ""}`;
}
