"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsapClient";

/**
 * Without this, Lenis smooths scroll on its own RAF loop while GSAP
 * ScrollTrigger (pins, scrubs) reads scroll position on a separate tick.
 * The two drift a frame or more apart during fast scrolling, which is what
 * caused pinned/scroll-linked sections (Journey, Values reveals, the navbar's
 * scrolled-state) to render at mismatched offsets — the "torn frame" overlap.
 * Driving Lenis from gsap.ticker and forwarding its scroll event to
 * ScrollTrigger.update keeps both on the same clock.
 */
function LenisScrollTriggerSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);

    // Trigger positions are computed at mount, before images/fonts finish
    // loading; the resulting layout shift leaves reveals anchored to stale
    // offsets (sections stuck invisible). Re-measure once everything loads.
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      window.removeEventListener("load", refresh);
    };
  }, [lenis]);

  return null;
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  // Respect reduced motion: skip Lenis' JS-driven scroll entirely.
  if (reduce) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        // Snappier response — less inertia so the page doesn't feel "floaty/slow".
        lerp: 0.14,
        smoothWheel: true,
        wheelMultiplier: 1.1,
        touchMultiplier: 1.5,
        // Driven by gsap.ticker below instead, so it stays locked to
        // ScrollTrigger's clock rather than running its own RAF loop.
        autoRaf: false,
      }}
    >
      <LenisScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
