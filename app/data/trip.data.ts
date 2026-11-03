import type { Stop, TripOverview } from "@/app/types";

// ---------------------------------------------------------------------------
// SEED ROUTE DATA — Farr West, UT → Franklin, TN (November 2026).
// Tacoma towing a 5x8 U-Haul, with a Model Y convoying supercharger-to-
// supercharger. Corridor: I-84/I-80 (WY, NE) → Lincoln → NE-2 → I-29 S →
// Kansas City → I-70 E → St. Louis → I-64/I-57 → I-24 → Nashville → I-65 S.
// Weather/road facts dated 2026-11-03 (WYDOT, NWS, AAA, supercharge.info).
// Ids are assigned in seed.ts. User edits live in localStorage; this seed is
// only restored fresh (storage key v4) or via Reset/Import.
// ---------------------------------------------------------------------------

export type RawStop = Omit<Stop, "id">;

const NO_PF = { available: false, note: "" };

/** States the drive crosses (for the NWS advisory feed) — includes pass-through
 *  states with no overnight stop (IA corner at Percival, KY on I-24). */
export const CORRIDOR_STATES = ["UT", "WY", "NE", "IA", "MO", "IL", "KY", "TN"];

export const rawStops: RawStop[] = [
  {
    name: "Farr West, UT",
    state: "UT",
    lat: 41.3029,
    lon: -112.028,
    driveFromPrevHours: 0,
    driveFromPrevMiles: 0,
    planetFitness: NO_PF,
    overnight: [
      {
        type: "city/other",
        name: "Departure point (Farr West)",
        location: "Farr West, UT",
        restroom: false,
        allowsOvernight: "yes",
        notes: "Trip origin — current location.",
      },
    ],
    dogPotty: "",
    cautions:
      "Trip start. Model Y: charge to 100% at the Farr West Supercharger (1750 W 2700 N — 14 stalls, V4 325 kW, best charger until Nebraska). Truck: fill at Flying J Ogden (I-15 exit 343) — UT regular ≈ $4.46–4.54. Then I-84 E up Weber Canyon to Echo Jct, I-80 E. First climb is Echo Canyon → the Three Sisters into Evanston (grades + 7,000 ft summits); light snow possible near Evanston Wed morning (≲0.5\") — watch bridge decks before 9am.",
    sources: ["https://www.udottraffic.utah.gov/", "https://supercharge.info"],
  },
  {
    name: "Laramie, WY",
    state: "WY",
    lat: 41.3094,
    lon: -105.562,
    driveFromPrevHours: 6.4,
    driveFromPrevMiles: 385,
    planetFitness: NO_PF,
    overnight: [
      {
        type: "hotel",
        name: "Grand Ave / I-80 exit 313 hotel row",
        location: "Grand Ave at I-80 exit 313, Laramie, WY (Hampton Inn, Fairfield Inn, Holiday Inn Express cluster)",
        lat: 41.3094,
        lon: -105.562,
        restroom: true,
        allowsOvernight: "yes",
        notes:
          "Big commercial lots — ask the desk for a pull-through or end-row spot so the trailer never needs backing. Supercharger is 2 mi west at 1673 Centennial Dr (8 stalls, 150 kW) — top the Y to 90%+ tonight; tomorrow starts with Sherman Summit.",
      },
      {
        type: "truck stop",
        name: "Petro Laramie #303 (overflow)",
        location: "I-80 exit 310, 1855 Curtis St, Laramie, WY",
        lat: 41.3287,
        lon: -105.6194,
        restroom: true,
        allowsOvernight: "likely",
        notes: "24h truck stop with a big apron if you just need fuel + food late. Pilot #308 across the interchange.",
      },
    ],
    dogPotty: "",
    cautions:
      "THE WIND LEG. Rawlins → Laramie (mm ~235–290, Elk Mountain/Arlington) is I-80's worst wind alley — check wyoroad.info before Rawlins; WYDOT bans light trailers when gusts hit ~45–55. This week is the calm window (forecast 5–15 mph Wed–Thu). Work zone eastbound mm 240–248, right lane closed. Fuel at TA Rawlins (exit 214) before the alley. Model Y hops: Evanston → Rock Springs → Rawlins → Laramie, all V2 150 kW; the Rock Springs → Rawlins gap is the route's longest (~110 mi) — leave Rock Springs ≥80%, more in a headwind. U-Haul max 55 mph, always.",
    sources: [
      "https://www.wyoroad.info/",
      "https://www.wyoroad.info/pls/Browse/WRR.RoutesResults?SelectedRoute=I80",
      "https://supercharge.info",
    ],
  },
  {
    name: "Kearney, NE",
    state: "NE",
    lat: 40.685,
    lon: -99.085,
    driveFromPrevHours: 6.0,
    driveFromPrevMiles: 370,
    planetFitness: NO_PF,
    overnight: [
      {
        type: "hotel",
        name: "2nd Ave / I-80 exit 272 hotel row",
        location: "2nd Ave at I-80 exit 272, Kearney, NE (Holiday Inn, Fairfield, Hampton cluster)",
        lat: 40.685,
        lon: -99.085,
        restroom: true,
        allowsOvernight: "yes",
        notes:
          "Kearney's hotel strip sits on the same avenue as the Supercharger (815 2nd Ave E — 8 stalls, V3 250 kW). Ask for trailer parking at check-in; lots here see RV traffic constantly.",
      },
      {
        type: "truck stop",
        name: "Sapp Bros Odessa (fuel before town)",
        location: "I-80 exit 263, Elm Creek, NE — 9 mi west of Kearney",
        lat: 40.6786,
        lon: -99.2568,
        restroom: true,
        allowsOvernight: "likely",
        notes: "Nearest chain truck stop to Kearney (exit 272 itself has none). NE regular ≈ $4.15–4.34.",
      },
    ],
    dogPotty: "",
    cautions:
      "Morning starts with Sherman Summit (8,640 ft — highest point on all of I-80) between Laramie and Cheyenne: long 5–6% descent into Cheyenne, use engine braking, don't ride the brakes with the trailer. Cheyenne's Supercharger is the route's worst (4 stalls, 120 kW) — the Y should skip to Sidney (Cabela's) or Ogallala instead. Plains crosswinds build on any front: today (Nov 3) gusts hit 43–49 mph out here but die overnight — recheck each morning. After Cheyenne it's flat and fast: Sidney → Ogallala → North Platte (V3) → Lexington (V3) → Kearney.",
    sources: ["https://new.511.nebraska.gov/", "https://supercharge.info"],
  },
  {
    name: "Kansas City (North), MO",
    state: "MO",
    lat: 39.246,
    lon: -94.66,
    driveFromPrevHours: 5.0,
    driveFromPrevMiles: 295,
    planetFitness: NO_PF,
    overnight: [
      {
        type: "hotel",
        name: "KCI / Tiffany Springs hotel cluster",
        location: "I-29 exit 12 (NW Prairie View Rd / Tiffany Springs Pkwy), Kansas City, MO",
        lat: 39.2463,
        lon: -94.6449,
        restroom: true,
        allowsOvernight: "yes",
        notes:
          "Airport-row hotels with huge lots, right off I-29 before the downtown tangle. The on-site Supercharger (8301 N St Clair Ave) is a SLOW urban 72 kW — fine overnight, useless midday. The real charge stop is St. Joseph (201 N Belt Hwy — 16 stalls) an hour before, or Independence/Oak Grove tomorrow on I-70.",
      },
      {
        type: "truck stop",
        name: "Love's #235 St. Joseph (fuel before town)",
        location: "I-29 exit 44, St. Joseph, MO",
        lat: 39.7224,
        lon: -94.7869,
        restroom: true,
        allowsOvernight: "likely",
        notes: "Missouri gas (~$3.82–3.85) runs ~50¢ under Nebraska — wait and fill here.",
      },
    ],
    dogPotty: "",
    cautions:
      "Route: I-80 E to Lincoln, NE-2 E to Nebraska City, I-29 S. The Model Y's charge at the junction is Percival, IA (I-29 × NE-2 — V4 325 kW). River Flood Warnings are posted along I-29 near St. Joseph through Saturday (river gauges, roadway impact unlikely) — glance at MoDOT's map if it's been raining. KC rush: time the I-29 arrival off-peak; you're staying north of the loop so tomorrow's I-435 E → I-70 E escape is clean.",
    sources: ["https://traveler.modot.org/map/", "https://supercharge.info"],
  },
  {
    name: "Mt. Vernon, IL",
    state: "IL",
    lat: 38.314,
    lon: -88.943,
    driveFromPrevHours: 5.4,
    driveFromPrevMiles: 330,
    planetFitness: NO_PF,
    overnight: [
      {
        type: "hotel",
        name: "I-57/I-64 exit 95 hotel cluster",
        location: "IL-15 at I-57/I-64 exit 95, Mt. Vernon, IL (Drury, Hampton, Holiday Inn cluster)",
        lat: 38.314,
        lon: -88.943,
        restroom: true,
        allowsOvernight: "yes",
        notes:
          "Classic cross-country overnight town — every lot here is sized for trucks. Two Superchargers in town; use the V3 at 1409 S 42nd St (250 kW) over the older Potomac Blvd V2.",
      },
      {
        type: "truck stop",
        name: "TA Mt. Vernon #43",
        location: "I-57/I-64 exit 95, Mt. Vernon, IL",
        lat: 38.3134,
        lon: -88.9594,
        restroom: true,
        allowsOvernight: "likely",
        notes: "Pilot/Flying J across the road. Splash minimum fuel in Illinois (≈$4.54–4.68!) — Kentucky is ~80¢ cheaper tomorrow.",
      },
    ],
    dogPotty: "",
    cautions:
      "FUEL ARBITRAGE DAY: Illinois regular (~$4.68 state avg) is the most expensive on the whole route; Missouri (~$3.82) the second cheapest. Fill the truck to the brim at TA Foristell (I-70 exit 203) BEFORE crossing into Illinois, then buy only what's needed until Paducah. St. Louis: take I-70 → I-64 E straight through downtown off-peak, or I-270 S around the top if it's rush hour. The Y charges fine through here — Lake St Louis/Bridgeton V4s westside, Shiloh V4 eastside, Mt. Vernon V3 at night.",
    sources: ["https://www.gettingaroundillinois.com/", "https://supercharge.info"],
  },
  {
    name: "Franklin, TN",
    state: "TN",
    lat: 35.9251,
    lon: -86.8689,
    driveFromPrevHours: 4.2,
    driveFromPrevMiles: 250,
    planetFitness: NO_PF,
    overnight: [
      {
        type: "city/other",
        name: "Destination — Franklin",
        location: "Franklin, TN",
        restroom: true,
        allowsOvernight: "yes",
        notes:
          "Home stretch: I-57 S → I-24 E through Paducah (new V4 Supercharger, I-24 exit 4) and Clarksville (V4, exit 4) → Nashville → I-65 S. Franklin's own Supercharger (Murfreesboro Rd) is NOT open yet — the nearest open charger is Brentwood Moores Ln (7116 Moores Ln, I-65 exit 69, V4 325 kW), 10 min from downtown Franklin.",
      },
    ],
    dogPotty: "",
    cautions:
      "Easy terrain day — rolling I-24, no passes. Nashville rush hour is real: if arriving 3:30–6:30pm, take I-840 W around the southwest side to I-65 S instead of through downtown (adds ~15 min, saves 45 on a bad day). Kentucky/Tennessee gas is the cheapest of the trip (~$3.53–3.88) — fuel in Paducah or Clarksville, arrive empty-ish. U-Haul drop-off: keep the 55 mph discipline to the last mile; most trailer claims happen on the final day.",
    sources: ["https://smartway.tn.gov/traffic", "https://supercharge.info"],
  },
];

export const rawOverview: TripOverview = {
  totalDrivingMiles: 1630,
  estimatedDrivingDays: 5,
  weatherAdvice:
    "November on this corridor means WIND first, snow second, heat never. As of Nov 3: WYDOT reports all of I-80 dry, no restrictions, no chain law, zero NWS alerts in Wyoming — and the Elk Mountain/Sherman Summit forecast is a freakishly calm 5–15 mph Wednesday–Friday. That is the window; Wyoming winds rebuild toward ~40 mph gusts by Sunday. Residual watch items this week: 40–49 mph gusts on the high plains Tuesday afternoon (dying overnight), possible light snow near Evanston Wednesday morning, river Flood Warnings beside I-29 at St. Joseph through Saturday, and Nashville rain/40 mph gusts Wednesday. Re-check the Conditions panel and Advisories every morning — the 5-day picture on the map recolors itself.",
  towingAdvice:
    "The 5x8 U-Haul is light (~900 lb empty) and tall — it's a sail. Rules: 55 mph max (U-Haul's own line, and it matters in wind), gusts ≥35 mph = both hands and drop to 45–50, gusts ≥45 = get off the road; WYDOT bans light trailers around that threshold anyway. Load the trailer 60/40 front-heavy, cross the safety chains, check coupler + tire pressure (max sidewall) every cold morning. Grades: Echo Canyon/Three Sisters (day 1), Sherman Summit 8,640 ft with a long descent into Cheyenne (day 2 — engine braking, don't ride the brakes). If WYDOT closes I-80, wait it out in town: closures usually lift within hours, and the US-287 'shortcut' closes in the same weather.",
  chargingAdvice:
    "Model Y convoy strategy: Wyoming is ALL old 150 kW V2 hardware (Cheyenne: 4 stalls at 120 kW — skip it for Sidney). Longest gap: Rock Springs → Rawlins ~110 mi; leave every Wyoming charger at ≥80%, more into a headwind — November cold + 55 mph convoy speed actually helps range, but wind can cut it 30%+. Precondition (navigate to the charger in the car) before every stop. Key sites: Farr West V4 (start at 100%), North Platte/Lexington/Kearney V3s, Lincoln SW 48th V4 (500 kW), Percival IA V4 at the NE-2 × I-29 junction, St. Joseph 16-staller (charge there, NOT KC's 72 kW urban site), Paducah's new V4, and Brentwood Moores Ln for Franklin — Franklin's own site isn't open yet. Pair stops: truck fills while the Y charges; the planner's ⚡ and ⛽ map pins mark where both line up.",
  opsChecklist: [
    "Every morning: WYDOT/511 for the day's states + the app's Conditions & Advisories panels",
    "Hitch walk-around: coupler latched + pinned, chains crossed, lights/brakes checked",
    "Trailer tires to max-sidewall pressure, cold; lug nuts day 1 and day 3",
    "Load still 60/40 front-heavy after each repack; nothing loose on top",
    "Truck ≥ half tank through WY/NE gaps; fill MO before IL (save ~$0.86/gal)",
    "Model Y to 90–100% every night (Laramie, Kearney, KC overnight 72kW, Mt. Vernon)",
    "Book the night's hotel by 3pm — ask for pull-through / end-row trailer parking",
    "55 mph towing discipline — set cruise and let the Y lead",
  ],
  generalCautions: [
    "I-80 Wyoming closes fast and fully in wind/snow — wyoroad.info before every WY leg; closures usually lift within hours, wait rather than detour",
    "Elk Mountain work zone (eastbound mm 240–248) — right lane closed",
    "Deer at dawn/dusk across WY and NE; black-ice window on NE I-80 bridges after clear cold nights",
    "I-29 river Flood Warnings near St. Joseph through Sat Nov 7 — roadway impact unlikely, check MoDOT",
    "Nashville 3:30–6:30pm: use I-840 W → I-65 S around downtown",
    "Prices/advisories in this seed dated 2026-11-03 — the live panels override the text",
  ],
};
