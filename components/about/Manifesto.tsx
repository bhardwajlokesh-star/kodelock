"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const STATEMENT =
  "Founded on the belief that job seekers and jobs shouldn't struggle to find each other, Kodelock has grown into a trusted partner for hundreds of professionals and dozens of companies since 2021. Today, we help careers grow and businesses hire smarter through our expertise.";

/* Big statement paragraph — every word starts faint and inks in as it
   scrolls through the reveal zone. Scrub-linked, so scrolling back up
   fades the words out again. */
export default function Manifesto() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-ink-word]",
        { opacity: 0.13 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: "[data-ink-copy]",
            start: "top 95%",
            end: "bottom 55%",
            scrub: 0.4,
          },
        },
      );
      gsap.fromTo(
        "[data-ink-badge]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} className="relative py-24 md:py-36">
      <div className="container-x">
        <span
          data-ink-badge
          className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-white/70 px-4 py-1.5 shadow-soft"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          <span className="eyebrow !text-ink/70">About Kodelock Technologies</span>
        </span>

        <p
          data-ink-copy
          className="mt-8 max-w-5xl text-3xl font-bold leading-[1.28] tracking-[-0.02em] text-ink sm:text-4xl md:text-[3.2rem] md:leading-[1.22]"
        >
          {STATEMENT.split(" ").map((word, i) => (
            <span key={i} data-ink-word className="inline">
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
