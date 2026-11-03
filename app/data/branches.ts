import type { Branch } from "@/app/types";

// ---------------------------------------------------------------------------
// Route branches (milestone alternatives). None for the current trip: the
// Farr West → Franklin corridor is committed to I-80 through Laramie (next
// stop), and the weather-driven fallback (I-25 S → Denver → I-70 E if WYDOT
// closes I-80) is covered in the trip briefing rather than as a branch.
// The old Portland → Starbase branch set lives in git history.
// ---------------------------------------------------------------------------

export const branches: Branch[] = [];
