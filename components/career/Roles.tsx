"use client";

import { forwardRef, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Users, ArrowUpRight, Laptop } from "lucide-react";
import { EASE } from "@/lib/motion";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { jobs, totalOpenings, type Job } from "./jobs";

const filters = ["All roles", "Full time", "Part time", "Remote", "On-site"] as const;
type Filter = (typeof filters)[number];

function matches(job: Job, f: Filter) {
  if (f === "All roles") return true;
  if (f === "Full time" || f === "Part time") return job.type === f;
  return job.mode === f;
}

/* forwardRef because AnimatePresence mode="popLayout" measures each child
   through a ref — a plain function component here logs a React warning and
   the exit animation can't be measured. */
const JobCard = forwardRef<HTMLDivElement, { job: Job }>(function JobCard({ job }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, ease: EASE }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-hairline bg-white p-7 shadow-soft transition-[border-color,box-shadow] duration-500 hover:border-amber/50 hover:shadow-raised md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl font-bold tracking-[-0.01em] text-ink">{job.title}</h3>
        <span className="mono flex shrink-0 items-center gap-1.5 rounded-full bg-amber-soft px-3 py-1 text-xs font-bold text-ink">
          <Users className="h-3.5 w-3.5" />
          {job.openings} open
        </span>
      </div>

      <p className="mt-3 flex-1 leading-relaxed text-muted">{job.blurb}</p>

      <div className="mt-6 flex flex-wrap gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-cream/70 px-3.5 py-1.5 text-sm font-medium text-ink/75">
          <Clock className="h-4 w-4 text-ink/40" />
          {job.type}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-cream/70 px-3.5 py-1.5 text-sm font-medium text-ink/75">
          <Laptop className="h-4 w-4 text-ink/40" />
          {job.mode}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-cream/70 px-3.5 py-1.5 text-sm font-medium text-ink/75">
          <MapPin className="h-4 w-4 text-ink/40" />
          {job.location}
        </span>
      </div>

      <a
        href={`mailto:careers@kodelocktechnologies.com?subject=${encodeURIComponent(`Application — ${job.title}`)}`}
        className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-amber hover:text-ink"
      >
        Apply now
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
      </a>

      <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-amber transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
});

export default function Roles() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();
  const [active, setActive] = useState<Filter>("All roles");
  const visible = useMemo(() => jobs.filter((j) => matches(j, active)), [active]);

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-roles-head]",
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
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="roles" className="relative bg-[#f1ede6] py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 max-w-3xl md:mb-14">
          <span data-roles-head className="eyebrow">
            Open positions · {totalOpenings} seats
          </span>
          <h2
            data-roles-head
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Want in? <span className="text-amber">Pick your seat.</span>
          </h2>
          <p data-roles-head className="mt-5 max-w-xl text-lg text-muted">
            If you like solving problems, celebrating wins, and occasionally
            debating where team lunch should be — you&apos;ll fit right in.
          </p>
        </div>

        {/* filter tabs — the amber pill glides between selections */}
        <div data-roles-head className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const selected = f === active;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                aria-pressed={selected}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                  selected ? "text-ink" : "text-ink/60 hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="role-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-amber shadow-glow"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((job) => (
              <JobCard key={job.title + job.location} job={job} />
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {visible.length === 0 && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center text-lg text-muted"
            >
              Nothing under that filter right now — but good people always get a
              reply. Say hi at careers@kodelocktechnologies.com.
            </motion.p>
          )}
        </AnimatePresence>

        <p data-roles-head className="mono mt-12 text-center text-[11px] uppercase tracking-[0.2em] text-ink/45">
          Don&apos;t see your role? Pitch us one — careers@kodelocktechnologies.com
        </p>
      </div>
    </section>
  );
}
