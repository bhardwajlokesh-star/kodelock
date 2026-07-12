"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { CheckCircle2, Building2 } from "lucide-react";
import { EASE } from "@/lib/motion";

/* ------------------------------------------------------------------ *
 * "Live Match" hub-and-spoke scene.
 * The candidate card is the hub (left). Big company logo tiles are the
 * spokes (right). An amber beam re-targets a new company every ~4s and
 * the card's "Matched to" updates in sync.
 * Coordinates are in a 0..100 space so SVG units == HTML % positions.
 * ------------------------------------------------------------------ */

const CANDIDATE = {
  initials: "AK",
  name: "Aarav K.",
  role: "Senior Frontend Engineer",
  skills: ["React", "TypeScript", "AWS", "Node.js"],
  match: "98%",
};

const COMPANIES = [
  { name: "Google", logo: "/Images/companies/_google.png", w: 3450, h: 3520 },
  { name: "Amazon", logo: "/Images/companies/_amazon.png", w: 3836, h: 1157 },
  { name: "Netflix", logo: "/Images/companies/_netflix.png", w: 3840, h: 3840 },
];

// hub sits just under the card's right edge; companies fan out on the right.
// COMP_POS = tile centers (HTML % positions). LINK_POINTS = where each
// connector visibly meets its tile — on the tile EDGE facing the hub, never
// under the tile. The Amazon link sits on its left edge: the straight middle
// line would otherwise be hidden under the card and the tile and read as
// "not connected".
const HUB = { x: 46.5, y: 50 };
const COMP_POS = [
  { x: 70, y: 14 }, // Google (top)
  { x: 76, y: 50 }, // Amazon (middle)
  { x: 70, y: 86 }, // Netflix (bottom)
];
const LINK_POINTS = [
  { x: 64.5, y: 22.5 }, // bottom edge of the Google tile
  { x: 60, y: 50 }, // left edge of the Amazon tile
  { x: 64.5, y: 77.5 }, // top edge of the Netflix tile
];

const spoke = (b: { x: number; y: number }) =>
  `M ${HUB.x} ${HUB.y} Q ${(HUB.x + b.x) / 2} ${HUB.y} ${b.x} ${b.y}`;

type Props = {
  mvX: MotionValue<number>;
  mvY: MotionValue<number>;
  reduced: boolean;
  candidate?: typeof CANDIDATE;
};

export default function Constellation({ mvX, mvY, reduced, candidate = CANDIDATE }: Props) {
  const [step, setStep] = useState(0);
  const [beamOn, setBeamOn] = useState(false);

  // hold the bright beam until the three intro lines finish drawing
  useEffect(() => {
    if (reduced) {
      setBeamOn(true);
      return;
    }
    const t = setTimeout(() => setBeamOn(true), 1900);
    return () => clearTimeout(t);
  }, [reduced]);

  useEffect(() => {
    if (reduced || !beamOn) return;
    const id = setInterval(() => setStep((s) => (s + 1) % COMPANIES.length), 2600);
    return () => clearInterval(id);
  }, [reduced, beamOn]);

  const comp = COMPANIES[step];
  const beam = spoke(LINK_POINTS[step]);

  // depth parallax — each layer a different rate; off when reduced
  const zero = useTransform(mvX, () => 0);
  // Beam lines and logo tiles MUST share one parallax so every spoke always
  // terminates exactly on its logo — otherwise the amber beam drifts off the tile.
  const tilesX = useTransform(mvX, [-0.5, 0.5], [-10, 10]);
  const tilesY = useTransform(mvY, [-0.5, 0.5], [-8, 8]);
  const cardX = useTransform(mvX, [-0.5, 0.5], [4, -4]);
  const cardY = useTransform(mvY, [-0.5, 0.5], [4, -4]);
  const cardRotY = useTransform(mvX, [-0.5, 0.5], [-8, 8]);
  const cardRotX = useTransform(mvY, [-0.5, 0.5], [6, -6]);

  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[540px]">
      {/* soft amber glow anchoring the scene */}
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.16),transparent)] blur-2xl" />

      {/* ---- spokes + active beam (SVG, z-10) ---- */}
      <motion.svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 z-10 h-full w-full overflow-visible"
        style={{ x: reduced ? zero : tilesX, y: reduced ? zero : tilesY }}
      >
        <defs>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#EFA23D" stopOpacity="0.6" />
            <stop offset="0.45" stopColor="#EFA23D" />
            <stop offset="1" stopColor="#D98A22" />
          </linearGradient>
          <filter id="beamGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>

        {/* always-visible hub-and-spoke connectors — drawn strictly one by
            one (Google → Amazon → Netflix), each ending on the visible edge
            of its tile with a connection dot */}
        {LINK_POINTS.map((p, i) => (
          <motion.path
            key={i}
            d={spoke(p)}
            fill="none"
            stroke="#EFA23D"
            strokeWidth="0.9"
            strokeOpacity="0.65"
            strokeLinecap="round"
            initial={reduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE, delay: 0.35 + i * 0.5 }}
          />
        ))}
        {LINK_POINTS.map((p, i) => (
          <motion.circle
            key={`dot-${i}`}
            cx={p.x}
            cy={p.y}
            r="0.8"
            fill="#EFA23D"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.25, delay: 0.75 + i * 0.5 }}
          />
        ))}

        {/* active amber beam — retargets Google → Amazon → Netflix in order;
            the old beam fades out fully before the next one draws */}
        <AnimatePresence mode="wait">
          {beamOn && (
          <motion.g
            key={step}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: "easeIn" } }}
          >
            <motion.path
              d={beam}
              fill="none"
              stroke="#EFA23D"
              strokeWidth="1.8"
              strokeOpacity="0.45"
              strokeLinecap="round"
              filter="url(#beamGlow)"
              initial={reduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, ease: EASE }}
            />
            <motion.path
              d={beam}
              fill="none"
              stroke="url(#beamGrad)"
              strokeWidth="0.9"
              strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: EASE }}
            />
            {!reduced && (
              <motion.circle
                cx={LINK_POINTS[step].x}
                cy={LINK_POINTS[step].y}
                r="1.4"
                fill="#EFA23D"
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: [0, 5], opacity: [0.7, 0] }}
                transition={{ duration: 1.1, delay: 0.55, ease: "easeOut" }}
                style={{ transformOrigin: `${LINK_POINTS[step].x}px ${LINK_POINTS[step].y}px` }}
              />
            )}
          </motion.g>
          )}
        </AnimatePresence>
      </motion.svg>

      {/* ---- company logo tiles (z-20) ---- */}
      <motion.div
        className="absolute inset-0 z-20"
        style={{ x: reduced ? zero : tilesX, y: reduced ? zero : tilesY }}
      >
        {COMPANIES.map((c, i) => {
          const p = COMP_POS[i];
          const matched = i === step;
          return (
            /* centering lives on a plain div — framer-motion overwrites the
               inline transform on motion elements, which silently deletes
               -translate-x/y-1/2 and shifts the tile off its anchor point */
            <div
              key={c.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.5, x: -10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: reduced ? 0 : 0.7 + i * 0.12, type: "spring", stiffness: 220, damping: 17 }}
            >
              <motion.div
                animate={reduced ? undefined : { y: [0, i % 2 ? -7 : 7, 0] }}
                transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.div
                  animate={{ scale: matched ? 1.08 : 1 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className={`flex h-[84px] w-[164px] items-center justify-center rounded-[26px] border bg-white px-6 shadow-card transition-all duration-500 ${
                    matched
                      ? "border-amber shadow-glow ring-4 ring-[#EFA23D]/25"
                      : "border-hairline"
                  }`}
                >
                  <Image
                    src={c.logo}
                    alt={c.name}
                    width={c.w}
                    height={c.h}
                    className={`h-12 w-auto max-w-[116px] object-contain transition-opacity duration-500 ${
                      matched ? "opacity-100" : "opacity-90"
                    }`}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* ---- candidate card = the hub (z-30) ----
           vertical centering stays on the plain wrapper: framer-motion
           replaces the inline transform and would delete -translate-y-1/2 */}
      <div className="absolute left-0 top-1/2 z-30 w-[48%] min-w-[228px] max-w-[268px] -translate-y-1/2">
      <motion.div
        style={{
          x: reduced ? zero : cardX,
          y: reduced ? zero : cardY,
          rotateX: reduced ? zero : cardRotX,
          rotateY: reduced ? zero : cardRotY,
          transformPerspective: 1000,
        }}
        initial={reduced ? false : { opacity: 0, scale: 0.9, x: -20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: reduced ? 0 : 0.9 }}
      >
        <div className="glass relative overflow-hidden rounded-[26px] p-5 shadow-[0_24px_60px_-20px_rgba(38,42,52,0.35)]">
          {!reduced && (
            <motion.div
              className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              initial={{ x: "-140%" }}
              animate={{ x: "140%" }}
              transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 4.2, delay: 2 }}
            />
          )}

          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <span className="eyebrow !text-slate-500">Live match</span>
              <motion.span
                initial={reduced ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: reduced ? 0 : 1.15, type: "spring", stiffness: 320, damping: 14 }}
                className="flex items-center gap-1.5 rounded-full bg-amber px-2.5 py-1 text-[11px] font-bold text-ink shadow-glow"
              >
                <span className="relative flex h-1.5 w-1.5">
                  {!reduced && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/50" />
                  )}
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
                </span>
                {candidate.match} match
              </motion.span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={candidate.role}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-ink to-slate-700 text-sm font-bold text-cream">
                    {candidate.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{candidate.name}</p>
                    <p className="truncate text-xs text-muted">{candidate.role}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {candidate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="mono rounded-md border border-hairline bg-white/70 px-2 py-0.5 text-[10px] text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="my-4 h-px bg-gradient-to-r from-transparent via-hairline to-transparent" />

            <div className="flex items-center gap-2 text-xs text-ink/80">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber" strokeWidth={2.6} />
              Screened &amp; interview-ready
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 text-xs text-muted">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={2} />
              <span className="shrink-0">Matched to</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={step}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="truncate font-semibold text-ink"
                >
                  → {comp.name}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
      </div>
    </div>
  );
}
