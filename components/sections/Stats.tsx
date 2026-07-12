"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import CountUp from "@/components/ui/CountUp";
import { staggerParent, fadeUp, EASE } from "@/lib/motion";

const stats = [
  { value: 98, suffix: "%", label: "Successful placements" },
  { value: 100, suffix: "+", label: "Offer letters delivered" },
  { value: 4.9, decimals: 1, suffix: "", label: "Overall client rating" },
  { value: 40, suffix: "%", label: "Enhanced readiness" },
  { value: 60, suffix: "%", label: "More opportunities" },
];

export default function Stats() {
  const reduce = useSafeReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 text-cream md:py-32">
      {/* warm ambient glow — gently breathing */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          animate={reduce ? undefined : { scale: [1, 1.18, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/4 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.22),transparent)] blur-2xl"
        />
        <motion.div
          animate={reduce ? undefined : { scale: [1, 1.25, 1], opacity: [0.6, 0.95, 0.6] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.14),transparent)] blur-3xl"
        />
        {/* floating owl watermark — original Kodelock owl, faint */}
        <motion.div
          animate={reduce ? undefined : { y: [0, -18, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-10 top-1/2 -translate-y-1/2"
        >
          <Image
            src="/owl-icon.png"
            alt=""
            aria-hidden
            width={300}
            height={300}
            className="h-64 w-64 object-contain opacity-[0.05]"
          />
        </motion.div>
      </div>

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-14 max-w-2xl"
        >
          <span className="eyebrow">Impact by the numbers</span>
          <h2 className="mt-3 text-4xl font-bold tracking-[-0.02em] sm:text-5xl md:text-6xl">
            Outcomes we're measured by — and{" "}
            <span className="text-amber">proud of.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerParent(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-5"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="group relative">
              {/* soft amber glow behind each stat on hover */}
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 rounded-2xl bg-[radial-gradient(closest-side,rgba(239,162,61,0.14),transparent)] opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="mono flex items-baseline text-4xl font-bold text-amber md:text-[2.75rem]">
                <CountUp value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
              </div>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
                className="mt-3 h-px w-10 origin-left bg-amber/40"
              />
              <p className="mt-3 text-sm leading-snug text-cream/70">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
