import { useEffect, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorCapabilities extends Navigator {
  connection?: NetworkInformationLike;
  deviceMemory?: number;
}

export interface MotionCapabilities {
  prefersReducedMotion: boolean;
  isLowPerformance: boolean;
  shouldUseStaticFallback: boolean;
}

function detectLowPerformance(): boolean {
  if (typeof navigator === "undefined") return false;

  const nav = navigator as NavigatorCapabilities;
  const conn = nav.connection;

  if (conn?.saveData) return true;
  if (conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") {
    return true;
  }

  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) {
    return true;
  }

  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    return true;
  }

  return false;
}

export function useMotionCapabilities(): MotionCapabilities {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const [isLowPerformance] = useState<boolean>(() => detectLowPerformance());

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return {
    prefersReducedMotion,
    isLowPerformance,
    shouldUseStaticFallback: prefersReducedMotion || isLowPerformance,
  };
}
