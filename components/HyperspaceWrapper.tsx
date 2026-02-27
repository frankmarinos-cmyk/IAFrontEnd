"use client";

import { HyperspaceOverlay } from "./HyperspaceOverlay";
import { HyperspaceProvider } from "./HyperspaceContext";

export function HyperspaceWrapper({ children }: { children: React.ReactNode }) {
  return (
    <HyperspaceProvider>
      {children}
      <HyperspaceOverlay />
    </HyperspaceProvider>
  );
}
