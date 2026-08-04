# 🧭 Wayward — Van Route Planner

An interactive, editable trip platform for a cross-country van-life journey:
**Portland, OR → 🚀 Starbase / Boca Chica, TX → Franklin, TN.**

Built around these non-negotiables:

- **≤ 2–3 hours driving per day.**
- **Daily Planet Fitness** for a workout + shower (no-PF gap days are flagged).
- **No paid lodging** — free, van-legal overnight parking only: rest areas & welcome centers, Walmart / Cracker Barrel / casino lots, truck stops, BLM land.
- **Traveling with a dog** — dog spots at every stop; July heat safety runs through everything.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000  (or :3001 if 3000 is taken)
```

### Live diesel setup

The live diesel price (⚙ settings) uses the free U.S. EIA open API, which needs a key:

1. Get a free key (~1 min): <https://www.eia.gov/opendata/register.php>
2. `cp .env.local.example .env.local` and paste your key into `EIA_API_KEY=`
3. Restart `npm run dev`.

Without a key everything else works; the diesel button just reports the key is missing. The key stays server-side (used only by the `/api/diesel` route) and is never exposed to the browser.

## Features

### Map & route
- **Real road routing** — legs follow actual highways (OSRM), with true road miles and van-adjusted drive times (tunable speed factor). First load routes all legs progressively (~30s) and caches them in the browser.
- **Terrain intelligence** — every leg gets an elevation profile, total climb, and **max sustained grade**; legs are colored on the map (sky = easy, amber = 4%+, red = 6%+). Expand a stop to see its profile chart.
- **Reshape the route** — drag any pin; insert **◆ via points** (from a stop's actions) and drag them to pull a leg onto a different road, without adding an overnight day.

### 📍 Live location ("where am I on my route")
- **Follow-me dot** — tap **Locate me** (in the list) or the **📍/🎯** button on the map to show your live position, with an **accuracy ring** and a heading arrow. In follow mode the map recenters as you move — no need to leave the app to see where you are.
- **Situational readout** — nearest stop + distance & compass heading, straight-line distance to your destination, and current speed.
- **Re-anchor to where you are** — **🧭 Re-route from here** drops the stops you've already passed and keeps the rest of the plan ahead of you; or *set as start* to insert your position without trimming.
- **Honest about accuracy** — a Wi-Fi-only iPad has **no GPS chip** and locates coarsely (the panel says so when the fix is rough); an iPhone or cellular iPad tracks far better. Location also needs a **secure origin** — on a phone/tablet, open the **deployed https site**, not the `http://…` LAN dev address, or the browser blocks it.

### 🧭 Next Leg Advisor (temp-aware, dynamic)
Instead of following a rigid script, plan the trip **one leg at a time from where you actually are** — built for going off-script to chase cooler weather.
- **Candidate next stops** — real US towns within your **max drive time**, from a bundled GeoNames dataset (pop ≥ 5,000, ~7,500 towns) — local + instant, no flaky geo API on the road.
- **Ranked on what matters** — each candidate is scored on **forecast high (Open-Meteo), progress toward your destination, and drive-time fit**, with a **Coolest / Balanced / Progress** priority toggle. The top pick is highlighted; candidates also appear as **temp-colored dots on the map**.
- **Local sights** — notable places near each option (Wikipedia geosearch), so you know what's worth a stop.
- **One tap to adopt** — "Make _town_ my next stop" inserts it (with its state, so regional fuel pricing follows).
- **Clear the old route** — one button reduces the trip to your **current location + Starbase + final destination**, so you're planning legs, not fighting a pre-baked itinerary.

### Route options (milestone decisions)
Four researched branch points, each with honest pros/cons, stats (miles, days, PF coverage, July temps, terrain, parking difficulty), and a recommendation — switch with one click:
1. **Oregon** — I-5 valley vs US-97 high desert via Bend (cool nights for the dog)
2. **California** — CA-99 Central Valley furnace vs US-101 coast
3. **Desert crossing** — I-10 low road vs I-40 high road via Flagstaff (7,000 ft, 85°F instead of 115°F)
4. **The return** — Gulf Coast I-10 vs inland I-35/I-30/I-40 via Austin–Memphis

### Schedule & weather
- Set a **departure date** (⚙ settings) — every stop gets a planned date; add **extra nights** at any stop and later dates cascade.
- **16-day forecasts** per stop (Open-Meteo), shown against each stop's planned date: 🔥 red ≥100°F, amber ≥90°F, rain chance when relevant.

### Van utilities
- **Fuel** — per-leg and whole-trip gallons + cost from your MPG and each leg's regional diesel price.
- **⛽ Live diesel by region (EIA)** — every leg is priced by the **region it ends in** (PADD: West Coast / Rocky Mountain / Gulf Coast / Midwest / East Coast), pulled live from the free U.S. EIA open API. Regions load — and the trip's fuel total recomputes — **automatically as you edit the route**. Weekly regional average, not per-station. Any leg without a live price falls back to the manual diesel $/gal. ⚙ settings shows the per-region table; requires a free `EIA_API_KEY` (see [Live diesel setup](#live-diesel-setup)).
- **🧭 Directions — Apple *or* Google** — one tap on any stop (the **A / G** buttons in its row, the two buttons when expanded, or a map pin's popup) opens native driving directions. Both are offered because their location stacks differ — use whichever tracks better on the device in your hand.
- **Easy editing** — **drag the ⠿ handle** to reorder stops (works on touch + mouse) and **edit a stop's name inline** in its row, no editor to open.
- **GPX export** — waypoints + road-following track for offline nav apps (OsmAnd, Gaia, Garmin) — useful in west-Texas dead zones.
- **JSON export/import** — full trip backup, movable between devices.
- **Interactive ops checklist** — the trip-briefing checklist has tap-to-check state.

Everything persists in the browser (localStorage). Export JSON periodically as a backup.

## Data honesty

- **Overnight legality is fragile** — every spot is tagged `yes / likely / verify / no`. Treat `verify` as "read the sign / ask the manager." Cross-check with iOverlander/Campendium.
- **PF hours change** — 24h status varies by day of week at some clubs; confirm before relying on a late shower.
- **July heat with a dog aboard is the governing constraint** — the briefing and the I-40 route option exist because of it.
- **Starbase launches slip** — keep flex days at Harlingen/Brownsville; watch the Cameron County road-closure calendar.

## Architecture

Next.js (App Router) + React + react-leaflet + Tailwind. Almost entirely client-side; the only backend is one route handler:
- Routing: OSRM public demo server (cached per leg in localStorage)
- Elevation: Open-Meteo elevation API (75 samples/leg, smoothed, 2-mi sustained-grade window)
- Weather: Open-Meteo forecast API (one multi-location call, 6h cache)
- Diesel: EIA open API via `app/api/diesel` route handler (API key stays server-side). `FuelContext` fetches each region the route touches, caches per region for a day, and prices every leg by its destination region; `LegsContext` sums the trip fuel cost from those per-leg prices
- Location: browser Geolocation API (`watchPosition`) in `LocationContext`; live dot/accuracy + follow-me live in `MapView`. Requires a secure origin (https or localhost) — a Wi-Fi-only iPad has no GPS chip, so accuracy is device-bound
- Next Leg Advisor: `app/lib/legPlanner.ts` scores/ranks candidate towns on heat + progress + drive-fit. Candidate towns come from a **bundled** dataset (`app/data/us-cities.json`, GeoNames pop≥5000) served by `app/api/places` (kind=towns) — deliberately local, not Overpass, which proved too flaky for on-the-road use. Sights via Wikipedia geosearch (`kind=sights`). Drive times via the OSRM **table** service (one call for all candidates), temps via one Open-Meteo call. `NextLegContext` shares results between the panel and map markers.
- Seed data: `app/data/trip.data.ts` (route) and `app/data/branches.ts` (alternatives); user edits live in localStorage and survive deploys.
