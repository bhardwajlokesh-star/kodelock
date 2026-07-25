"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

// Companies our candidates were placed at. Icon marks live in
// /Images/companies/logos (file name incl. extension); each chip pairs the
// mark with the name so brands of any logo size read consistently.
const companies = [
  { name: "Netflix", logo: "netflix.png" },
  { name: "Google", logo: "google.png" },
  { name: "Amazon", logo: "amazon.png" },
  { name: "Apple", logo: "apple.png" },
  { name: "Meta", logo: "meta.png" },
  { name: "TikTok", logo: "tiktok.png" },
  { name: "PayPal", logo: "paypal.png" },
  { name: "Microsoft", logo: "microsoft.png" },
  { name: "Intuit", logo: "intuit.svg" },
  { name: "State Street", logo: "state-street.svg" },
  { name: "Accenture", logo: "accenture.png" },
  { name: "Breg", logo: "breg.png" },
  { name: "Tiger Analytics", logo: "tiger-analytics.png" },
  { name: "Humana", logo: "humana.png" },
  { name: "Goldman Sachs", logo: "goldman-sachs.png" },
  { name: "Infosys", logo: "infosys.png" },
  { name: "TCS", logo: "tcs.png" },
  { name: "TriMark", logo: "trimark.svg" },
  { name: "Walmart", logo: "walmart.png" },
  { name: "WEX", logo: "wex.png" },
  { name: "Vital Edge Technologies", logo: "vital-edge.png" },
  { name: "Unlock Health", logo: "unlock-health.png" },
  { name: "Sallie Mae", logo: "sallie-mae.png" },
];

// the whole run is rendered twice so a -50% translate wraps seamlessly
const run = companies;

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return min + ((((v - min) % range) + range) % range);
};

const IDLE_SPEED = 2.6; // %/s drift when not scrolling
const MAX_BOOST = 18; // extra %/s at full scroll speed

export default function Marquee() {
  const reduce = useReducedMotion();

  // baseX in % of the track's own width, wrapped over one run (-50..0)
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  // smoothed magnitude for the speed boost; direction flips off the RAW
  // velocity so it reverses the instant the scroll direction changes
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 500,
    mass: 0.1,
  });

  // -1 = right-to-left (scroll down / default), 1 = left-to-right (scroll up)
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const raw = scrollVelocity.get();
    if (raw > 2) direction.current = -1;
    else if (raw < -2) direction.current = 1;

    const boost = Math.min(Math.abs(smoothVelocity.get()) / 60, MAX_BOOST);
    const moveBy = direction.current * (IDLE_SPEED + boost) * (delta / 1000);
    baseX.set(wrap(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <section className="border-y border-hairline bg-cream/60 py-10">
      <div className="container-x">
        <p className="mono mb-8 text-center text-[11px] uppercase tracking-[0.22em] text-slate-500">
          Talent placed at leading U.S. companies
        </p>
      </div>

      <div className="edge-mask relative overflow-hidden">
        <motion.div style={{ x }} className="flex w-max will-change-transform">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-4 pr-4">
              {run.map((c, i) => (
                <span
                  key={`${c.name}-${i}`}
                  className="flex shrink-0 items-center gap-3 rounded-full border border-hairline bg-white px-6 py-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-amber/50 hover:shadow-card"
                >
                  <Image
                    src={`/Images/companies/logos/${c.logo}`}
                    alt=""
                    width={64}
                    height={64}
                    unoptimized
                    className="h-7 w-7 object-contain"
                  />
                  <span className="whitespace-nowrap text-base font-bold tracking-tight text-ink/85">
                    {c.name}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
