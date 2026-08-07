"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { staggerParent, fadeUp } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const testimonials = [
  {
    name: "Krishna B",
    role: "Founder & CEO, Kodelock Technologies",
    rating: 4.9,
    quote:
      "Helping businesses hire smarter and professionals grow faster — that's the whole reason Kodelock exists.",
    // Shares the about-page portrait, so a new photo only has to be dropped
    // into /Images/team once and both pages pick it up.
    photo: "/Images/team/krishna-b.png",
  },
  {
    name: "Gopal Prasad Rao",
    role: "Co-founder, Kodelock Technologies",
    rating: 5.0,
    quote:
      "Employers stay with us because we send people who are ready on day one — not CVs that look good on paper.",
    photo: "/Images/team/gopal-prasad-rao.png",
  },
  {
    name: "Harsh Bhatt",
    role: "Managing Director, Kodelock Technologies",
    rating: 4.9,
    quote:
      "Every placement runs the same track: position the profile honestly, prepare properly, and negotiate the offer in full.",
    photo: "/Images/team/harsh-bhatt.png",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.round(rating) ? "fill-amber text-amber" : "text-slate-300"}`}
          strokeWidth={1.5}
        />
      ))}
      <span className="mono ml-1.5 text-sm font-semibold text-ink">{rating.toFixed(1)}</span>
    </div>
  );
}

function ReviewCard({ t, reduced }: { t: (typeof testimonials)[number]; reduced: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 170, damping: 19 });
  const sry = useSpring(ry, { stiffness: 170, damping: 19 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -4);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 4);
  };

  return (
    <motion.figure
      ref={ref}
      variants={fadeUp}
      onMouseMove={onMove}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      whileHover={reduced ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-hairline bg-white shadow-soft transition-shadow duration-500 hover:shadow-raised"
    >
      <motion.div
        style={
          reduced
            ? undefined
            : { rotateX: srx, rotateY: sry, transformPerspective: 1200 }
        }
        className="flex h-full flex-col"
      >
        {/* big portrait with name veil */}
        <div className="relative aspect-[4/4.4] overflow-hidden">
          <Image
            src={t.photo}
            alt={t.name}
            fill
            quality={92}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          {/* sheen sweep on hover */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent p-5 pt-14">
            <p className="text-xl font-bold text-white">{t.name}</p>
            <p className="text-sm text-white/75">{t.role}</p>
          </div>
        </div>

        <figcaption className="flex flex-1 flex-col p-6 md:p-7">
          <Quote
            className="h-7 w-7 text-amber/30 transition-colors duration-300 group-hover:text-amber"
            strokeWidth={1.5}
          />
          <blockquote className="mt-3 flex-1 text-lg leading-relaxed text-ink/85">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <div className="mt-5 border-t border-hairline pt-5">
            <Stars rating={t.rating} />
          </div>
        </figcaption>
      </motion.div>

      {/* amber baseline grows on hover */}
      <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-amber transition-all duration-500 group-hover:w-full" />
    </motion.figure>
  );
}

export default function Testimonials() {
  const reduce = useSafeReducedMotion();

  return (
    <section id="success" className="py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Success stories</span>
          <h2 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl">
            Trusted by the people who{" "}
            <span className="text-amber">build careers here.</span>
          </h2>
        </div>

        <motion.div
          variants={staggerParent(0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 md:grid-cols-3 md:gap-8"
        >
          {testimonials.map((t) => (
            <ReviewCard key={t.name} t={t} reduced={!!reduce} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
