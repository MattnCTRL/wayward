import { PADD_BASELINE, PADD_LABEL, PADD_SERIES, type Padd } from "@/app/lib/fuel";
import { extractPrice, serperSearch } from "@/app/lib/serper";

/**
 * GET /api/fuel?region=R40
 * Returns a REGULAR GASOLINE $/gal for a PADD region. ALWAYS 200 (never an
 * error status — a missing key is an expected state, not a failure, so the
 * client console stays clean). Source order: EIA (if EIA_API_KEY) → Serper
 * live search (if SERPER_API_KEY) → bundled regional baseline.
 */
export async function GET(request: Request): Promise<Response> {
  const region = new URL(request.url).searchParams.get("region") as Padd | null;
  if (!region || !(region in PADD_SERIES)) {
    return Response.json(
      { error: `Unknown region "${region}". Expected one of ${Object.keys(PADD_SERIES).join(", ")}.` },
      { status: 400 },
    );
  }

  // 1) EIA weekly retail regular gasoline (most authoritative), if a key is configured.
  const eiaKey = process.env.EIA_API_KEY;
  if (eiaKey) {
    try {
      const url = `https://api.eia.gov/v2/seriesid/${PADD_SERIES[region]}?api_key=${eiaKey}`;
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (res.ok) {
        const json = await res.json();
        const rows = (json.response?.data ?? []).filter(
          (r: { value: number | string | null }) => r.value != null,
        );
        if (rows.length) {
          rows.sort((a: { period: string }, b: { period: string }) => (a.period < b.period ? 1 : -1));
          return Response.json({
            region,
            price: Number(rows[0].value),
            period: rows[0].period,
            source: "eia",
            units: "$/gal",
          });
        }
      }
    } catch {
      /* fall through to Serper / baseline */
    }
  }

  // 2) Live Serper search (uses the user's SERPER_API_KEY) — regular gas only.
  // Search snippets love stale year-old articles, so a "live" price more than
  // 15% off the AAA-calibrated baseline is treated as extraction noise.
  const serp = await serperSearch(
    `average regular gas price ${PADD_LABEL[region]} USA per gallon today AAA`,
  );
  const live = extractPrice(serp);
  const base = PADD_BASELINE[region];
  if (live != null && Math.abs(live - base) / base <= 0.15) {
    return Response.json({ region, price: live, period: "live", source: "serper", units: "$/gal" });
  }

  // 3) Bundled semi-accurate regional baseline — always available.
  return Response.json({
    region,
    price: PADD_BASELINE[region],
    period: "regional avg",
    source: "baseline",
    units: "$/gal",
  });
}
