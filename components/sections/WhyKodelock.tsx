"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { EASE } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

/**
 * "Why Kodelock matters" — a fan of cards arcing out from behind an amber dome.
 * Cards deal in one-by-one on scroll and drift gently downward as the section
 * moves through the viewport (outer cards drift further for depth).
 */
type Card = {
  image: string;
  label: string;
  left: string;
  top: number; // arc offset (px) — outer cards sit lower
  rot: number;
  mobile?: boolean; // shown on small screens
};

const CENTER = 3;

const cards: Card[] = [
  { image: "/Images/cards/1.png", label: "Résumé rebranding", left: "6%", top: 104, rot: -18 },
  { image: "/Images/cards/2.png", label: "Skill assessment", left: "21%", top: 56, rot: -12 },
  { image: "/Images/cards/3.png", label: "Interview prep", left: "35.5%", top: 22, rot: -6, mobile: true },
  { image: "/Images/cards/4.png", label: "Employer intros", left: "50%", top: 6, rot: 0, mobile: true },
  { image: "/Images/cards/5.png", label: "Career coaching", left: "64.5%", top: 22, rot: 6, mobile: true },
  { image: "/Images/cards/6.png", label: "Salary negotiation", left: "79%", top: 56, rot: 12 },
  { image: "/Images/cards/7.png", label: "Offer support", left: "94%", top: 104, rot: 18 },
];

function FanCard({
  card,
  index,
  progress,
}: {
  card: Card;
  index: number;
  progress: MotionValue<number>;
}) {
  const reduce = useSafeReducedMotion();
  const depth = Math.abs(index - CENTER); // 0 = center, up to 3 = outer
  const drift = 24 + depth * 26;
  const cardScale = index === CENTER ? 1.04 : 0.94 - depth * 0.03;

  // Scroll-linked drift: cards ease down and toward the left as you scroll past.
  // Mapped directly off scroll progress (no springs) so it stays cheap.
  const y = useTransform(progress, [0, 1], [-drift * 0.35, drift]);
  const x = useTransform(progress, [0, 1], [depth * 8, -depth * 16]);

  return (
    <div
      style={{ left: card.left, top: card.top }}
      className={`absolute -translate-x-1/2 ${card.mobile ? "" : "hidden lg:block"}`}
    >
      <motion.div style={reduce ? undefined : { x, y }}>
        <motion.div
          initial={{ opacity: 0, y: 90, rotate: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, rotate: card.rot, scale: cardScale }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.72, ease: EASE, delay: reduce ? 0 : 0.08 * index }}
          whileHover={{ y: -10, scale: cardScale + 0.03, transition: { duration: 0.25, ease: EASE } }}
          className="w-[148px] rounded-[26px] border border-hairline bg-white/95 p-2.5 shadow-card backdrop-blur-sm md:w-[200px] md:p-3"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-cream">
            <Image
              src={card.image}
              alt={card.label}
              fill
              sizes="(max-width: 768px) 148px, 200px"
              loading="lazy"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent px-3 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white md:text-[12px]">
              {card.label}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function WhyKodelock() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={ref}
      className="relative min-h-[720px] overflow-hidden bg-cream md:min-h-[860px]"
    >
      {/* ---- fan of cards (behind the dome) ---- */}
      <div className="absolute inset-x-0 top-16 z-10 mx-auto h-[420px] max-w-[1120px] md:top-20">
        {cards.map((c, i) => (
          <FanCard key={c.label} card={c} index={i} progress={scrollYProgress} />
        ))}
      </div>

      {/* ---- amber dome ---- */}
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 z-20 h-[520px] w-[1600px] max-w-[165vw] -translate-x-1/2 rounded-t-[50%] bg-gradient-to-b from-amber-soft via-amber to-amber-hover shadow-[0_-24px_60px_-30px_rgba(239,162,61,0.6)] md:h-[560px]"
      >
        {/* subtle inner sheen */}
        <div className="absolute inset-0 rounded-t-[50%] bg-[radial-gradient(120%_60%_at_50%_0,rgba(255,255,255,0.35),transparent)]" />
      </div>

      {/* ---- content on the dome ---- */}
      <div className="absolute inset-x-0 bottom-0 z-30 px-6 pb-16 pt-10 md:pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl"
          >
            <span>Why</span>
            {/* original Kodelock owl icon on a dark badge with an amber glow —
                reads clearly at small size and pops against the amber dome */}
            <motion.span
              initial={{ opacity: 0, scale: 0.5, rotate: -25 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 13, delay: 0.15 }}
              className="relative inline-flex h-[1.02em] w-[1.02em] items-center justify-center overflow-hidden rounded-[0.42em] bg-gradient-to-br from-ink to-ink-deep shadow-raised ring-2 ring-amber/50"
            >
              {/* warm amber glow from the top */}
              <span
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0,rgba(239,162,61,0.4),transparent_62%)]"
              />
              <Image
                src="/owl-icon.png"
                alt="Kodelock owl"
                width={300}
                height={300}
                className="relative h-[64%] w-[64%] object-contain"
              />
              <span
                aria-hidden
                className="absolute inset-0 rounded-[0.42em] ring-1 ring-inset ring-white/10"
              />
            </motion.span>
            <span>Kodelock matters?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
            className="mx-auto mt-5 max-w-lg text-lg font-medium leading-relaxed text-ink/80"
          >
            Backed by a trusted U.S. employer network and a streamlined,
            candidate-first process — we simplify your job search so you can focus
            on what truly matters: landing the role.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.28 }}
            className="mt-9 flex justify-center"
          >
            <MagneticButton href="#contact" variant="dark">
              Speak to our team
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
