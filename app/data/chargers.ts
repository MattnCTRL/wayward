/**
 * Tesla Superchargers along the Farr West, UT → Franklin, TN corridor, for
 * the Model Y running convoy with the truck. Pulled from the live
 * supercharge.info dataset 2026-11-03 (open sites only, ≤15 mi off the
 * driving line). Key facts baked into notes: every Wyoming site is V2
 * 150 kW (Cheyenne just 4 stalls at 120), the longest gap is Rock Springs →
 * Rawlins (~110 mi), and Franklin's own site is still at permit stage —
 * Brentwood Moores Ln is the nearest open charger to the destination.
 */

export type ChargerSite = {
  name: string;
  address: string;
  lat: number;
  lon: number;
  stalls: number;
  maxKw: number;
  /** hardware generation, e.g. "V2", "V3", "V4", "Urban 72kW" */
  gen: string;
  note?: string;
};

export const superchargers: ChargerSite[] = [
  { name: "Farr West, UT", address: "1750 W 2700 N, Farr West, UT", lat: 41.3075, lon: -112.0217, stalls: 14, maxKw: 325, gen: "V4", note: "Start the trip at 100% here." },
  { name: "Evanston, WY", address: "101 Wasatch Rd, Evanston, WY", lat: 41.263, lon: -110.9855, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Rock Springs, WY", address: "2441 Foothill Blvd, Rock Springs, WY", lat: 41.5808, lon: -109.2621, stalls: 8, maxKw: 150, gen: "V2", note: "Leave ≥80% — longest gap on the route starts here (110 mi to Rawlins)." },
  { name: "Rawlins, WY", address: "2370 E Cedar St, Rawlins, WY", lat: 41.7908, lon: -107.2103, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Laramie, WY", address: "1673 Centennial Dr, Laramie, WY", lat: 41.3251, lon: -105.6181, stalls: 8, maxKw: 150, gen: "V2", note: "The open Laramie site (the S Adams St V4 is not open yet)." },
  { name: "Cheyenne, WY", address: "1400 Dell Range Blvd, Cheyenne, WY", lat: 41.1611, lon: -104.8049, stalls: 4, maxKw: 120, gen: "V2", note: "Oldest, slowest site on the route — 4 stalls at 120 kW. Skip for Sidney if you can." },
  { name: "Sidney, NE", address: "645 Cabela Dr (Cabela's), Sidney, NE", lat: 41.1154, lon: -102.9497, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Ogallala, NE", address: "501 Stagecoach Trail, Ogallala, NE", lat: 41.1165, lon: -101.7094, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "North Platte, NE", address: "202 E Leota St, North Platte, NE", lat: 41.1206, lon: -100.7626, stalls: 8, maxKw: 250, gen: "V3" },
  { name: "Gothenburg, NE", address: "318 Platte River Rd, Gothenburg, NE", lat: 40.9173, lon: -100.1699, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Lexington, NE", address: "1001 Plum Creek Pkwy, Lexington, NE", lat: 40.7683, lon: -99.7404, stalls: 8, maxKw: 250, gen: "V3" },
  { name: "Kearney, NE", address: "815 2nd Ave E, Kearney, NE", lat: 40.6822, lon: -99.0834, stalls: 8, maxKw: 250, gen: "V3", note: "Night-2 charger — on the 2nd Ave hotel strip." },
  { name: "Grand Island, NE", address: "3335 W Wood River Rd (Bosselman Travel Center, I-80 exit 312)", lat: 40.83, lon: -98.3798, stalls: 8, maxKw: 150, gen: "V2", note: "Nothing at York — next charger Lincoln (~88 mi)." },
  { name: "Lincoln, NE — SW 48th St", address: "151 SW 48th St, Lincoln, NE", lat: 40.8127, lon: -96.7879, stalls: 8, maxKw: 500, gen: "V4" },
  { name: "Lincoln, NE — West O St", address: "610 W O St, Lincoln, NE", lat: 40.8142, lon: -96.7278, stalls: 8, maxKw: 250, gen: "V3" },
  { name: "Lincoln, NE — N 27th St", address: "5020 N 27th St, Lincoln, NE", lat: 40.8608, lon: -96.6797, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Percival, IA", address: "2496 210th Ave, Percival, IA (I-29 × NE-2 junction)", lat: 40.6902, lon: -95.7907, stalls: 8, maxKw: 325, gen: "V4", note: "THE charge stop where NE-2 meets I-29." },
  { name: "St. Joseph, MO", address: "201 N Belt Hwy, St. Joseph, MO", lat: 39.7686, lon: -94.802, stalls: 16, maxKw: 250, gen: "V2+V4", note: "Big site — charge here, not at KC's slow urban charger." },
  { name: "Kansas City, MO — Tiffany Springs", address: "8301 N St Clair Ave, Kansas City, MO (I-29 exit 12)", lat: 39.2463, lon: -94.6449, stalls: 8, maxKw: 72, gen: "Urban 72kW", note: "SLOW 72 kW — overnight top-up only." },
  { name: "Independence, MO", address: "18001 Bass Pro Dr (Bass Pro Shops), Independence, MO", lat: 39.0408, lon: -94.3693, stalls: 14, maxKw: 250, gen: "V2+V3" },
  { name: "Oak Grove, MO", address: "807 S Broadway, Oak Grove, MO (I-70 exit 28)", lat: 39.0078, lon: -94.1288, stalls: 8, maxKw: 325, gen: "V4" },
  { name: "Concordia, MO", address: "101 N Main St, Concordia, MO (I-70 exit 58)", lat: 38.9898, lon: -93.567, stalls: 8, maxKw: 250, gen: "V3" },
  { name: "Columbia, MO — W Broadway", address: "3100 W Broadway, Columbia, MO", lat: 38.9544, lon: -92.3831, stalls: 12, maxKw: 250, gen: "V3" },
  { name: "Columbia, MO — Clark Ln", address: "3405 Clark Ln, Columbia, MO", lat: 38.9647, lon: -92.2863, stalls: 8, maxKw: 250, gen: "V3" },
  { name: "Columbia, MO — Port Way", address: "915 Port Way, Columbia, MO", lat: 38.9578, lon: -92.2528, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Columbia, MO — I-70 Dr SE", address: "8631 I-70 Dr SE, Columbia, MO (Little General)", lat: 38.9572, lon: -92.2016, stalls: 4, maxKw: 325, gen: "V4 (3rd-party)" },
  { name: "Lake St Louis, MO", address: "6450 Ronald Reagan Dr, Lake St Louis, MO", lat: 38.7648, lon: -90.7859, stalls: 8, maxKw: 325, gen: "V4" },
  { name: "St. Charles, MO — Zumbehl Rd", address: "2021 Zumbehl Rd, St. Charles, MO", lat: 38.7821, lon: -90.5329, stalls: 5, maxKw: 150, gen: "V2" },
  { name: "St. Charles, MO — Beale St", address: "1650 Beale St, St. Charles, MO", lat: 38.7648, lon: -90.4938, stalls: 12, maxKw: 72, gen: "Urban 72kW" },
  { name: "Bridgeton, MO", address: "12275 St Charles Rock Rd, Bridgeton, MO (I-70)", lat: 38.7542, lon: -90.4272, stalls: 16, maxKw: 325, gen: "V4" },
  { name: "Chesterfield, MO", address: "17057 N Outer 40 Rd, Chesterfield, MO (I-64)", lat: 38.6706, lon: -90.5898, stalls: 12, maxKw: 250, gen: "V3" },
  { name: "Brentwood, MO", address: "1 Brentwood Promenade Ct, Brentwood, MO (I-64)", lat: 38.6267, lon: -90.3441, stalls: 12, maxKw: 250, gen: "V3" },
  { name: "St. Louis, MO — McRee Ave", address: "4565 McRee Ave, St. Louis, MO (I-64 Kingshighway)", lat: 38.6202, lon: -90.2605, stalls: 12, maxKw: 250, gen: "V3" },
  { name: "Collinsville, IL", address: "217 N Bluff Rd, Collinsville, IL", lat: 38.6734, lon: -90.0135, stalls: 8, maxKw: 250, gen: "V3" },
  { name: "Shiloh, IL", address: "4000 Green Mount Crossing Dr, Shiloh/O'Fallon, IL (I-64 exit 12)", lat: 38.5725, lon: -89.9278, stalls: 12, maxKw: 325, gen: "V4" },
  { name: "Mt. Vernon, IL — Potomac Blvd", address: "222 Potomac Blvd, Mt. Vernon, IL", lat: 38.3163, lon: -88.9559, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Mt. Vernon, IL — S 42nd St", address: "1409 S 42nd St, Mt. Vernon, IL", lat: 38.3004, lon: -88.9425, stalls: 8, maxKw: 250, gen: "V3", note: "Night-4 charger — the faster of Mt. Vernon's two." },
  { name: "Marion, IL", address: "2603 The Hill Ave, Marion, IL (I-57 exit 54)", lat: 37.7444, lon: -88.9623, stalls: 8, maxKw: 250, gen: "V3" },
  { name: "Paducah, KY", address: "5131 Hinkleville Rd, Paducah, KY (I-24 exit 4)", lat: 37.0767, lon: -88.6877, stalls: 8, maxKw: 500, gen: "V4", note: "Brand new (opened Oct 2026)." },
  { name: "Kuttawa, KY — US-62", address: "2299 US-62, Kuttawa, KY (I-24 exit 40)", lat: 37.0719, lon: -88.1242, stalls: 8, maxKw: 325, gen: "V4" },
  { name: "Kuttawa, KY — Days Inn", address: "62 Days Inn Dr, Kuttawa, KY (I-24 exit 40)", lat: 37.0734, lon: -88.1248, stalls: 8, maxKw: 150, gen: "V2" },
  { name: "Clarksville, TN", address: "2819 Wilma Rudolph Blvd, Clarksville, TN (I-24 exit 4)", lat: 36.5898, lon: -87.2909, stalls: 8, maxKw: 325, gen: "V4", note: "Nothing on I-24 between Kuttawa and here." },
  { name: "Clarksville, TN — International Blvd", address: "1655 International Blvd, Clarksville, TN (HiON EV)", lat: 36.5583, lon: -87.2395, stalls: 4, maxKw: 250, gen: "V3 (3rd-party)" },
  { name: "Nashville, TN — 11th Ave N", address: "500 11th Ave N, Nashville, TN (downtown)", lat: 36.1646, lon: -86.7911, stalls: 12, maxKw: 250, gen: "V3" },
  { name: "Nashville, TN — Thompson Lane", address: "719 Thompson Lane, Nashville, TN", lat: 36.1058, lon: -86.7632, stalls: 24, maxKw: 325, gen: "V4" },
  { name: "Nashville, TN — E Thompson Ln", address: "61 E Thompson Ln, Nashville, TN", lat: 36.1104, lon: -86.7239, stalls: 24, maxKw: 250, gen: "V3" },
  { name: "Brentwood, TN — Old Hickory Blvd", address: "780 Old Hickory Blvd, Brentwood, TN (I-65 exit 74)", lat: 36.0424, lon: -86.7778, stalls: 24, maxKw: 325, gen: "V3+V4" },
  { name: "Brentwood, TN — Moores Ln", address: "7116 Moores Ln, Brentwood, TN (I-65 exit 69, EV Auto)", lat: 35.9674, lon: -86.8114, stalls: 8, maxKw: 325, gen: "V4 (3rd-party)", note: "Nearest OPEN charger to Franklin — the Franklin Murfreesboro Rd site is still at permit stage." },
];
