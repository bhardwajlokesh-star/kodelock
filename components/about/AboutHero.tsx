"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

/* Headline is split into per-word masks; GSAP lifts each word out of its
   mask on load, then ScrollTrigger drives the collage parallax. */
const LINES = [
  [{ t: "Connecting" }, { t: "talent", amber: true }, { t: "with" }],
  [{ t: "opportunity", amber: true }, { t: "since" }, { t: "2021." }],
];

export default function AboutHero() {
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
          "[data-collage]",
          {
            clipPath: "inset(12% 12% 12% 12% round 2rem)",
            scale: 0.94,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.9",
        )
        .from(
          "[data-float-card]",
          { y: 40, opacity: 0, scale: 0.85, stagger: 0.08, duration: 0.8 },
          "-=0.7",
        );

      // gentle idle float on the small cards
      gsap.utils.toArray<HTMLElement>("[data-float-card]").forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? -12 : 12,
          duration: 3.2 + i * 0.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 1.6,
        });
      });

      // scroll parallax — layers drift apart as the hero leaves the viewport
      gsap.to("[data-collage]", {
        y: 90,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-copy]", {
        y: 50,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44"
    >
      {/* warm ambient background, same family as the homepage hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.9),rgba(248,245,241,0))] blur-2xl animate-aurora-drift" />
        <div className="absolute right-[4%] top-[18%] h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.2),transparent)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.4] [background-image:linear-gradient(var(--slate-200)_1px,transparent_1px),linear-gradient(90deg,var(--slate-200)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div data-hero-copy>
          <div
            data-hero-fade
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-white/70 px-4 py-1.5 shadow-soft backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber" />
            <span className="eyebrow !text-ink/70">About Kodelock Technologies</span>
          </div>

          <h1 className="text-balance text-[2.7rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.4rem]">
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

          <p data-hero-fade className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            We started with one belief: job seekers and great teams shouldn&apos;t
            struggle to find each other. Today Kodelock is the placement partner
            behind hundreds of signed offers across U.S. tech.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="#team" variant="primary">
              Meet the team
            </MagneticButton>
            <MagneticButton href="/#services" variant="ghost" withArrow={false}>
              Explore services
            </MagneticButton>
          </div>
        </div>

        {/* collage — brand illustration + floating proof cards */}
        <div className="relative">
          <div
            data-collage
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-hairline shadow-raised"
            style={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
          >
            <Image
              src="/Images/photos/about-hero.jpg"
              alt="A Kodelock consultation ending in a high-five"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div
            data-float-card
            className="absolute -left-4 top-10 rounded-2xl border border-hairline bg-white/90 px-4 py-3 shadow-card backdrop-blur md:-left-8"
          >
            <p className="mono text-[11px] uppercase tracking-[0.16em] text-amber">Since 2021</p>
            <p className="mt-0.5 text-sm font-semibold text-ink">Career-first placement</p>
          </div>

          <div
            data-float-card
            className="absolute -right-3 bottom-12 rounded-2xl border border-hairline bg-white/90 px-4 py-3 shadow-card backdrop-blur md:-right-6"
          >
            <p className="text-2xl font-extrabold tracking-tight text-ink">
              98%
              <span className="ml-1 align-middle text-xs font-semibold text-amber">placed</span>
            </p>
            <p className="mt-0.5 text-xs text-muted">of coached candidates</p>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="mt-16 hidden justify-center md:flex"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-ink/20 p-1.5">
          <motion.span
            animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-amber"
          />
        </div>
      </motion.div>
    </section>
  );
}
