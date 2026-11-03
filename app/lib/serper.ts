/**
 * Server-side Serper (google.serper.dev) search helper. Reads SERPER_API_KEY
 * from the environment; never exposes the key to the client. Used for live
 * lookups ("is this rest area open?", current diesel prices) surfaced in the UI.
 */

export type SerperResult = {
  answerBox?: { answer?: string; snippet?: string; title?: string };
  knowledgeGraph?: { title?: string; attributes?: Record<string, string> };
  organic?: { title?: string; snippet?: string; link?: string; date?: string }[];
};

export function hasSerper(): boolean {
  return !!process.env.SERPER_API_KEY;
}

export async function serperSearch(query: string, num = 6): Promise<SerperResult | null> {
  const key = process.env.SERPER_API_KEY;
  if (!key) return null;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: { "X-API-KEY": key, "Content-Type": "application/json" },
      body: JSON.stringify({ q: query, num }),
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as SerperResult;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

/** Pull a plausible US pump price ($2.50–$8.00/gal) from a Serper result.
 *  Requires a $ sign and cents ("$4.37") — a bare "4" in prose is not a price —
 *  and takes the MEDIAN of every match across snippets, so one stale article
 *  can't drag the quote; most snippets for "average gas price X" carry the
 *  current figure. */
export function extractPrice(r: SerperResult | null): number | null {
  if (!r) return null;
  const texts: string[] = [];
  if (r.answerBox?.answer) texts.push(r.answerBox.answer);
  if (r.answerBox?.snippet) texts.push(r.answerBox.snippet);
  for (const o of r.organic ?? []) if (o.snippet) texts.push(o.snippet);
  const vals: number[] = [];
  for (const t of texts) {
    for (const m of t.matchAll(/\$\s?([2-7]\.\d{2})\b/g)) {
      const v = Number(m[1]);
      if (v >= 2.5 && v <= 8) vals.push(v);
    }
  }
  if (vals.length === 0) return null;
  vals.sort((a, b) => a - b);
  const mid = Math.floor(vals.length / 2);
  const med = vals.length % 2 ? vals[mid] : (vals[mid - 1] + vals[mid]) / 2;
  return Math.round(med * 100) / 100;
}
