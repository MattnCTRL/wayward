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
  heatAndSeasonAdvice: string;
  dogAdvice: string;
  overnightParkingLegalNote: string;
  longLegsToRework?: string[];
  opsChecklist: string[];
  generalCautions: string[];
};

export type TripSettings = {
  /** ISO date (yyyy-mm-dd) you depart Portland; drives the whole schedule */
  startDate?: string;
  /** van fuel economy, mpg (T1N 2.7L diesel ≈ 20–24) */
  mpg: number;
  /** $/gallon diesel estimate */
  dieselPrice: number;
  /** multiplier on OSRM car durations (a loaded T1N runs slower) */
  speedFactor: number;
  /** max daytime high (°F) you'll drive through — heat ceiling for the van + dog */
  maxComfortF?: number;
};

export const DEFAULT_SETTINGS: TripSettings = {
  mpg: 21,
  dieselPrice: 4.1,
  speedFactor: 1.15,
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
