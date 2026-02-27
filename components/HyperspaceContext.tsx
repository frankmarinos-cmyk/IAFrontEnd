"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

export type HyperspacePhase = "idle" | "jump" | "exit";

type ContextValue = {
  phase: HyperspacePhase;
  setPhase: (p: HyperspacePhase) => void;
  jumpFromPath: string | null;
  setJumpFromPath: (p: string | null) => void;
};

const HyperspaceContext = createContext<ContextValue | null>(null);

export function HyperspaceProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<HyperspacePhase>("idle");
  const [jumpFromPath, setJumpFromPath] = useState<string | null>(null);
  const value: ContextValue = {
    phase,
    setPhase,
    jumpFromPath,
    setJumpFromPath,
  };
  return (
    <HyperspaceContext.Provider value={value}>
      {children}
    </HyperspaceContext.Provider>
  );
}

export function useHyperspace() {
  const ctx = useContext(HyperspaceContext);
  if (!ctx) throw new Error("useHyperspace must be used within HyperspaceProvider");
  return ctx;
}
