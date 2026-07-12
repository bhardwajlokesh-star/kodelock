"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Like framer-motion's `useReducedMotion`, but returns `false` on the server
 * and during the first client paint, then reports the real preference once
 * mounted. Because SSR always renders as non-reduced, gating the client's
 * first render the same way keeps the hydrated markup identical — otherwise a
 * visitor who prefers reduced motion hits a hydration mismatch wherever the
 * render branches on the flag.
 */
export function useSafeReducedMotion(): boolean {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!prefers;
}
