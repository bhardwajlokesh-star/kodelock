"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useMotionValueEvent,
} from "framer-motion";
import { Search, ClipboardCheck, Handshake } from "lucide-react";
import { EASE, fadeUp, blurFadeUp, staggerParent } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const steps = [
  {
    id: "01",
    label: "Sourcing",
    icon: Search,
    title: "We map the market, not just a job board.",
    body: "Deep market research surfaces talent that fits on skills, trajectory, and culture — a candidate-forward pipeline built around real career goals, not keyword matches.",
    points: ["Market research & analysis", "Curated talent pipeline", "Role & culture mapping"],
  },
  {
    id: "02",
    label: "Screening",
    icon: ClipboardCheck,
    title: "Vetted, rebranded, and interview-ready.",
    body: "Technical and behavioral screening paired with résumé rebranding, personalized coaching, and mock interviews — so every candidate walks in prepared and confident.",
    points: ["Résumé refinement", "Interview preparation", "Career coaching & planning"],
  },
  {
    id: "03",
    label: "Placement",
    icon: Handshake,
    title: "Introduced, negotiated, and landed.",
    body: "We make the introduction, support the offer and negotiation, and stay through the first 90 days — turning a match into a successful, lasting placement.",
    points: ["Warm employer introductions", "Offer & negotiation support", "First-90-days landing"],
  },
];

const chipPop = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

type Step = (typeof steps)[number];

/* Interactive card: 3D tilt toward the cursor, amber spotlight following
   the mouse, content floating at depth, shimmer on the current step. */
function StepCard({
  step,
  isCurrent,
  reduced,
  onHover,
}: {
  step: Step;
  isCurrent: boolean;
  reduced: boolean;
  onHover: (hovering: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = step.icon;

  // tilt springs (deg)
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 160, damping: 18 });
  const springRY = useSpring(rotateY, { stiffness: 160, damping: 18 });

  // cursor spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(239,162,61,0.10), transparent 75%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);
    // max ~3.5° — enough to feel alive without warping the text
    rotateX.set(((py - rect.height / 2) / rect.height) * -7);
    rotateY.set(((px - rect.width / 2) / rect.width) * 7);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    onHover(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={handleLeave}
      variants={staggerParent(0.09, 0.15)}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      whileHover={reduced ? undefined : { y: -6, scale: 1.005 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className="group relative overflow-hidden rounded-3xl border border-hairline bg-white p-6 shadow-card transition-[border-color,box-shadow] duration-500 hover:border-amber/50 hover:shadow-raised md:p-8"
    >
      {/* 3D tilt lives on its own layer — putting rotateX/rotateY/preserve-3d
          on the same element as overflow-hidden breaks the clip in Chrome
          and Safari, letting the spotlight and beam bleed past the corners. */}
      <motion.div
        style={
          reduced
            ? undefined
            : {
                rotateX: springRX,
                rotateY: springRY,
                transformPerspective: 1100,
                transformStyle: "preserve-3d",
              }
        }
      >
        {/* cursor-following amber spotlight */}
        {!reduced && (
          <motion.div
            aria-hidden
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* moving beam marks the step the timeline has reached */}
        {isCurrent && !reduced && (
          <motion.div
            aria-hidden
            className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-amber to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* content floats slightly above the tilting card */}
        <div style={reduced ? undefined : { transform: "translateZ(28px)", transformStyle: "preserve-3d" }}>
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <motion.span
              initial={reduced ? false : { rotate: -12, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              whileHover={reduced ? undefined : { rotate: [0, -14, 10, 0], scale: 1.12 }}
              transition={{ type: "spring", stiffness: 240, damping: 14 }}
              className="flex h-10 w-10 cursor-default items-center justify-center rounded-xl bg-amber-soft text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-ink"
            >
              <Icon className="h-5 w-5" strokeWidth={2} />
            </motion.span>
            <span className="mono text-[11px] uppercase tracking-[0.16em] text-amber">
              {step.label}
            </span>
          </motion.div>

          <motion.h3
            variants={blurFadeUp}
            className="mt-4 text-2xl font-bold tracking-[-0.01em] text-ink md:text-[1.75rem]"
          >
            {step.title}
          </motion.h3>

          <motion.p variants={fadeUp} className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
            {step.body}
          </motion.p>

          <motion.ul variants={staggerParent(0.07, 0.1)} className="mt-6 flex flex-wrap gap-2.5">
            {step.points.map((p) => (
              <motion.li
                key={p}
                variants={chipPop}
                whileHover={
                  reduced
                    ? undefined
                    : { y: -3, scale: 1.06, transition: { type: "spring", stiffness: 320, damping: 16 } }
                }
                className="cursor-default rounded-full border border-hairline bg-cream/70 px-4 py-1.5 text-sm font-medium text-ink/75 transition-colors duration-300 hover:border-amber/60 hover:bg-amber-soft hover:text-ink"
              >
                {p}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Process() {
  const reduce = useSafeReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  // amber line fills as the reader moves through the three steps
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.7", "end 0.75"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  // which step the filled line has reached — drives badge + card states
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setReached(Math.min(steps.length - 1, Math.floor(v * steps.length + 0.15)));
  });

  // hovering a card lights up its badge too
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col items-start gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="eyebrow">How it works</span>
            <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl">
              A three-step path from{" "}
              <span className="text-amber">first contact</span> to offer letter.
            </h2>
          </motion.div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
            className="max-w-xs text-muted"
          >
            Candidate-forward, employer-supported — the full journey, at your own pace.
          </motion.p>
        </div>

        {/* Vertical timeline — the amber line fills with scroll and lights
            each numbered badge as it passes. */}
        <div ref={timelineRef} className="relative">
          <div
            aria-hidden
            className="absolute bottom-8 left-7 top-8 w-px bg-hairline md:left-8"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: reduce ? 1 : lineScale }}
            className="absolute bottom-8 left-7 top-8 w-px origin-top bg-gradient-to-b from-amber via-amber to-amber/40 md:left-8"
          />

          <div className="space-y-6 md:space-y-8">
            {steps.map((step, i) => {
              const isReached = i <= reached;
              const isCurrent = i === reached;
              const isHovered = hovered === i;

              return (
                <div
                  key={step.id}
                  className="relative grid grid-cols-[3.5rem_1fr] gap-5 md:grid-cols-[4rem_1fr] md:gap-8"
                >
                  {/* numbered badge — lights when the line reaches it or its card is hovered */}
                  <div className="relative z-10 flex justify-center">
                    <motion.div
                      initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                      whileInView={{ scale: isHovered && !reduce ? 1.12 : 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className={`relative flex h-14 w-14 items-center justify-center rounded-full transition-colors duration-500 md:h-16 md:w-16 ${
                        isReached || isHovered
                          ? "bg-amber text-ink shadow-glow"
                          : "border border-hairline bg-white text-ink/40"
                      }`}
                    >
                      {(isCurrent || isHovered) && !reduce && (
                        <motion.span
                          aria-hidden
                          className="absolute inset-0 rounded-full border-2 border-amber"
                          animate={{ scale: [1, 1.45], opacity: [0.55, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                        />
                      )}
                      <span className="mono text-sm font-bold">{step.id}</span>
                    </motion.div>
                  </div>

                  <StepCard
                    step={step}
                    isCurrent={isCurrent}
                    reduced={!!reduce}
                    onHover={(h) => setHovered(h ? i : null)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
