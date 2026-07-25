"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const moments = [
  "Annual team trips",
  "Garba nights",
  "Cricket tournaments",
  "Festival celebrations",
  "Team dinners",
  "Friday wins round-up",
  "Offer-letter bell",
  "Spontaneous hangouts",
];

const gallery = [
  { src: "/Images/photos/culture-team.jpg", alt: "Team catch-up over coffee" },
  { src: "/Images/photos/culture-celebration.jpg", alt: "Team dinner night" },
  { src: "/Images/photos/culture-trip.jpg", alt: "Annual team trip" },
  { src: "/Images/photos/culture-meeting.jpg", alt: "Ideas on the table" },
];

export default function Culture() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-culture-reveal]",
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
        "[data-culture-img]",
        { y: 40, opacity: 0, scale: 0.92, rotate: (i) => (i % 2 ? 2 : -2) },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-culture-grid]", start: "top 95%" },
        },
      );
      // the two columns drift at different speeds while scrolling past
      gsap.to("[data-col-a]", {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-culture-grid]",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-col-b]", {
        y: 40,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-culture-grid]",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="culture" className="relative overflow-hidden py-24 md:py-32">
      {/* culture-moments ticker */}
      <div className="edge-mask mb-16 overflow-hidden border-y border-hairline bg-white/60 py-4 md:mb-24">
        <div className="flex w-max animate-marquee gap-10 [--marquee-duration:32s]">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-10 pr-10">
              {moments.map((m) => (
                <span key={m} className="flex shrink-0 items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                  <span className="whitespace-nowrap text-lg font-bold tracking-tight text-ink/70">
                    {m}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <span data-culture-reveal className="eyebrow">
            Culture &amp; community
          </span>
          <h2
            data-culture-reveal
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            More than a workplace.{" "}
            <span className="text-amber">A family that ships.</span>
          </h2>
          <p data-culture-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Work matters here — the people doing it matter more. Our culture runs
            on collaboration, shared wins, and the belief that a great workplace
            should feel like a community, not a seating chart.
          </p>
          <p data-culture-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Team trips, garba nights, cricket tournaments, festival celebrations,
            and the offer-letter bell that gets rung way too loudly — we make
            room for the moments that connect people beyond the job. Wins are
            celebrated out loud; rough weeks are carried together.
          </p>
          <p data-culture-reveal className="mt-4 max-w-xl text-lg font-semibold leading-relaxed text-ink">
            When people feel backed, they don&apos;t just work better — they grow
            together. That&apos;s the whole playbook.
          </p>
        </div>

        {/* two-column photo grid with counter-drift parallax */}
        <div data-culture-grid className="grid grid-cols-2 gap-5">
          <div data-col-a className="space-y-5">
            {gallery.slice(0, 2).map((g) => (
              <div
                key={g.src}
                data-culture-img
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-hairline shadow-card"
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            ))}
          </div>
          <div data-col-b className="mt-10 space-y-5">
            {gallery.slice(2).map((g) => (
              <div
                key={g.src}
                data-culture-img
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-hairline shadow-card"
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
