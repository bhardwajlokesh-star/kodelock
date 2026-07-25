"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const steps = [
  {
    n: "1",
    emoji: "📣",
    title: "Refer a friend",
    body: "Send us your friend's details — or just make the introduction over email. That's genuinely all it takes to get started.",
  },
  {
    n: "2",
    emoji: "✍️",
    title: "They enroll",
    body: "Your referral signs up for one of our placement plans and starts the same coaching journey every Kodelock candidate gets.",
  },
  {
    n: "3",
    emoji: "💰",
    title: "Earn rewards",
    body: "You get an instant signup bonus the moment they enroll — plus a placement bonus when they sign their offer letter.",
  },
];

export default function Steps() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-steps-head]",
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
        "[data-step]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.3)",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-steps-grid]", start: "top 95%" },
        },
      );
      // the connecting line draws itself as the cards land
      gsap.fromTo(
        "[data-step-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power2.inOut",
          delay: 0.1,
          scrollTrigger: { trigger: "[data-steps-grid]", start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="how" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
          <span data-steps-head className="eyebrow">
            How it works
          </span>
          <h2
            data-steps-head
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Three simple steps to{" "}
            <span className="text-amber">start earning.</span>
          </h2>
          <p data-steps-head className="mx-auto mt-5 max-w-xl text-lg text-muted">
            No portal logins, no point systems — refer someone good, and get
            paid when good things happen to them.
          </p>
        </div>

        <div data-steps-grid className="relative grid gap-6 md:grid-cols-3 md:gap-8">
          {/* connecting line behind the numbered badges (desktop) */}
          <div
            data-step-line
            aria-hidden
            className="absolute left-[16%] right-[16%] top-16 hidden h-px origin-left bg-gradient-to-r from-amber via-amber to-amber/30 md:block"
          />

          {steps.map((s, i) => (
            <div
              key={s.n}
              data-step
              className="group relative rounded-3xl border border-hairline bg-white p-7 text-center shadow-soft transition-all duration-500 hover:-translate-y-2 hover:border-amber/50 hover:shadow-raised md:p-9"
            >
              {/* numbered badge rides the connecting line */}
              <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-cream bg-amber text-ink shadow-glow transition-transform duration-500 group-hover:scale-110">
                <span className="mono text-lg font-bold">{s.n}</span>
              </div>

              {/* big playful emoji tile */}
              <div
                className={`mx-auto mt-7 grid h-24 w-24 place-items-center rounded-3xl bg-amber-soft/60 text-5xl shadow-soft transition-all duration-500 group-hover:scale-110 group-hover:shadow-card ${
                  i % 2 ? "rotate-3 group-hover:-rotate-3" : "-rotate-3 group-hover:rotate-3"
                }`}
              >
                <span aria-hidden>{s.emoji}</span>
              </div>

              <h3 className="mt-6 text-2xl font-bold tracking-[-0.01em] text-ink">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 bg-amber transition-all duration-500 group-hover:w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
