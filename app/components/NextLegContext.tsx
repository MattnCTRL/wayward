"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { LegOption } from "@/app/lib/legPlanner";

type NextLegValue = {
  options: LegOption[];
  setOptions: (o: LegOption[]) => void;
  /** town name of the option the user is hovering/focusing, for map emphasis */
  focus: string | null;
  setFocus: (name: string | null) => void;
};

const Ctx = createContext<NextLegValue | null>(null);

export function NextLegProvider({ children }: { children: React.ReactNode }) {
  const [options, setOptions] = useState<LegOption[]>([]);
  const [focus, setFocus] = useState<string | null>(null);
  const value = useMemo(
    () => ({ options, setOptions, focus, setFocus }),
    [options, focus],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNextLeg() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useNextLeg must be used within NextLegProvider");
  return v;
}
