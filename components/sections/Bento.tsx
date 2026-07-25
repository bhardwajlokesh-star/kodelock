"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  MessagesSquare,
  Compass,
  BarChart3,
  Handshake,
  ArrowUpRight,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import { staggerParent, scaleIn } from "@/lib/motion";

type Service = {
  icon: typeof FileText;
  title: string;
  body: string;
  span: string;
  highlight?: boolean;
  tag?: string;
};

const services: Service[] = [
  {
    icon: Compass,
    title: "Personalized career coaching & planning",
    body: "One-to-one guidance that maps your strengths to the right U.S. roles — with a plan for the next step, not just the next job.",
    span: "lg:col-span-2 lg:row-span-2",
    highlight: true,
    tag: "Most requested",
  },
  {
    icon: FileText,
    title: "Résumé refinement & rebranding",
    body: "Reposition your experience so it reads like the hire teams are already looking for.",
    span: "lg:col-span-2",
  },
  {
    icon: MessagesSquare,
    title: "Interview preparation",
    body: "Mock rounds, technical drills, and story-crafting until you're offer-ready.",
    span: "lg:col-span-1",
  },
  {
    icon: BarChart3,
    title: "Market research & analysis",
    body: "Real signal on roles, comp, and demand.",
    span: "lg:col-span-1",
  },
  {
    icon: Handshake,
    title: "Offer negotiation & onboarding",
    body: "We help you weigh offers, negotiate compensation, and land smoothly into your new role.",
    span: "lg:col-span-2",
  },
];

export default function Bento() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl">
              Everything it takes to{" "}
              <span className="text-amber">move a career forward.</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-ink"
          >
            Explore all services
            <ArrowUpRight className="h-4 w-4 text-amber transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <motion.div
          variants={staggerParent(0.09)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.title} variants={scaleIn} className={s.span}>
                <TiltCard
                  strength={6}
                  className={`group h-full overflow-hidden rounded-3xl border p-7 transition-shadow duration-300 ${
                    s.highlight
                      ? "border-amber/30 bg-amber-soft/60 shadow-soft hover:shadow-glow"
                      : "border-hairline bg-white shadow-soft hover:shadow-card"
                  }`}
                >
                  <div className="flex h-full flex-col" style={{ transform: "translateZ(28px)" }}>
                    {s.tag && (
                      <span className="mono mb-4 inline-flex w-fit items-center rounded-full bg-ink px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-cream">
                        {s.tag}
                      </span>
                    )}
                    <div
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${
                        s.highlight ? "bg-amber text-ink" : "bg-amber-soft text-amber"
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </div>

                    <h3
                      className={`font-bold tracking-[-0.01em] text-ink ${
                        s.highlight ? "text-2xl md:text-[1.7rem]" : "text-lg"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={`mt-2 leading-relaxed text-muted ${
                        s.highlight ? "max-w-md text-base" : "text-sm"
                      }`}
                    >
                      {s.body}
                    </p>

                    <div className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-ink/70 transition-colors group-hover:text-amber">
                      Learn more
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2.4}
                      />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
