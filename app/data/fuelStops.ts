/**
 * Trailer-friendly fuel stops along the Farr West → Franklin corridor —
 * major truck stops (pull-through lanes, big aprons, easy in/out with a
 * 5x8 U-Haul behind the Tacoma). Verified against chain locators 2026-11-03.
 * Live $/gal comes from the regional EIA feed (see FuelContext); exact
 * station prices: tap through to GasBuddy from the popup.
 */

export type FuelStop = {
  name: string;
  brand: string;
  town: string;
  state: string;
  exit: string;
  lat: number;
  lon: number;
  note?: string;
};

export const fuelStops: FuelStop[] = [
  { name: "Flying J #744", brand: "Flying J", town: "Ogden", state: "UT", exit: "I-15 Exit 343", lat: 41.2307, lon: -112.0077, note: "Top off before Echo Canyon — Utah gas is cheaper than Evanston some weeks, check both." },
  { name: "Flying J #761", brand: "Flying J (Pilot)", town: "Evanston", state: "WY", exit: "I-80 Exit 3", lat: 41.2647, lon: -110.9783, note: "Backup: Pilot #141 at exit 6." },
  { name: "Flying J #764", brand: "Flying J (Pilot)", town: "Rock Springs", state: "WY", exit: "I-80 Exit 104", lat: 41.6095, lon: -109.2312 },
  { name: "TA Rawlins", brand: "TA", town: "Rawlins", state: "WY", exit: "I-80 Exit 214", lat: 41.7762, lon: -107.2243, note: "Last easy fuel before the Elk Mountain wind alley. Higley Blvd overpass at this exit is closed — mainline unaffected." },
  { name: "Petro Laramie #303", brand: "Petro (TA)", town: "Laramie", state: "WY", exit: "I-80 Exit 310", lat: 41.3287, lon: -105.6194, note: "Pilot #308 across the interchange. Fuel here before Sherman Summit (8,640 ft)." },
  { name: "Sapp Bros Cheyenne", brand: "Sapp Bros", town: "Cheyenne", state: "WY", exit: "I-80 Exit 370", lat: 41.1571, lon: -104.6621, note: "TA Cheyenne at exit 377 if full." },
  { name: "Love's Sidney", brand: "Love's", town: "Sidney", state: "NE", exit: "I-80 Exit 59", lat: 41.1065, lon: -102.9931 },
  { name: "Flying J #904", brand: "Flying J (Pilot)", town: "Big Springs", state: "NE", exit: "I-80 Exit 107", lat: 41.0522, lon: -102.0705 },
  { name: "Flying J #687", brand: "Flying J (Pilot)", town: "North Platte", state: "NE", exit: "I-80 Exit 179", lat: 41.1011, lon: -100.7272, note: "Love's at exit 177 across the interchange." },
  { name: "Sapp Bros Odessa", brand: "Sapp Bros", town: "Elm Creek (9 mi W of Kearney)", state: "NE", exit: "I-80 Exit 263", lat: 40.6786, lon: -99.2568, note: "Nearest chain truck stop to Kearney — exit 272 itself has none." },
  { name: "Flying J #686", brand: "Flying J (Pilot)", town: "Gretna", state: "NE", exit: "I-80 Exit 432", lat: 41.0917, lon: -96.2547, note: "Longest gap on the route: ~169 mi from Odessa to here." },
  { name: "Love's #235", brand: "Love's", town: "St. Joseph", state: "MO", exit: "I-29 Exit 44", lat: 39.7224, lon: -94.7869, note: "Missouri gas runs ~50¢ cheaper than Nebraska — fill South of the border." },
  { name: "Petro Kingdom City #318", brand: "Petro (TA)", town: "Kingdom City", state: "MO", exit: "I-70 Exit 148", lat: 38.9405, lon: -91.9399, note: "Love's across the interchange." },
  { name: "TA Foristell #175", brand: "TA", town: "Foristell", state: "MO", exit: "I-70 Exit 203", lat: 38.8171, lon: -90.9495, note: "LAST cheap fill before Illinois (+$0.86/gal state jump). Fill to the brim here." },
  { name: "TA Mt. Vernon #43", brand: "TA", town: "Mt. Vernon", state: "IL", exit: "I-57/I-64 Exit 95", lat: 38.3134, lon: -88.9594, note: "Illinois is the priciest state on the route — splash only what you need; Kentucky is ~80¢ cheaper." },
  { name: "Pilot #425", brand: "Pilot", town: "Paducah", state: "KY", exit: "I-24 Exit 3", lat: 37.0975, lon: -88.6912, note: "Cheap-fuel zone begins: KY/TN ~$3.6–3.9." },
  { name: "TA Antioch #117", brand: "TA", town: "Antioch (Nashville)", state: "TN", exit: "I-24 Exit 62", lat: 36.015, lon: -86.6184, note: "Last big-apron stop before the I-440/I-65 cut to Franklin." },
];

/** GasBuddy station-level prices near a fuel stop (no public API — link out). */
export function gasBuddyUrl(stop: FuelStop): string {
  return `https://www.gasbuddy.com/home?search=${encodeURIComponent(`${stop.town}, ${stop.state}`)}&fuel=1`;
}
