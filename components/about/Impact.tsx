"use client";

import { useLayoutEffect, useRef } from "react";
import CountUp from "@/components/ui/CountUp";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const stats = [
  { value: 5, suffix: "+", label: "Years of experience" },
  { value: 400, suffix: "+", label: "Candidates placed" },
  { value: 98, suffix: "%", label: "Placement rate" },
  { value: 40, suffix: "+", label: "Partner companies" },
];

export default function Impact() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-impact-reveal]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: scope.current, start: "top 93%" },
        },
      );
      // stat cards rise with a slight overlap
      gsap.fromTo(
        "[data-stat]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "back.out(1.4)",
          stagger: 0.06,
          scrollTrigger: { trigger: "[data-stat-grid]", start: "top 95%" },
        },
      );
      // slow amber beam sweeping the divider
      gsap.fromTo(
        "[data-beam]",
        { xPercent: -120 },
        {
          xPercent: 220,
          duration: 3.2,
          repeat: -1,
          ease: "power1.inOut",
          repeatDelay: 1.2,
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden bg-ink py-24 text-cream md:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.2),transparent)] blur-2xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.14),transparent)] blur-3xl" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span data-impact-reveal className="eyebrow">
              Impact by the numbers
            </span>
            <h2
              data-impact-reveal
              className="mt-3 text-4xl font-bold tracking-[-0.02em] sm:text-5xl md:text-6xl"
            >
              Hundreds of careers moved.{" "}
              <span className="text-amber">Zero shortcuts taken.</span>
            </h2>
          </div>
          <p data-impact-reveal className="max-w-md text-lg leading-relaxed text-cream/70">
            Every number below is a person who walked into an interview prepared,
            or a team that stopped losing quarters to an empty seat.
          </p>
        </div>

        {/* animated divider with sweeping beam */}
        <div className="relative mt-14 h-px overflow-hidden bg-cream/15">
          <div
            data-beam
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber to-transparent"
          />
        </div>

        <div data-stat-grid className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {stats.map((s) => (
            <div data-stat key={s.label} className="group">
              <p className="text-5xl font-extrabold tracking-[-0.03em] text-cream transition-colors duration-300 group-hover:text-amber md:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mono mt-3 text-[12px] uppercase tracking-[0.18em] text-cream/60">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
