import { useEffect, useState } from "react";
import { breakPoints } from "../providers/Theme/types";

/** Keep in sync with providers/Theme/breakpoint.scss. */
export const breakpointAt = (width: number): breakPoints => {
  if (width <= 480) return breakPoints.sm;
  if (width <= 600) return breakPoints.md;
  if (width <= 800) return breakPoints.lg;
  return breakPoints.xl;
};

export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState<breakPoints>(() =>
    typeof window === "undefined"
      ? breakPoints.lg
      : breakpointAt(window.innerWidth),
  );

  useEffect(() => {
    const update = () => setBreakpoint(breakpointAt(window.innerWidth));
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return breakpoint;
};
