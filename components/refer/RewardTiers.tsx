"use client";

import { useLayoutEffect, useRef } from "react";
import { CheckCircle2, Crown } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import CountUp from "@/components/ui/CountUp";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const features = [
  "Instant signup bonus payout",
  "Placement bonus on job offer",
  "Track referral status anytime",
  "Priority support access",
];

const tiers = [
  {
    name: "Starter, Premium & Pro plans",
    signup: 100,
    placement: 200,
    total: 300,
    featured: false,
  },
  {
    name: "Elite plan",
    signup: 200,
    placement: 200,
    total: 400,
    featured: true,
  },
];

export default function RewardTiers() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-tiers-head]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: scope.current, start: "top 93%" },
        },
      );
      gsap.fromTo(
        "[data-tier]",
        { y: 40, opacity: 0, rotate: (i) => (i % 2 ? 1.5 : -1.5) },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-tiers-grid]", start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="plans" className="relative bg-[#f1ede6] py-24 md:py-32">
      <div className="container-x">
        <div className="mb-16 max-w-3xl md:mb-20">
          <span data-tiers-head className="eyebrow">
            Reward tiers
          </span>
          <h2
            data-tiers-head
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Turn referrals into a side income{" "}
            <span className="text-amber">that actually grows.</span>
          </h2>
          <p data-tiers-head className="mt-5 max-w-xl text-lg text-muted">
            The reward follows the plan your friend chooses — the more
            specialized their plan, the bigger your payout.
          </p>
        </div>

        <div data-tiers-grid className="grid gap-6 md:grid-cols-2 md:gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              data-tier
              className={`group relative flex flex-col overflow-hidden rounded-[2rem] border p-8 pt-10 transition-all duration-500 hover:-translate-y-2 md:p-10 md:pt-12 ${
                tier.featured
                  ? "border-amber/60 bg-ink text-cream shadow-glow"
                  : "border-hairline bg-white text-ink shadow-card hover:border-amber/50 hover:shadow-raised"
              }`}
            >
              {/* sheen sweep on hover */}
              <span
                className={`pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full ${
                  tier.featured ? "via-white/10" : "via-amber/10"
                }`}
              />

              {tier.featured && (
                <>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.25),transparent)] blur-2xl"
                  />
                  <span className="absolute left-1/2 top-0 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-b-2xl bg-amber px-5 py-2 text-xs font-bold uppercase tracking-wide text-ink shadow-glow">
                    <Crown className="h-3.5 w-3.5" />
                    Recommended plan
                  </span>
                </>
              )}

              <p className="mono text-[11px] uppercase tracking-[0.18em] text-amber">
                Referral rewards
              </p>
              <h3 className="mt-2 max-w-[18rem] text-2xl font-bold tracking-[-0.01em] md:text-3xl">
                {tier.name}
              </h3>

              {/* payout pills */}
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { v: tier.signup, label: "Signup bonus", accent: false },
                  { v: tier.placement, label: "Placement bonus", accent: false },
                  { v: tier.total, label: "Total earning", accent: true },
                ].map((cell) => (
                  <div
                    key={cell.label}
                    className={`rounded-2xl px-3 py-4 text-center transition-transform duration-300 group-hover:scale-[1.03] ${
                      tier.featured
                        ? cell.accent
                          ? "bg-amber text-ink"
                          : "bg-white/10 text-cream"
                        : cell.accent
                          ? "bg-amber text-ink shadow-glow"
                          : "bg-cream/80 text-ink"
                    }`}
                  >
                    <p className="text-2xl font-extrabold tracking-tight md:text-3xl">
                      <CountUp value={cell.v} prefix="$" />
                    </p>
                    <p
                      className={`mt-1 text-[11px] font-semibold ${
                        cell.accent
                          ? "text-ink/70"
                          : tier.featured
                            ? "text-cream/55"
                            : "text-muted"
                      }`}
                    >
                      {cell.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className={`my-8 h-px w-full ${tier.featured ? "bg-cream/15" : "bg-hairline"}`} />

              <ul className="flex-1 space-y-3.5">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber" strokeWidth={2.2} />
                    <span className={`text-[15px] ${tier.featured ? "text-cream/85" : "text-ink/80"}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <MagneticButton
                  href="/contact#connect"
                  variant={tier.featured ? "primary" : "dark"}
                  className={tier.featured ? "" : "!bg-ink !text-white hover:!bg-amber hover:!text-ink"}
                >
                  Start referring
                </MagneticButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
