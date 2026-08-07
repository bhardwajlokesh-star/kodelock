"use client";

import { useLayoutEffect, useRef } from "react";
import { Gift, UserRound, BadgeCheck, PartyPopper } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import CountUp from "@/components/ui/CountUp";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

/* Per-word mask reveal, same recipe as the other page heroes. */
const LINES: { t: string; amber?: boolean }[][] = [
  [{ t: "Refer" }, { t: "friends." }],
  [{ t: "Earn" }, { t: "rewards.", amber: true }],
  [{ t: "Everyone" }, { t: "wins.", amber: true }],
];

const TICKER = [
  "Refer a friend",
  "$100–$200 instant signup bonus",
  "$200 more on their offer letter",
  "Up to $400 per referral",
  "No caps on referrals",
];

export default function ReferHero() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from("[data-word]", {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.07,
          delay: 0.25,
        })
        .from(
          "[data-hero-fade]",
          { y: 26, opacity: 0, duration: 0.6, stagger: 0.12 },
          "-=0.6",
        )
        .from(
          "[data-receipt]",
          { y: 40, opacity: 0, rotate: 3, duration: 1, ease: "power3.out" },
          "-=0.8",
        )
        .from(
          "[data-receipt-row]",
          { x: 28, opacity: 0, stagger: 0.16, duration: 0.55 },
          "-=0.4",
        )
        .from(
          "[data-paid-stamp]",
          { scale: 2.4, opacity: 0, rotate: 14, duration: 0.45, ease: "back.out(2.2)" },
          "+=0.15",
        )
        .from(
          "[data-float-card]",
          { y: 40, opacity: 0, scale: 0.85, stagger: 0.08, duration: 0.8 },
          "-=0.5",
        );

      // idle float on the satellite chips + the receipt itself
      gsap.utils.toArray<HTMLElement>("[data-float-card]").forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? -12 : 12,
          duration: 3.2 + i * 0.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 2,
        });
      });
      gsap.to("[data-receipt]", {
        y: -8,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 2.2,
      });

      // floating coins drifting up the dark backdrop
      gsap.utils.toArray<HTMLElement>("[data-coin]").forEach((el, i) => {
        gsap.to(el, {
          y: -26 - i * 8,
          rotate: i % 2 ? 18 : -14,
          duration: 5 + i * 1.3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });

      gsap.to("[data-hero-copy]", {
        y: 50,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-receipt-wrap]", {
        y: 80,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden bg-ink-deep pb-0 pt-36 text-cream md:pt-44"
    >
      {/* warm glows + grid on ink */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-6%] top-[8%] h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.22),transparent)] blur-3xl" />
        <div className="absolute right-[-4%] top-[30%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.16),transparent)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(248,245,241,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(248,245,241,0.35)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]" />
        {/* drifting coins */}
        {["12%", "38%", "72%", "88%"].map((left, i) => (
          <span
            key={left}
            data-coin
            className="mono absolute grid h-10 w-10 place-items-center rounded-full border border-amber/40 bg-amber/10 text-sm font-bold text-amber"
            style={{ left, top: `${18 + i * 16}%` }}
          >
            $
          </span>
        ))}
      </div>

      <div className="container-x relative grid items-center gap-14 pb-20 md:pb-24 lg:grid-cols-[1.02fr_0.98fr]">
        <div data-hero-copy>
          <div
            data-hero-fade
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-white/5 px-4 py-1.5 backdrop-blur"
          >
            <Gift className="h-3.5 w-3.5 text-amber" />
            <span className="eyebrow !text-cream/70">Referral rewards program</span>
          </div>

          <h1 className="text-balance text-[2.7rem] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.3rem]">
            {LINES.map((line, li) => (
              <span key={li} className="block">
                {line.map((w, wi) => (
                  /* The space has to live between the mask wrappers, not
                     inside them: trailing whitespace at the end of an
                     overflow-hidden inline-block is stripped, which is why
                     the headline read "Referfriends." at every width. */
                  <span key={wi}>
                    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <span
                        data-word
                        className={`inline-block will-change-transform ${w.amber ? "text-amber" : ""}`}
                      >
                        {w.t}
                      </span>
                    </span>
                    {wi < line.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70">
            Help a friend land the role they deserve and get paid for the
            introduction — an instant bonus when they enroll, another when they
            sign the offer. Up to{" "}
            <span className="font-bold text-amber">$400 per referral</span>, no
            cap on how many.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="#plans" variant="primary">
              Start referring
            </MagneticButton>
            <MagneticButton href="#how" variant="dark" withArrow={false}>
              How it works
            </MagneticButton>
          </div>
        </div>

        {/* animated payout receipt */}
        <div data-receipt-wrap className="relative mx-auto w-full max-w-[420px]">
          <div
            data-receipt
            className="glass-dark relative overflow-hidden rounded-[2rem] p-7 shadow-raised md:p-8"
          >
            <div className="flex items-center justify-between">
              <p className="mono text-[11px] uppercase tracking-[0.2em] text-cream/50">
                Referral payout
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
                </span>
                Live
              </span>
            </div>

            <div className="mt-7 space-y-5">
              <div data-receipt-row className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-amber">
                    <UserRound className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cream">Your friend enrolls</p>
                    <p className="text-xs text-cream/50">Elite plan · signup bonus, instant</p>
                  </div>
                </div>
                <p className="mono text-lg font-bold text-amber">+$200</p>
              </div>

              <div data-receipt-row className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-amber">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cream">They sign the offer</p>
                    <p className="text-xs text-cream/50">Placement bonus · within 15 days</p>
                  </div>
                </div>
                <p className="mono text-lg font-bold text-amber">+$200</p>
              </div>
            </div>

            <div className="my-6 border-t border-dashed border-cream/15" />

            <div data-receipt-row className="flex items-end justify-between">
              <p className="text-sm font-semibold text-cream/70">Your total</p>
              <p className="text-5xl font-extrabold tracking-tight text-cream">
                <CountUp value={400} prefix="$" duration={2.2} />
              </p>
            </div>

            {/* PAID stamp slams in after the rows */}
            <span
              data-paid-stamp
              className="mono pointer-events-none absolute right-6 top-[44%] hidden -rotate-12 rounded-md border-2 border-amber px-3 py-1 text-sm font-bold uppercase tracking-[0.2em] text-amber sm:block"
            >
              Paid
            </span>
          </div>

          {/* satellite chips */}
          <div
            data-float-card
            className="absolute -left-6 -top-5 hidden rounded-2xl border border-cream/10 bg-ink px-4 py-3 shadow-raised sm:block md:-left-10"
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-cream">
              <PartyPopper className="h-4 w-4 text-amber" />
              Friend placed!
            </p>
            <p className="mt-0.5 text-xs text-cream/50">Bonus on its way</p>
          </div>

          <div
            data-float-card
            className="absolute -bottom-5 -right-4 hidden rounded-2xl border border-cream/10 bg-ink px-4 py-3 shadow-raised sm:block md:-right-8"
          >
            <p className="mono text-[11px] uppercase tracking-[0.16em] text-amber">No cap</p>
            <p className="mt-0.5 text-sm font-semibold text-cream">Refer 5, earn 5×</p>
          </div>
        </div>
      </div>

      {/* reward ticker along the bottom edge */}
      <div className="edge-mask relative border-t border-cream/10 py-4">
        <div className="flex w-max animate-marquee gap-10 [--marquee-duration:26s]">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-10 pr-10">
              {TICKER.map((t) => (
                <span key={t} className="flex shrink-0 items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                  <span className="mono whitespace-nowrap text-[12px] uppercase tracking-[0.18em] text-cream/50">
                    {t}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
