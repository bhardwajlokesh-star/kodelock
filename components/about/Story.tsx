"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const highlights = [
  "Career placement built around international students and early-career engineers",
  "End-to-end support — résumé rebrand, coaching, mock interviews, negotiation",
  "Warm employer introductions instead of cold job-board applications",
];

export default function Story() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      // curtain reveal — the image un-clips from the left as it enters
      gsap.fromTo(
        "[data-story-frame]",
        { clipPath: "inset(0% 100% 0% 0% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2rem)",
          duration: 1.3,
          ease: "power4.inOut",
          scrollTrigger: { trigger: "[data-story-frame]", start: "top 95%" },
        },
      );
      // inner image settles from a zoom while scrolling past (parallax feel)
      gsap.fromTo(
        "[data-story-img]",
        { scale: 1.25, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-story-frame]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.fromTo(
        "[data-story-reveal]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-story-copy]", start: "top 93%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="story" className="relative py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div
            data-story-frame
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-hairline shadow-raised"
          >
            <div data-story-img className="absolute inset-0 will-change-transform">
              <Image
                src="/Images/photos/story.jpg"
                alt="The Kodelock team at work"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          {/* floating pull-quote */}
          <div className="absolute -bottom-6 -right-3 max-w-[240px] rounded-2xl border border-hairline bg-ink p-5 text-cream shadow-raised md:-right-8">
            <p className="text-sm leading-relaxed">
              &ldquo;A match isn&apos;t a keyword hit. It&apos;s a career decision.&rdquo;
            </p>
            <p className="mono mt-3 text-[11px] uppercase tracking-[0.16em] text-amber">
              The Kodelock principle
            </p>
          </div>
        </div>

        <div data-story-copy className="order-1 lg:order-2">
          <span data-story-reveal className="eyebrow">
            Our story
          </span>
          <h2
            data-story-reveal
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Built so job seekers and great teams{" "}
            <span className="text-amber">stop missing each other.</span>
          </h2>
          <p data-story-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Kodelock Technologies began in 2021 with a small desk, a long list of
            frustrated candidates, and a simple conviction — the hiring market
            wasn&apos;t short on talent or on roles, just on honest introductions
            between the two.
          </p>
          <p data-story-reveal className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            What started as résumé help for friends grew into a full placement
            practice: sourcing, screening, coaching, and negotiation for
            candidates, and a vetted, interview-ready pipeline for employers.
          </p>

          <ul className="mt-8 space-y-4">
            {highlights.map((h) => (
              <li data-story-reveal key={h} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber" strokeWidth={2.2} />
                <span className="text-[15px] leading-relaxed text-ink/80">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
