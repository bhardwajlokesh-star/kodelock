"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const milestones = [
  {
    year: "2021",
    title: "The making of Kodelock",
    body: "Two friends, one spare desk, and a stack of résumés from classmates who kept losing offers they deserved. The first placements were favors; the process behind them became the company.",
    image: "/Images/photos/journey-2021.jpg",
  },
  {
    year: "2022",
    title: "When referrals took over",
    body: "No ads, no cold outreach — placed candidates started sending their friends. We formalized coaching, mock interviews, and résumé rebranding into a repeatable playbook.",
    image: "/Images/photos/journey-2022.jpg",
  },
  {
    year: "2023",
    title: "The first real office",
    body: "A leased floor, a recruiting bench, and our first employer accounts that came to us — teams who'd interviewed our candidates and wanted the pipeline behind them.",
    image: "/Images/photos/journey-2023.jpg",
  },
  {
    year: "2024",
    title: "Scaling the bench",
    body: "The team grew past its founders — dedicated sourcers, coaches, and account leads. Placement volume tripled while the first-90-days success rate stayed above 95%.",
    image: "/Images/photos/journey-2024.jpg",
  },
  {
    year: "2025",
    title: "Employer-side expansion",
    body: "We opened the other side of the desk: end-to-end recruitment for U.S. teams — vetted shortlists, structured loops, and offer support delivered on committed timelines.",
    image: "/Images/photos/journey-2025.jpg",
  },
  {
    year: "2026",
    title: "Still growing. Still not done.",
    body: "New role tracks, deeper employer partnerships, and the same test every match must pass: would we make this introduction if both sides were friends of ours?",
    image: "/Images/photos/journey-2026.jpg",
  },
];

/* Button-driven snap carousel — page scroll stays untouched. The amber
   progress line tracks how far along 2021 → 2026 the strip has travelled. */
export default function Journey() {
  const scope = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const reduce = useSafeReducedMotion();

  const step = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-journey-card]");
    const amount = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }, []);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
    if (progressRef.current) {
      const p = max > 0 ? el.scrollLeft / max : 0;
      progressRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
    }
  }, []);

  useEffect(() => {
    onScroll();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onScroll]);

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-journey-head]",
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
        "[data-journey-card]",
        { y: 40, opacity: 0, rotate: (i) => (i % 2 ? 1.2 : -1.2) },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: "[data-journey-track]", start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="journey" className="relative overflow-hidden bg-[#f1ede6] py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span data-journey-head className="eyebrow">
              Our journey
            </span>
            <h2
              data-journey-head
              className="mt-3 max-w-2xl text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
            >
              Five years of building trust,{" "}
              <span className="text-amber">one offer at a time.</span>
            </h2>
          </div>

          <div data-journey-head className="flex items-center gap-4">
            <span className="mono hidden text-[12px] uppercase tracking-[0.18em] text-ink/50 sm:block">
              2021 → 2026
            </span>
            <div className="flex gap-3">
              <button
                type="button"
                aria-label="Previous year"
                onClick={() => step(-1)}
                disabled={!canPrev}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-all hover:border-amber/60 hover:bg-amber-soft disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next year"
                onClick={() => step(1)}
                disabled={!canNext}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-all hover:border-amber/60 hover:bg-amber-soft disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* progress line follows the carousel position */}
        <div className="mt-10 h-px w-full overflow-hidden bg-ink/10">
          <div
            ref={progressRef}
            className="h-px origin-left bg-amber transition-transform duration-300 ease-out"
            style={{ transform: "scaleX(0.04)" }}
          />
        </div>
      </div>

      <div
        ref={trackRef}
        data-journey-track
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:px-8 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-24"
      >
        {milestones.map((m) => (
          <article
            key={m.year}
            data-journey-card
            className="group relative flex w-[85vw] max-w-[420px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-card transition-shadow duration-500 hover:shadow-raised"
          >
            <div className="relative h-52 overflow-hidden">
              <Image
                src={m.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 85vw, 420px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="mono absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-bold tracking-[0.12em] text-amber backdrop-blur">
                {m.year}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <span className="mono text-[3.2rem] font-bold leading-none text-ink/[0.07]">
                {m.year}
              </span>
              <h3 className="mt-2 text-xl font-bold tracking-[-0.01em] text-ink md:text-2xl">
                {m.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.body}</p>
            </div>
            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-amber transition-all duration-500 group-hover:w-full" />
          </article>
        ))}
        <div aria-hidden className="w-px shrink-0" />
      </div>
    </section>
  );
}
