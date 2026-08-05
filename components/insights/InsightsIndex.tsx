"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock3, PenLine, Sparkles } from "lucide-react";
import { EASE } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { posts, TOPICS, type Post, type Topic } from "@/components/career/insightsData";

const FILTERS = ["All", ...TOPICS] as const;
type Filter = (typeof FILTERS)[number];

function Meta({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <div
      className={`mono flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-ink/50 ${className}`}
    >
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-3.5 w-3.5 text-amber" />
        {post.date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock3 className="h-3.5 w-3.5 text-amber" />
        {post.readTime}
      </span>
    </div>
  );
}

function TopicChip({ topic }: { topic: Topic }) {
  return (
    <span className="inline-flex items-center rounded-full bg-amber-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
      {topic}
    </span>
  );
}

/* The newest post gets a wide split card at the top of the page. */
function FeaturedCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="group relative grid overflow-hidden rounded-[2rem] border border-hairline bg-white shadow-card transition-[border-color,box-shadow] duration-500 hover:border-amber/50 hover:shadow-raised lg:grid-cols-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[420px]">
        <Image
          src={post.image}
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />
        <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-cream backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-amber" />
          Latest
        </span>
      </div>

      <div className="flex flex-col justify-center p-8 md:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <TopicChip topic={post.topic} />
          <Meta post={post} />
        </div>

        <h2 className="mt-6 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-ink md:text-4xl">
          {post.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{post.excerpt}</p>

        <div className="mt-8 flex items-center justify-between gap-4">
          <span className="mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-ink/50">
            <PenLine className="h-3.5 w-3.5 text-amber" />
            {post.author} · {post.role}
          </span>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-cream transition-all duration-300 group-hover:rotate-45 group-hover:bg-amber group-hover:text-ink">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-soft transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1.5 hover:border-amber/50 hover:shadow-raised"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />
        <span className="absolute left-4 top-4">
          <TopicChip topic={post.topic} />
        </span>
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-amber">
          <ArrowUpRight className="h-[18px] w-[18px]" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <Meta post={post} />
        <h3 className="mt-3.5 text-xl font-bold leading-snug tracking-[-0.01em] text-ink">
          {post.title}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{post.excerpt}</p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-hairline pt-5">
          <span className="mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
            {post.author}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
            Read
            <span className="block h-[2px] w-6 bg-amber transition-all duration-500 group-hover:w-12" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function InsightsIndex() {
  const reduce = useSafeReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");

  const [featured, ...rest] = posts;

  // Counts drive the number badge on each pill.
  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["All", posts.length]]);
    for (const t of TOPICS) map.set(t, posts.filter((p) => p.topic === t).length);
    return map;
  }, []);

  // "All" keeps the featured post out of the grid; a topic filter searches
  // everything, so the featured post reappears in the grid when it matches.
  const visible = useMemo(
    () => (filter === "All" ? rest : posts.filter((p) => p.topic === filter)),
    [filter, rest],
  );

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-14%] h-[520px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.85),rgba(248,245,241,0))] blur-2xl animate-aurora-drift" />
          <div className="absolute inset-0 opacity-[0.4] [background-image:linear-gradient(var(--slate-200)_1px,transparent_1px),linear-gradient(90deg,var(--slate-200)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]" />
        </div>

        <div className="container-x">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="max-w-3xl"
          >
            <span className="eyebrow">Insights &amp; Updates</span>
            <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
              Straight answers for the{" "}
              <span className="text-amber">U.S. job hunt.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Visa timelines, hiring cycles, and interview reality — written by
              the Kodelock team that runs these placements, not by people
              reading the news second-hand.
            </p>
          </motion.div>

          {/* ---------- filter pills ---------- */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
            role="group"
            aria-label="Filter insights by topic"
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {FILTERS.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={`group relative inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "border-transparent bg-ink text-cream shadow-raised"
                      : "border-hairline bg-white text-ink/70 hover:border-amber/50 hover:bg-amber-soft hover:text-ink"
                  }`}
                >
                  {f}
                  <span
                    className={`mono rounded-full px-1.5 py-0.5 text-[10px] transition-colors duration-300 ${
                      active ? "bg-amber text-ink" : "bg-slate-100 text-ink/50"
                    }`}
                  >
                    {counts.get(f) ?? 0}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ---------- featured (only on the unfiltered view) ---------- */}
      <AnimatePresence initial={false}>
        {filter === "All" && (
          <motion.section
            key="featured"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="pb-4"
          >
            <div className="container-x">
              <FeaturedCard post={featured} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ---------- grid ---------- */}
      <section className="pb-24 pt-12 md:pb-32">
        <div className="container-x">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-[-0.01em] text-ink md:text-3xl">
              {filter === "All" ? "More insights" : filter}
            </h2>
            <span className="mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
              {visible.length} {visible.length === 1 ? "article" : "articles"}
            </span>
          </div>

          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {visible.map((post, i) => (
                <motion.div
                  key={post.slug}
                  layout
                  initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.45,
                    ease: EASE,
                    delay: reduce ? 0 : Math.min(i * 0.05, 0.3),
                  }}
                >
                  <PostCard post={post} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {visible.length === 0 && (
            <p className="py-16 text-center text-muted">
              Nothing filed under this topic yet — check back shortly.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
