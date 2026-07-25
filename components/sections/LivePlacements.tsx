"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  Wallet,
  Briefcase,
  BadgeCheck,
  Sparkles,
} from "lucide-react";
import { EASE, fadeUp, blurFadeUp, staggerParent } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

type Placement = {
  name: string;
  role: string;
  status: string;
  offer: string;
  perk?: string; // sign-on bonus / visa sponsorship, when part of the offer
  location?: string; // only where we can state it
  company: string; // display name in the brand panel
  logo: string; // slug in /Images/companies/logos, or an absolute path
  tint: string; // brand accent used for the panel glow
};

const placements: Placement[] = [
  {
    name: "Vikram Kanjani",
    role: "Cloud DevOps Engineer",
    status: "Placed at Google",
    offer: "$210K",
    perk: "$10K sign-on bonus",
    company: "Google",
    logo: "/Images/companies/logos/google.png",
    tint: "#4285f4",
  },
  {
    name: "Haider Parvez",
    role: "Supply Chain Analyst",
    status: "Placed at TriMark",
    offer: "$250K",
    company: "TriMark",
    logo: "/Images/companies/logos/trimark.svg",
    tint: "#c8102e",
  },
  {
    name: "Sireesha Thota",
    role: "Software Engineer",
    status: "Placed at Amazon",
    offer: "$180K",
    perk: "Visa sponsorship",
    company: "Amazon",
    logo: "/Images/companies/logos/amazon.png",
    tint: "#ff9900",
  },
  {
    name: "Nandani Yelmela",
    role: "Financial Analyst",
    status: "Placed at State Street",
    offer: "$172K",
    perk: "$15K sign-on bonus",
    company: "State Street",
    logo: "/Images/companies/logos/state-street.svg",
    tint: "#00306b",
  },
  {
    name: "Jemish Ahir",
    role: "Supply Chain Specialist",
    status: "Placed at Breg",
    offer: "$160K",
    perk: "Visa sponsorship",
    company: "Breg",
    logo: "/Images/companies/logos/breg.png",
    tint: "#0072ce",
  },
  {
    name: "Narasinga Lokesh Cherukuri",
    role: "Cloud Engineer",
    status: "Placed at Unlock Health",
    offer: "$160K",
    perk: "Visa sponsorship",
    company: "Unlock Health",
    logo: "/Images/companies/logos/unlock-health.png",
    tint: "#00a3ad",
  },
  {
    name: "Laxmi Kumar Rachamalla",
    role: "Senior Financial Analyst",
    status: "Placed at Humana",
    offer: "$150K",
    perk: "Visa sponsorship",
    company: "Humana",
    logo: "/Images/companies/logos/humana.png",
    tint: "#78be20",
  },
  {
    name: "Shyamsundar Yathirajam",
    role: "Data Scientist",
    status: "Placed at Intuit",
    offer: "$140K",
    company: "Intuit",
    logo: "/Images/companies/logos/intuit.svg",
    tint: "#365ebf",
  },
  {
    name: "Shubham Sharma",
    role: "Software Engineer",
    status: "Received offer letter from Amazon",
    offer: "$130K",
    perk: "Visa sponsorship",
    company: "Amazon",
    logo: "/Images/companies/logos/amazon.png",
    tint: "#ff9900",
  },
  {
    name: "Jahnavi Gupta",
    role: "Software Engineer",
    status: "Placed at Infosys",
    offer: "$98K",
    perk: "Visa sponsorship",
    company: "Infosys",
    logo: "/Images/companies/logos/infosys.png",
    tint: "#007cc3",
  },
  {
    name: "Aarav Menon",
    role: "Senior Frontend Engineer",
    status: "Received offer letter from Google",
    location: "California",
    offer: "$168k",
    company: "Google",
    logo: "/Images/companies/_google.png",
    tint: "#4285f4",
  },
  {
    name: "Priya Sharma",
    role: "Data Engineer",
    status: "Final round scheduled at Amazon",
    location: "Washington",
    offer: "Negotiation",
    company: "Amazon",
    logo: "/Images/companies/logos/amazon.png",
    tint: "#ff9900",
  },
  {
    name: "Rohan Iyer",
    role: "Cloud Solutions Engineer",
    status: "Signed offer with Microsoft",
    location: "Texas",
    offer: "$152k",
    company: "Microsoft",
    logo: "/Images/companies/logos/microsoft.png",
    tint: "#00a4ef",
  },
  {
    name: "Sneha Patil",
    role: "iOS Engineer",
    status: "Offer accepted at Apple",
    location: "California",
    offer: "$181k",
    company: "Apple",
    logo: "/Images/companies/logos/apple.png",
    tint: "#8e8e93",
  },
  {
    name: "Neha Kapoor",
    role: "Product Analyst",
    status: "Onsite loop cleared at PayPal",
    location: "New York",
    offer: "$139k",
    company: "PayPal",
    logo: "/Images/companies/logos/paypal.png",
    tint: "#003087",
  },
  {
    name: "Karthik Reddy",
    role: "Risk Analyst",
    status: "Team match in progress at Goldman Sachs",
    location: "New Jersey",
    offer: "$174k",
    company: "Goldman Sachs",
    logo: "/Images/companies/logos/goldman-sachs.png",
    tint: "#7399c6",
  },
  {
    name: "Aditi Rao",
    role: "Data Scientist",
    status: "Received offer from Netflix",
    location: "California",
    offer: "$196k",
    company: "Netflix",
    logo: "/Images/companies/logos/netflix.png",
    tint: "#e50914",
  },
  {
    name: "Manish Gupta",
    role: "Supply Chain Analyst",
    status: "Background check cleared at Walmart",
    location: "Arkansas",
    offer: "$128k",
    company: "Walmart",
    logo: "/Images/companies/logos/walmart.png",
    tint: "#0071ce",
  },
];

/* Brand mark: real icon + company name, so brands of any logo size read
   consistently across the panel. */
function BrandLogo({ p }: { p: Placement }) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src={p.logo}
        alt=""
        width={144}
        height={144}
        unoptimized
        className="h-12 w-12 object-contain"
      />
      <span className="whitespace-nowrap text-[26px] font-bold leading-none tracking-tight text-ink/80">
        {p.company}
      </span>
    </div>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-red-600">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
      </span>
      Live
    </span>
  );
}

const chipPop: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

function Chip({ icon: Icon, label }: { icon: typeof MapPin; label: string }) {
  return (
    <motion.span
      variants={chipPop}
      whileHover={{ y: -3, scale: 1.05, transition: { type: "spring", stiffness: 320, damping: 16 } }}
      className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 py-2 text-sm font-medium text-ink/80 transition-colors hover:border-amber/60 hover:bg-amber-soft"
    >
      <Icon className="h-4 w-4 text-ink/45" strokeWidth={2} />
      {label}
    </motion.span>
  );
}

// Whole-card entrance: the card fades up, then its inner blocks cascade.
const cardV: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

function PlacementCard({ p, reduced }: { p: Placement; reduced: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // cursor-driven 3D tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springRX = useSpring(rx, { stiffness: 180, damping: 20 });
  const springRY = useSpring(ry, { stiffness: 180, damping: 20 });

  // amber spotlight that follows the cursor across the card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${mx}px ${my}px, rgba(239,162,61,0.12), transparent 72%)`;

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    mx.set(px);
    my.set(py);
    rx.set((py / r.height - 0.5) * -6);
    ry.set((px / r.width - 0.5) * 6);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      ref={ref}
      data-card
      variants={cardV}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileHover={reduced ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
      className="group relative w-[86vw] max-w-[380px] shrink-0 snap-start overflow-hidden rounded-3xl border border-hairline bg-[#f1ede6] p-5 shadow-card transition-[border-color,box-shadow] duration-500 hover:border-amber/50 hover:shadow-raised sm:w-[360px]"
    >
      {/* 3D tilt lives on its own layer — putting rotateX/rotateY/preserve-3d
          on the same element as overflow-hidden breaks the clip in Chrome
          and Safari, letting the spotlight/panel bleed past the corners. */}
      <motion.div
        style={
          reduced
            ? undefined
            : {
                rotateX: springRX,
                rotateY: springRY,
                transformPerspective: 1200,
                transformStyle: "preserve-3d",
              }
        }
      >
        {/* cursor-following amber spotlight */}
        {!reduced && (
          <motion.div
            aria-hidden
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        <div className="relative z-10" style={reduced ? undefined : { transform: "translateZ(26px)" }}>
          <motion.div variants={fadeUp} className="flex items-center justify-between">
            <LiveBadge />
            <span className="text-[13px] text-ink/45">Recently Updated</span>
          </motion.div>

          {/* Two lines are always reserved for the name so cards with long
              names keep the same height as the rest of the rail. */}
          <motion.h3
            variants={blurFadeUp}
            className="mt-6 line-clamp-2 min-h-[2.2em] text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-ink"
          >
            {p.name}
          </motion.h3>
          <motion.p
            variants={fadeUp}
            className="mt-2 flex items-center gap-1.5 text-[15px] font-semibold text-ink/85"
          >
            <Briefcase className="h-4 w-4 shrink-0 text-amber" strokeWidth={2.2} />
            <span className="min-w-0 truncate">{p.role}</span>
          </motion.p>
          <motion.p variants={fadeUp} className="mt-1 text-sm text-ink/55">
            {p.status}
          </motion.p>

          <motion.div variants={staggerParent(0.08)} className="mt-5 flex flex-wrap gap-2.5">
            <Chip icon={Wallet} label={p.offer} />
            {p.perk && (
              <Chip
                icon={p.perk.includes("sponsorship") ? BadgeCheck : Sparkles}
                label={p.perk}
              />
            )}
            {p.location && <Chip icon={MapPin} label={p.location} />}
          </motion.div>
        </div>

        {/* Brand panel — real logo on a light surface with a pulsing brand glow,
            a sheen that sweeps on hover, and a gentle float on the mark. */}
        <motion.div
          variants={fadeUp}
          className="relative z-10 mt-5 flex h-52 flex-col justify-end overflow-hidden rounded-2xl border border-hairline bg-gradient-to-br from-white to-slate-50 p-4"
        >
          {!reduced && (
            <motion.span
              aria-hidden
              className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{ backgroundColor: p.tint }}
              initial={{ opacity: 0.12, scale: 0.9 }}
              animate={{ opacity: [0.12, 0.24, 0.12], scale: [0.9, 1.08, 0.9] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* sheen sweep */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-ink/[0.07] to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />

          {/* floating logo */}
          <div className="pointer-events-none absolute inset-x-0 top-0 bottom-16 flex items-center justify-center">
            <motion.div
              className="transition-transform duration-500 group-hover:scale-[1.06]"
              animate={reduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <BrandLogo p={p} />
            </motion.div>
          </div>

          <button
            type="button"
            className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-transform duration-300 hover:translate-x-0.5"
          >
            View More
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45">
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

export default function LivePlacements() {
  const reduce = useSafeReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const paused = useRef(false);

  const step = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }, []);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  // Gentle autoplay — advances every few seconds, loops back at the end,
  // pauses while hovered and when the visitor prefers reduced motion.
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el || paused.current) return;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        step(1);
      }
    }, 3800);
    return () => clearInterval(id);
  }, [reduce, step]);

  return (
    <section id="placements" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="eyebrow">Live from the pipeline</span>
            <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl">
              Live placement updates of{" "}
              <span className="text-amber">our candidates</span>
            </h2>
          </motion.div>

          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => step(-1)}
              disabled={!canPrev}
              className="grid h-12 w-12 place-items-center rounded-full border border-hairline bg-white text-ink transition-all hover:border-amber/60 hover:bg-amber-soft disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => step(1)}
              disabled={!canNext}
              className="grid h-12 w-12 place-items-center rounded-full border border-hairline bg-white text-ink transition-all hover:border-amber/60 hover:bg-amber-soft disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <motion.div
          ref={trackRef}
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          variants={staggerParent(0.1, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch]"
        >
          {placements.map((p) => (
            <PlacementCard key={p.name} p={p} reduced={!!reduce} />
          ))}
          {/* trailing spacer so the last card can snap fully into view */}
          <div aria-hidden className="w-px shrink-0" />
        </motion.div>
      </div>
    </section>
  );
}
