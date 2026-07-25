"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const stats = [
  {
    value: 150,
    suffix: "+",
    label: "Active referrers",
    blurb: "People who keep sending their friends our way — and getting paid for it.",
  },
  {
    value: 48,
    prefix: "$",
    suffix: "K+",
    label: "Total rewards paid",
    blurb: "Real payouts to real referrers since the program started.",
  },
  {
    value: 300,
    prefix: "$",
    label: "Average per referral",
    blurb: "And more when your friend lands the offer through us.",
  },
];

export default function ReferStats() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-rstat-head]",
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
      gsap.fromTo(
        "[data-rstat-tile]",
        { y: 28, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          ease: "back.out(1.4)",
          stagger: 0.06,
          scrollTrigger: { trigger: "[data-rstat-grid]", start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 max-w-3xl md:mb-14">
          <span data-rstat-head className="eyebrow">
            Receipts
          </span>
          <h2
            data-rstat-head
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            People treat this like a{" "}
            <span className="text-amber">part-time income.</span>
          </h2>
        </div>

        <div data-rstat-grid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              data-rstat-tile
              className="group rounded-3xl border border-hairline bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:border-amber/50 hover:shadow-raised md:p-8"
            >
              <p className="text-5xl font-extrabold tracking-[-0.03em] text-ink transition-colors duration-300 group-hover:text-amber">
                <CountUp value={s.value} prefix={s.prefix ?? ""} suffix={s.suffix ?? ""} />
              </p>
              <p className="mono mt-3 text-[12px] uppercase tracking-[0.18em] text-amber">
                {s.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.blurb}</p>
            </div>
          ))}

          {/* the fourth tile is the CTA */}
          <a
            href="#plans"
            data-rstat-tile
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-amber p-7 text-ink shadow-glow transition-all duration-500 hover:-translate-y-2 hover:shadow-raised md:p-8"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />
            <div>
              <p className="text-3xl font-extrabold tracking-[-0.02em]">Want to earn?</p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-ink/75">
                People are earning like it&apos;s a part-time job just by
                referring their loved ones. You can do it too.
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold">
              Start referring
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-amber transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
