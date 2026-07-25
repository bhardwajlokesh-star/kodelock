"use client";

import { useLayoutEffect, useRef } from "react";
import { BadgeDollarSign, ScrollText } from "lucide-react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const notes = [
  "Referral bonuses are credited to your account within 30 days of the referred candidate's enrollment confirmation.",
  "The placement bonus is credited within 15 days of the successful placement confirmation.",
  "Bonuses apply only when the referred candidate enrolls in a plan listed on the website at the time of enrollment.",
  "The placement bonus is released only after the referred candidate completes the placement process and is hired through our platform.",
  "Placement status is verified by our team before any bonus is issued.",
];

export default function ReferTerms() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-terms-reveal]",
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
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 max-w-3xl md:mb-14">
          <span data-terms-reveal className="eyebrow">
            The fine print, unhidden
          </span>
          <h2
            data-terms-reveal
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Terms of the <span className="text-amber">Refer &amp; Earn</span> program.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div
            data-terms-reveal
            className="rounded-3xl border border-hairline bg-white p-7 shadow-soft md:p-9"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber">
              <BadgeDollarSign className="h-6 w-6" strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-2xl font-bold tracking-[-0.01em] text-ink">
              Bonus &amp; credits
            </h3>
            <div className="mt-4 space-y-4 leading-relaxed text-muted">
              <p>
                When your referral enrolls in the{" "}
                <span className="font-semibold text-ink">Starter, Premium, or Pro plan</span>,
                you receive a <span className="font-semibold text-ink">$100 signup bonus</span> —
                and another <span className="font-semibold text-ink">$200</span> once they&apos;re
                placed.
              </p>
              <p>
                When they enroll in the{" "}
                <span className="font-semibold text-ink">Elite plan</span>, the signup bonus
                doubles to <span className="font-semibold text-ink">$200</span>, with the same{" "}
                <span className="font-semibold text-ink">$200</span> on placement.
              </p>
            </div>
          </div>

          <div
            data-terms-reveal
            className="rounded-3xl border border-hairline bg-white p-7 shadow-soft md:p-9"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber">
              <ScrollText className="h-6 w-6" strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-2xl font-bold tracking-[-0.01em] text-ink">Notes</h3>
            <ul className="mt-4 space-y-3.5">
              {notes.map((n) => (
                <li key={n} className="flex items-start gap-3">
                  <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  <span className="leading-relaxed text-muted">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
