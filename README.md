# Wayward

A road-trip planner built around one real trip at a time. It started as a van
route from Portland, OR to Starbase, TX and on to Franklin, TN, and was
retooled in November 2026 for a tow run from Farr West, UT to Franklin, TN: a
pickup pulling a 5x8 trailer, with an EV following from Supercharger to
Supercharger.

The route is edited on a map, and what the planner reports comes from live,
free data sources: road geometry, elevation, forecasts sampled along the driven
road, weather alerts and regional fuel prices.

Live at [wayward-tau.vercel.app](https://wayward-tau.vercel.app).

## Run it

```bash
npm install
npm run dev   # http://localhost:3000
```

Everything works with no configuration. Two optional keys improve fuel prices:

| Variable | Purpose |
| --- | --- |
| `EIA_API_KEY` | Weekly regional gasoline prices from the U.S. EIA open API ([free key](https://www.eia.gov/opendata/register.php)) |
| `SERPER_API_KEY` | Fallback live price lookup through Serper search |

Copy `.env.local.example` to `.env.local` and restart. Keys stay on the server;
without either, fuel cost uses a bundled regional baseline.

## Features

### Map and route

- **Road routing.** Legs follow real highways (OSRM), with road miles and
  adjusted drive times. Routes are cached per leg in the browser.
- **Terrain.** Every leg gets an elevation profile, total climb and maximum
  sustained grade.
- **Reshaping.** Drag any pin, or insert via points to pull a leg onto a
  different road without adding an overnight stop.

### Conditions along the road

- **Route conditions.** The forecast is sampled along the driven geometry, not
  only at the stops, and flags the three things that end a trailer day over the
  next five days: wind gusts, snowfall and hard cold. Legs are coloured calm,
  caution or alert.
- **Weather alerts.** Active NWS alerts for the states the route crosses,
  filtered to the ones that matter on the road, with each state's 511 site.
- **Forecasts.** Sixteen-day forecasts per stop, shown against its planned
  date.

### Fuel and charging

- **Fuel cost.** Per-leg and whole-trip gallons and cost, priced by the region
  each leg ends in.
- **Price sanity checks.** A live quote must carry a dollar sign and cents, the
  median of all matches is used, and anything more than 15% from the regional
  baseline is rejected.
- **Map layers.** Superchargers near the driving line and trailer-friendly
  truck stops.

### On the road

- **Live location.** A follow-me dot with an accuracy ring, the nearest stop,
  distance to the destination, and re-routing from the current position.
- **Next leg advisor.** Candidate towns within a maximum drive time, from a
  bundled GeoNames dataset, ranked on forecast, progress and drive-time fit.
- **Schedule.** A departure date gives every stop a planned date; extra nights
  cascade.
- **Hand-off.** Directions open in Apple or Google Maps; GPX export for offline
  navigation apps; JSON export and import.

The trip lives in the browser (`localStorage`). Export JSON as a backup.

## Architecture

Next.js (App Router), React, react-leaflet and Tailwind. Almost everything runs
in the browser; the server side is two route handlers.

- `app/api/fuel` — regional gasoline price. Source order: EIA, then Serper,
  then the bundled baseline. Always answers 200.
- `app/api/places` — nearby towns from the bundled dataset, and notable places
  from Wikipedia geosearch.
- `app/lib/routing.ts` — OSRM routing and Open-Meteo elevation.
- `app/lib/routeConditions.ts` — forecast sampling along the route.
- `app/lib/alerts.ts` — NWS alerts and 511 links.
- `app/lib/legPlanner.ts` — scoring for the next leg advisor.
- `app/data/` — the seed route, chargers, fuel stops, US towns and rest areas.
  User edits live in `localStorage` and survive deploys.
