"use client";

import { useLayoutEffect, useRef } from "react";
import { Compass, Timer, Handshake, RefreshCw } from "lucide-react";
import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const values = [
  {
    id: "01",
    icon: Compass,
    title: "Careers, not just jobs",
    body: "A placement only counts if it still looks like a good decision three years later. We match on trajectory, not just the next paycheck.",
  },
  {
    id: "02",
    icon: Timer,
    title: "Deadlines mean deadlines",
    body: "An open seat costs a team every single week. When we commit to a hiring timeline, we hit it — and we say so early if we can't.",
  },
  {
    id: "03",
    icon: Handshake,
    title: "Partnership driven",
    body: "Most of our candidates and employers come back. That only happens when both sides of an introduction are treated as long-term relationships.",
  },
  {
    id: "04",
    icon: RefreshCw,
    title: "Always improving",
    body: "Interview loops change, visa rules change, markets change. Our playbooks get rewritten every quarter so our candidates are never coached for last year.",
  },
];

type Value = (typeof values)[number];

function ValueCard({ v, reduced }: { v: Value; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = v.icon;
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 170, damping: 19 });
  const sry = useSpring(ry, { stiffness: 170, damping: 19 });

  // cursor-following amber spotlight, same recipe as the homepage cards
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(239,162,61,0.11), transparent 74%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -5);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 5);
  };

  return (
    <motion.div
      ref={ref}
      data-value-card
      onMouseMove={onMove}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      whileHover={reduced ? undefined : { y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-hairline bg-white p-7 shadow-card transition-[border-color,box-shadow] duration-500 hover:border-amber/50 hover:shadow-raised md:p-9"
    >
      {/* 3D tilt lives on its own layer — putting rotateX/rotateY/preserve-3d
          on the same element as overflow-hidden breaks the clip in Chrome
          and Safari, letting the ghost number bleed outside the card. */}
      {/* cursor-following amber spotlight */}
      {!reduced && (
        <motion.div
          aria-hidden
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      )}

      <motion.div
        style={
          reduced
            ? undefined
            : { rotateX: srx, rotateY: sry, transformPerspective: 1100, transformStyle: "preserve-3d" }
        }
        className="relative h-full"
      >
        {/* oversized ghost number */}
        <span className="mono pointer-events-none absolute -right-2 -top-6 text-[7rem] font-bold leading-none text-ink/[0.04] transition-colors duration-500 group-hover:text-amber/10">
          {v.id}
        </span>

        <div style={reduced ? undefined : { transform: "translateZ(24px)" }}>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-ink">
            <Icon className="h-6 w-6" strokeWidth={2} />
          </span>
          <h3 className="mt-6 text-2xl font-bold tracking-[-0.01em] text-ink md:text-[1.6rem]">
            {v.title}
          </h3>
          <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
        </div>
      </motion.div>

      {/* amber baseline grows on hover */}
      <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-amber transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
}

export default function Values() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-values-head]",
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
        "[data-value-card]",
        { y: 40, opacity: 0, rotate: (i) => (i % 2 ? 1.5 : -1.5) },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-values-grid]", start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 max-w-3xl md:mb-16">
          <span data-values-head className="eyebrow">
            What we stand for
          </span>
          <h2
            data-values-head
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Our commitment to candidates{" "}
            <span className="text-amber">and companies.</span>
          </h2>
        </div>

        <div data-values-grid className="grid gap-6 md:grid-cols-2 md:gap-8">
          {values.map((v) => (
            <ValueCard key={v.id} v={v} reduced={reduce} />
          ))}
        </div>
      </div>
    </section>
  );
}
