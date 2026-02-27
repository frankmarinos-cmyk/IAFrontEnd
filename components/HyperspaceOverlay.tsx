"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useHyperspace } from "./HyperspaceContext";

/* Franjas radiales desde el centro (referencia: salto al hiperespacio.gif) */
const STREAK_COUNT = 96;
const EXIT_DURATION_MS = 800;

export function HyperspaceOverlay() {
  const pathname = usePathname();
  const { phase, setPhase, jumpFromPath, setJumpFromPath } = useHyperspace();
  const exitTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (phase !== "jump" || !jumpFromPath) return;
    if (pathname !== jumpFromPath) {
      setJumpFromPath(null);
      setPhase("exit");
    }
  }, [phase, pathname, jumpFromPath, setPhase, setJumpFromPath]);

  useEffect(() => {
    if (phase !== "exit") return;
    exitTimeoutRef.current = setTimeout(() => {
      setPhase("idle");
    }, EXIT_DURATION_MS);
    return () => {
      if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
    };
  }, [phase, setPhase]);

  if (phase === "idle") return null;

  return (
    <div
      className="hyperspace-overlay"
      data-phase={phase}
      aria-hidden
    >
      <div className="hyperspace-radial-streaks">
        {Array.from({ length: STREAK_COUNT }, (_, i) => {
          const angle = (360 / STREAK_COUNT) * i;
          const delay = (i / STREAK_COUNT) * 0.4;
          return (
            <div
              key={i}
              className="hyperspace-radial-streak"
              style={
                {
                  "--angle": `${angle}deg`,
                  animationDelay: `${delay}s`,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>
    </div>
  );
}
