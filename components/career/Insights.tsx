"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, PenLine } from "lucide-react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { posts } from "./insightsData";

export default function Insights() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-insights-head]",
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
        "[data-post]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-post-grid]", start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span data-insights-head className="eyebrow">
              Insights
            </span>
            <h2
              data-insights-head
              className="mt-3 max-w-2xl text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
            >
              Reading that <span className="text-amber">moves careers.</span>
            </h2>
          </div>
          <div data-insights-head className="flex max-w-xs flex-col gap-4">
            <p className="text-muted">
              Straight answers on visas, hiring cycles, and the U.S. tech market —
              from the people doing the placements.
            </p>
            <Link
              href="/insights"
              className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink"
            >
              All {posts.length} insights
              <ArrowUpRight className="h-4 w-4 text-amber transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Latest four here — the full archive lives on /insights. */}
        <div data-post-grid className="grid gap-6 md:grid-cols-2 md:gap-8">
          {posts.slice(0, 4).map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              data-post
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-soft transition-[border-color,box-shadow] duration-500 hover:border-amber/50 hover:shadow-raised"
            >
              <div className="relative h-60 overflow-hidden md:h-72">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />
                <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-amber">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7 md:p-8">
                <div className="mono flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-ink/50">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-amber" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <PenLine className="h-3.5 w-3.5 text-amber" />
                    {post.author}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold leading-snug tracking-[-0.01em] text-ink md:text-2xl">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{post.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                  Read the article
                  <span className="block h-[2px] w-8 bg-amber transition-all duration-500 group-hover:w-14" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
