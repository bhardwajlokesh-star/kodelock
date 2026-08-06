"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { Linkedin } from "lucide-react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

// Leadership first, then the recruiting desk.
const members = [
  {
    name: "Krishna B",
    role: "Founder & CEO",
    img: "/Images/team/krishna-b.png",
    linkedin: "https://www.linkedin.com/in/krishna-b-2668a9387/",
  },
  {
    name: "Gopal Prasad Rao",
    role: "Co-founder",
    img: "/Images/team/gopal-prasad-rao.png",
    linkedin: "https://www.linkedin.com/in/gopal-prasad-rao-15809b200/",
  },
  {
    name: "Harsh Bhatt",
    role: "Managing Director",
    img: "/Images/team/harsh-bhatt.png",
    linkedin: "https://www.linkedin.com/in/harsh-bhatt-bb40861b3/",
  },
  {
    name: "Sakshi Swami",
    role: "Career Advisor",
    img: "/Images/team/sakshi-swami.jpeg",
    linkedin: "https://www.linkedin.com/in/sakshi-swami-b0295b235/",
  },
  {
    name: "Kunjan Bhatt",
    role: "Senior Recruiter",
    img: "/Images/team/kunjan-bhatt.png",
    linkedin: "https://www.linkedin.com/in/kunjan-bhatt-0479761b1/",
  },
  {
    name: "Kunal Sharma",
    role: "Bench Sales Recruiter",
    img: "/Images/team/kunal-sharma.png",
    linkedin: "https://www.linkedin.com/in/kunal-sharma-a71139223/",
  },
  {
    name: "Vaibhav Kumar",
    role: "Bench Sales Recruiter",
    img: "/Images/team/vaibhav-kumar.png",
    linkedin: "https://www.linkedin.com/in/vaibhav-kumar-1ba3b7325/",
  },
  {
    name: "Sumit Rajput",
    role: "Bench Sales Recruiter",
    img: "/Images/team/sumit-rajput.png",
    linkedin: "https://www.linkedin.com/in/sumitrajputmehcanicalenginner/",
  },
];

// rendered twice so a 50% translate wraps seamlessly
const run = [...members, ...members];

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return min + ((((v - min) % range) + range) % range);
};

const IDLE_SPEED = 1.6; // %/s drift when the page is still
const MAX_BOOST = 14; // extra %/s at full scroll speed

function MemberCard({ m }: { m: (typeof members)[number] }) {
  return (
    <div className="group w-[240px] shrink-0 sm:w-[270px]">
      {/* Fixed 4:5 frame — the source photos are a mix of portrait, square and
          landscape, so every card has to crop to the same shape to line up.
          Anchored to the top so headroom is trimmed, never the face. */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-hairline bg-slate-100 shadow-soft transition-shadow duration-500 group-hover:shadow-raised">
        <Image
          src={m.img}
          alt={`${m.name} — ${m.role}`}
          fill
          sizes="(max-width: 640px) 240px, 270px"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent p-4 pt-10 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <a
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${m.name} on LinkedIn`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber text-ink transition-transform duration-300 hover:scale-110"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
      <h3 className="mt-4 text-lg font-bold tracking-[-0.01em] text-ink">{m.name}</h3>
      <p className="mt-0.5 text-sm text-muted">{m.role}</p>
      <span className="mt-2 block h-[2px] w-0 bg-amber transition-all duration-500 group-hover:w-10" />
    </div>
  );
}

/* Team strip doubles as a scroll-reactive carousel: it drifts on its own,
   and page scroll steers it — scroll down pushes the row right, scroll up
   pulls it left, faster scrolling moves it faster. */
export default function Team() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 500,
    mass: 0.1,
  });

  // +1 = rightward (scroll down / default), -1 = leftward (scroll up)
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const raw = scrollVelocity.get();
    if (raw > 2) direction.current = 1;
    else if (raw < -2) direction.current = -1;

    const boost = Math.min(Math.abs(smoothVelocity.get()) / 70, MAX_BOOST);
    baseX.set(baseX.get() + direction.current * (IDLE_SPEED + boost) * (delta / 1000));
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-team-head]",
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
        "[data-team-strip]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-team-strip]", start: "top 93%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="team" className="relative overflow-hidden py-24 md:py-32">
      <div className="container-x">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <span data-team-head className="eyebrow">
            The people
          </span>
          <h2
            data-team-head
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Meet the team behind{" "}
            <span className="text-amber">every offer letter.</span>
          </h2>
          <p data-team-head className="mx-auto mt-5 max-w-xl text-lg text-muted">
            The leadership, advisors, and recruiting desk behind every Kodelock
            placement.
          </p>
        </div>
      </div>

      {/* full-bleed strip; page scroll steers its direction and speed */}
      <div
        data-team-strip
        className={`edge-mask ${reduce ? "no-scrollbar overflow-x-auto" : "overflow-hidden"}`}
      >
        <motion.div
          style={reduce ? undefined : { x }}
          className="flex w-max gap-6 px-6 md:gap-8"
        >
          {run.map((m, i) => (
            <MemberCard key={`${m.name}-${i}`} m={m} />
          ))}
        </motion.div>
      </div>

      <p className="mono mt-10 text-center text-[11px] uppercase tracking-[0.2em] text-ink/40">
        Scroll to steer · hover to meet
      </p>
    </section>
  );
}
