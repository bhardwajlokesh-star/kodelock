"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
} from "framer-motion";
import { Star } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedText from "@/components/ui/AnimatedText";
import Constellation from "@/components/ui/Constellation";
import { HERO_INTRO_DELAY_SECONDS } from "@/lib/intro";
import { EASE } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const roleTracks = [
  {
    label: "Frontend",
    metric: "12 active matches",
    candidate: {
      initials: "AK",
      name: "Aarav K.",
      role: "Senior Frontend Engineer",
      skills: ["React", "TypeScript", "Next.js", "AWS"],
      match: "98%",
    },
  },
  {
    label: "Data",
    metric: "9 role shortlists",
    candidate: {
      initials: "MR",
      name: "Maya R.",
      role: "Data Analyst",
      skills: ["SQL", "Python", "Power BI", "ETL"],
      match: "94%",
    },
  },
  {
    label: "Cloud",
    metric: "15 hiring signals",
    candidate: {
      initials: "JS",
      name: "Jay S.",
      role: "Cloud Engineer",
      skills: ["AWS", "Terraform", "Docker", "CI/CD"],
      match: "96%",
    },
  },
  {
    label: "Cybersecurity",
    metric: "11 security openings",
    candidate: {
      initials: "IV",
      name: "Ishaan V.",
      role: "Cybersecurity Analyst",
      skills: ["SIEM", "Splunk", "IAM", "Threat Intel"],
      match: "95%",
    },
  },
  {
    label: "SAP",
    metric: "8 SAP mandates",
    candidate: {
      initials: "NP",
      name: "Neel P.",
      role: "SAP Analyst",
      skills: ["S/4HANA", "SAP FICO", "ABAP", "MM"],
      match: "93%",
    },
  },
  {
    label: "Bio-Medical",
    metric: "7 device-maker roles",
    candidate: {
      initials: "RD",
      name: "Riya D.",
      role: "Bio-Medical Engineer",
      skills: ["ISO 13485", "21 CFR", "Device QA", "R&D"],
      match: "92%",
    },
  },
  {
    label: "Electrical",
    metric: "10 hardware openings",
    candidate: {
      initials: "AT",
      name: "Arjun T.",
      role: "Electrical Engineer",
      skills: ["Power Systems", "PLC", "AutoCAD", "MATLAB"],
      match: "94%",
    },
  },
  {
    label: "Mining",
    metric: "5 site openings",
    candidate: {
      initials: "DR",
      name: "Devansh R.",
      role: "Mining Engineer",
      skills: ["Geotech", "Surpac", "Blast Design", "HSE"],
      match: "91%",
    },
  },
  {
    label: "Automobile",
    metric: "6 OEM shortlists",
    candidate: {
      initials: "SM",
      name: "Sahil M.",
      role: "Automobile Engineer",
      skills: ["CATIA", "GD&T", "Powertrain", "ANSYS"],
      match: "93%",
    },
  },
  {
    label: "Aerospace",
    metric: "9 program matches",
    candidate: {
      initials: "TN",
      name: "Tara N.",
      role: "Aerospace Engineer",
      skills: ["CFD", "Siemens NX", "AS9100", "Avionics"],
      match: "96%",
    },
  },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const reduce = useSafeReducedMotion();
  const [activeTrack, setActiveTrack] = useState(roleTracks[0]);
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    if (reduce) {
      setIntroReady(true);
      return;
    }

    const timer = window.setTimeout(
      () => setIntroReady(true),
      HERO_INTRO_DELAY_SECONDS * 1000,
    );

    return () => window.clearTimeout(timer);
  }, [reduce]);

  // Normalized pointer position (-0.5 .. 0.5), spring-smoothed.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });

  // background orb parallax
  const orbAX = useTransform(smx, [-0.5, 0.5], [-40, 40]);
  const orbAY = useTransform(smy, [-0.5, 0.5], [-30, 30]);
  const orbBX = useTransform(smx, [-0.5, 0.5], [30, -30]);
  const orbBY = useTransform(smy, [-0.5, 0.5], [24, -24]);

  // cursor spotlight
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);
  const spot = useMotionTemplate`radial-gradient(600px circle at ${spotX}% ${spotY}%, rgba(239,162,61,0.14), transparent 55%)`;

  // gentle scroll parallax as the hero leaves the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // rAF-throttled pointer handler
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const rx = (clientX - rect.left) / rect.width;
      const ry = (clientY - rect.top) / rect.height;
      mx.set(rx - 0.5);
      my.set(ry - 0.5);
      spotX.set(rx * 100);
      spotY.set(ry * 100);
    });
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMove}
      className="relative min-h-screen overflow-hidden pb-24 pt-32 md:pb-28 md:pt-40"
    >
      {/* ---- local video background + warm interaction layers ---- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {!reduce ? (
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            poster="/Images/hero/hero.jpg"
            onEnded={(event) => {
              event.currentTarget.pause();
            }}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/Images/herosection-optimized.webm" type="video/webm" />
            <source src="/Images/herosection-optimized.mp4" type="video/mp4" />
          </video>
        ) : (
          <Image
            src="/Images/hero/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <motion.div
          initial={reduce ? false : { opacity: 0.18 }}
          animate={{ opacity: introReady ? 0.72 : 0.18 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute inset-0 bg-cream"
        />
        <motion.div
          initial={reduce ? false : { opacity: 0.12 }}
          animate={{ opacity: introReady ? 1 : 0.12 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute inset-0 bg-gradient-to-r from-cream via-cream/82 to-cream/45"
        />
        <motion.div
          initial={reduce ? false : { opacity: 0.2 }}
          animate={{ opacity: introReady ? 1 : 0.2 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute inset-0 bg-gradient-to-b from-cream/82 via-cream/40 to-[#f4efe7]"
        />
        <div className="absolute left-1/2 top-[-8%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.86),rgba(248,245,241,0))] blur-2xl animate-aurora-drift" />
        <motion.div
          style={{ x: orbAX, y: orbAY }}
          className="absolute left-[6%] top-[26%] h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.24),transparent)] blur-3xl"
        />
        <motion.div
          style={{ x: orbBX, y: orbBY }}
          className="absolute right-[8%] top-[8%] h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.78),transparent)] blur-3xl"
        />
        <motion.div style={{ background: spot }} className="absolute inset-0" />
        <div className="absolute inset-0 opacity-[0.44] [background-image:linear-gradient(var(--slate-200)_1px,transparent_1px),linear-gradient(90deg,var(--slate-200)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      </div>

      {introReady && (
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        {/* ---- copy column ---- */}
        <motion.div style={{ y: copyY, opacity: fade }} className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-white/70 px-4 py-1.5 shadow-soft backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            <span className="eyebrow !text-ink/70">IT Placement · U.S. Tech Roles</span>
          </motion.div>

          <AnimatedText
            as="h1"
            text="Land the {U.S.} {tech} {role} you've been working toward."
            className="text-balance text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.1rem]"
            stagger={0.055}
            delay={0.3}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
            className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-ink/80"
          >
            Kodelock connects vetted professionals with leading U.S. companies —
            from sourcing to signed offer.
          </motion.p>

          {/* Fuller positioning statement — the lead paragraph stays short and
              punchy, this carries the detail for readers who want it. */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.78 }}
            className="mt-4 max-w-xl leading-relaxed text-muted"
          >
            Step into the U.S. tech market with a team that does placements for
            a living. We read your profile honestly, match it against the roles
            that are hiring and sponsoring right now, and close the gaps before
            you apply — whether you&apos;re starting out or aiming higher. From
            the first consultation to the signed offer, you get one team that
            stays with the process.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.9 }}
            className="mt-7 w-full max-w-xl rounded-3xl border border-white/70 bg-white/64 p-4 shadow-soft backdrop-blur-xl"
          >
            {/* Stacked on phones so the role name gets the full width — beside
                the match badge it truncated to "Senior Frontend Engi…". */}
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <div className="order-2 min-w-0 sm:order-1">
                <p className="mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  Explore role tracks
                </p>
                <p className="mt-1 text-sm font-semibold text-ink sm:truncate">
                  {activeTrack.candidate.role}
                </p>
              </div>
              <span className="order-1 shrink-0 rounded-full bg-amber-soft px-3 py-1 text-xs font-semibold text-ink sm:order-2">
                {activeTrack.candidate.match} profile match
              </span>
            </div>

            {/* Ten tracks, so the pills stay compact and wrap into a tidy
                block instead of fighting the label for one row. */}
            <div
              role="group"
              aria-label="Role tracks"
              className="mt-3.5 flex flex-wrap gap-1.5"
            >
              {roleTracks.map((track) => {
                const selected = track.label === activeTrack.label;

                return (
                  <button
                    key={track.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTrack(track)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-300 ${
                      selected
                        ? "bg-ink text-cream shadow-raised"
                        : "bg-white/70 text-ink/70 hover:bg-amber-soft hover:text-ink"
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              <span className="rounded-full bg-white/70 px-3 py-1">
                {activeTrack.metric}
              </span>
              <span className="rounded-full bg-white/70 px-3 py-1">
                Live employer fit
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 150, damping: 15, delay: 0.98 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#contact" variant="primary">
              Find your next role
            </MagneticButton>
            <MagneticButton href="#services" variant="ghost" withArrow={false}>
              How it works
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.12 }}
            className="mono mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600"
          >
            <span>
              <span className="font-bold text-ink">98%</span> placed
            </span>
            <span className="text-slate-300">·</span>
            <span>
              <span className="font-bold text-ink">100+</span> offers
            </span>
            <span className="text-slate-300">·</span>
            <span className="inline-flex items-center gap-1">
              <span className="font-bold text-ink">4.9</span>
              <Star className="h-3.5 w-3.5 fill-amber text-amber" />
            </span>
          </motion.div>
        </motion.div>

        {/* ---- constellation scene ----
             Hidden below sm: the scene is a fixed-size hub-and-spoke layout,
             and squeezed into ~342px the logo tiles clip off the right edge
             and the candidate card truncates its own name and role. The copy
             column carries the hero on phones instead. Unchanged from sm up. */}
        <motion.div style={{ y: sceneY }} className="relative hidden sm:block">
          <Constellation mvX={smx} mvY={smy} reduced={!!reduce} candidate={activeTrack.candidate} />
        </motion.div>
      </div>
      )}
    </section>
  );
}
