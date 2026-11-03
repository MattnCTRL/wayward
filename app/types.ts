export type OvernightAllowed = "yes" | "likely" | "verify" | "no";

export type Overnight = {
  type: string; // rest area | welcome center | Walmart | Cracker Barrel | Cabelas/Bass Pro | truck stop | casino | BLM/public land | city/other
  name: string;
  location: string; // address, highway + mile marker, or description
  lat?: number;
  lon?: number;
  restroom: boolean;
  allowsOvernight: OvernightAllowed;
  notes: string;
};

export type PlanetFitness = {
  available: boolean;
  name?: string;
  address?: string;
  lat?: number;
  lon?: number;
  open24h?: "yes" | "no" | "unknown";
  milesFromStop?: number;
  note: string;
};

export type StopKind = "overnight" | "via";

export type Stop = {
  id: string;
  /** "overnight" (a night's stop, default) or "via" (route-shaping waypoint, no night spent) */
  kind?: StopKind;
  name: string;
  state: string;
  lat: number;
  lon: number;
  driveFromPrevHours: number;
  driveFromPrevMiles: number;
  planetFitness: PlanetFitness;
  overnight: Overnight[];
  dogPotty: string;
  cautions: string;
  sources?: string[];
  /** user-owned fields */
  userNotes?: string;
  done?: boolean;
  /** additional nights spent at this stop beyond the first (rest/flex days) */
  extraNights?: number;
};

export type TripOverview = {
  totalDrivingMiles?: number;
  estimatedDrivingDays?: number;
  /** season/climate briefing for the whole route (wind, snow, cold) */
  weatherAdvice: string;
  /** towing-specific guidance (trailer + wind + grades + speed) */
  towingAdvice: string;
  /** Model Y / Supercharger convoy strategy */
  chargingAdvice: string;
  longLegsToRework?: string[];
  opsChecklist: string[];
  generalCautions: string[];
};

export type TripSettings = {
  /** ISO date (yyyy-mm-dd) you depart; drives the whole schedule */
  startDate?: string;
  /** tow-vehicle fuel economy, mpg (Tacoma pulling a 5x8 U-Haul ≈ 12–15) */
  mpg: number;
  /** $/gallon regular gasoline fallback estimate */
  fuelPrice: number;
  /** multiplier on OSRM car durations (towing runs slower; U-Haul says ≤55 mph) */
  speedFactor: number;
  /** max daytime high (°F) ceiling — used by the next-leg advisor */
  maxComfortF?: number;
};

export const DEFAULT_SETTINGS: TripSettings = {
  mpg: 13,
  fuelPrice: 4.15, // AAA national regular avg, 2026-11-03
  speedFactor: 1.2,
  maxComfortF: 90,
};

export type Trip = {
  title: string;
  stops: Stop[];
  overview: TripOverview | null;
  settings?: TripSettings;
  /** branchId -> optionId currently applied */
  branchChoices?: Record<string, string>;
};

/* ---------- derived / fetched data (not persisted inside Trip) ---------- */

/** One point of an elevation profile: distance along leg (mi), elevation (ft) */
export type ProfilePoint = { mi: number; ft: number };

export type LegData = {
  /** road-following geometry, [lat, lon] pairs */
  geometry: [number, number][];
  distanceMi: number;
  /** raw OSRM car-speed hours (apply settings.speedFactor for van time) */
  durationH: number;
  /** elevation stats; null until the elevation fetch completes */
  ascentFt: number | null;
  descentFt: number | null;
  maxGradePct: number | null;
  profile: ProfilePoint[] | null;
};

/* ---------- route branches (milestone alternatives) ---------- */

export type BranchStats = {
  miles: number;
  drivingDays: number;
  pfDays: number;
  noPfDays: number;
  typicalJulyHighF: string;
  terrain: string;
  overnightEase: "easy" | "moderate" | "hard";
};

export type BranchOption = {
  id: string;
  label: string;
  summary: string;
  stats: BranchStats;
  pros: string[];
  cons: string[];
  /** stops that replace the span between the anchors (exclusive) */
  stops: Omit<Stop, "id">[];
  /** drive into the rejoin stop (updates its driveFromPrev*) */
  rejoinDrive: { hours: number; miles: number; note?: string };
};

export type Branch = {
  id: string;
  title: string;
  question: string;
  /** stop-name prefixes anchoring the replaceable span */
  fromPrefix: string;
  toPrefix: string;
  options: BranchOption[]; // options[0] is the original/current path
  recommendation: string;
};
