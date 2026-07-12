"use client";

import { useLayoutEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

/* Per-word mask reveal, same recipe as the About and Career heroes. */
const LINES: { t: string; amber?: boolean }[][] = [
  [{ t: "Got" }, { t: "questions?" }],
  [{ t: "Let's", amber: true }, { t: "talk.", amber: true }],
];

export default function ContactHero() {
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
          stagger: 0.08,
          delay: 0.25,
        })
        .from(
          "[data-hero-fade]",
          { y: 26, opacity: 0, duration: 0.6, stagger: 0.12 },
          "-=0.6",
        );

      gsap.to("[data-hero-copy]", {
        y: 40,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.9),rgba(248,245,241,0))] blur-2xl animate-aurora-drift" />
        <div className="absolute right-[6%] top-[24%] h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.18),transparent)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.4] [background-image:linear-gradient(var(--slate-200)_1px,transparent_1px),linear-gradient(90deg,var(--slate-200)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      </div>

      <div data-hero-copy className="container-x text-center">
        <div
          data-hero-fade
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-white/70 px-4 py-1.5 shadow-soft backdrop-blur"
        >
          <MessageCircle className="h-3.5 w-3.5 text-amber" />
          <span className="eyebrow !text-ink/70">Contact us · Replies within one business day</span>
        </div>

        <h1 className="text-balance text-[3rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-7xl lg:text-[5.5rem]">
          {LINES.map((line, li) => (
            <span key={li} className="block">
              {line.map((w, wi) => (
                <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <span
                    data-word
                    className={`inline-block will-change-transform ${w.amber ? "text-amber" : ""}`}
                  >
                    {w.t}
                    {wi < line.length - 1 ? " " : ""}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p data-hero-fade className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Connect with the people behind Kodelock — tell us where you&apos;re
          headed and we&apos;ll map how our placement desk gets you there.
        </p>

        <div data-hero-fade className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href="#connect" variant="primary">
            Connect now
          </MagneticButton>
          <MagneticButton href="/#services" variant="ghost" withArrow={false}>
            Explore services
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
