import type { Trip } from "@/app/types";
import { rawStops, rawOverview } from "@/app/data/trip.data";

export function seedTrip(): Trip {
  return {
    title: "Wayward — Portland → Starbase → Franklin",
    stops: rawStops.map((s, i) => ({ ...s, id: `seed-${i}` })),
    overview: rawOverview,
  };
}
