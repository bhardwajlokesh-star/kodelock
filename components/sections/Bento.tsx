"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  MessagesSquare,
  Compass,
  BarChart3,
  Handshake,
  ArrowUpRight,
  Plus,
  Check,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import { EASE, staggerParent, scaleIn } from "@/lib/motion";

type Step = { title: string; body: string };

type Service = {
  id: string;
  icon: typeof FileText;
  title: string;
  body: string;
  span: string;
  highlight?: boolean;
  tag?: string;
  /** Shown when the card's "Learn more" opens this service below the grid. */
  lead: string;
  steps: Step[];
  deliverable: string;
  href: string; // deeper detail on the services page
};

const services: Service[] = [
  {
    id: "coaching",
    icon: Compass,
    title: "Personalized career coaching & planning",
    body: "One-to-one guidance that maps your strengths to the right U.S. roles — with a plan for the next step, not just the next job.",
    span: "lg:col-span-2 lg:row-span-2",
    highlight: true,
    tag: "Most requested",
    lead: "Before anything else, we work out what you're actually aiming at — and whether the market agrees with you.",
    steps: [
      {
        title: "Profile deep-dive",
        body: "A working session on what you've done, what you're good at, and what you want next. Most of the value is in the parts of your background you've been underselling.",
      },
      {
        title: "Market reality check",
        body: "We test your target against what's genuinely hiring and sponsoring this quarter, and tell you plainly if there's a gap between the two.",
      },
      {
        title: "A 30-60-90 day plan",
        body: "What to learn, what to build as proof, and when to start applying — with a date next to every step instead of a vague order of operations.",
      },
    ],
    deliverable: "A written plan you can act on Monday morning.",
    href: "/services#strategic-planning",
  },
  {
    id: "resume",
    icon: FileText,
    title: "Résumé refinement & rebranding",
    body: "Reposition your experience so it reads like the hire teams are already looking for.",
    span: "lg:col-span-2",
    lead: "Your résumé stops being a history of where you've been and becomes an argument for the job you want next.",
    steps: [
      {
        title: "Audit against the target role",
        body: "We read your résumé the way a recruiter screening for that specific role does — six seconds, top third of page one — and mark exactly where it loses them.",
      },
      {
        title: "Rewrite around impact",
        body: "Every bullet becomes a result: what you did, what changed because of it, and what that change was measured in. Responsibilities out, outcomes in.",
      },
      {
        title: "Keyword and ATS pass",
        body: "Matched to the language real job descriptions use for your target title, so an automated filter doesn't drop you before a person ever reads it.",
      },
      {
        title: "LinkedIn and profile alignment",
        body: "Headline, summary and history rewritten to match — so every place a recruiter looks tells one consistent story instead of three different ones.",
      },
    ],
    deliverable:
      "One master résumé, a tailoring guide for role-specific variants, and a LinkedIn that agrees with it.",
    href: "/services#resume-rebranding",
  },
  {
    id: "interview",
    icon: MessagesSquare,
    title: "Interview preparation",
    body: "Mock rounds, technical drills, and story-crafting until you're offer-ready.",
    span: "lg:col-span-1",
    lead: "You have the interview before the interview that counts — while it's still cheap to get it wrong.",
    steps: [
      {
        title: "Break down the loop",
        body: "What this team screens for at each stage, and where they're likely to probe, so preparation is aimed rather than general.",
      },
      {
        title: "Live mock rounds",
        body: "Real conditions with an interviewer who has no reason to go easy on you — behavioural, technical or case, depending on the role.",
      },
      {
        title: "Feedback on delivery, not just answers",
        body: "Pace, structure, filler, and whether your strongest project actually landed as your strongest project. These are invisible from the inside.",
      },
      {
        title: "A second pass",
        body: "The first mock finds the gaps. The second confirms you closed them before a real panel does the checking.",
      },
    ],
    deliverable: "Composure on the day, because the day is no longer a first attempt.",
    href: "/services#interview-prep",
  },
  {
    id: "market",
    icon: BarChart3,
    title: "Market research & analysis",
    body: "Real signal on roles, comp, and demand.",
    span: "lg:col-span-1",
    lead: "Decisions get much easier once you can see what the market is actually paying and hiring for.",
    steps: [
      {
        title: "Role and demand mapping",
        body: "Which titles genuinely match your profile, which are growing, and which are quietly shrinking — so you aren't preparing for a role that's contracting.",
      },
      {
        title: "Compensation benchmarks",
        body: "What comparable roles pay by level and city, so you know what a fair number looks like well before an offer arrives.",
      },
      {
        title: "Sponsorship signal",
        body: "Which employers have actually sponsored recently. It's the filter job boards can't give you, and it changes your target list more than anything else.",
      },
    ],
    deliverable: "A shortlist of target companies with the reasoning attached.",
    href: "/services#strategic-planning",
  },
  {
    id: "offer",
    icon: Handshake,
    title: "Offer negotiation & onboarding",
    body: "We help you weigh offers, negotiate compensation, and land smoothly into your new role.",
    span: "lg:col-span-2",
    lead: "An offer is the start of a conversation, not the end of one — and most people accept the first number because they don't know what's normal.",
    steps: [
      {
        title: "Read the whole offer",
        body: "Base, bonus, equity, sign-on and the benefits nobody reads, translated into what the package is actually worth to you.",
      },
      {
        title: "Benchmark it",
        body: "Against what comparable roles are paying right now, so whatever you ask for is grounded in something you can point to.",
      },
      {
        title: "Script the conversation",
        body: "What to ask for, what to trade, and the exact wording — including how to negotiate without putting a sponsorship-track offer at risk.",
      },
      {
        title: "Land well",
        body: "Paperwork, start-date logistics, and what to get right in the first month so you arrive as someone the team is glad they hired.",
      },
    ],
    deliverable: "Usually a better offer than the one you were about to accept.",
    href: "/services#offer-onboarding",
  },
];

function DetailPanel({ service }: { service: Service }) {
  return (
    <div className="border-t border-hairline px-6 pb-7 pt-6 md:px-8">
      <p className="max-w-3xl text-[15px] font-medium leading-relaxed text-ink/80">
        {service.lead}
      </p>

      <ol className="mt-6 grid gap-4 md:grid-cols-2">
        {service.steps.map((step, i) => (
          <li
            key={step.title}
            className="rounded-2xl border border-hairline bg-cream/60 p-5 transition-colors duration-300 hover:border-amber/40"
          >
            <div className="flex items-start gap-3">
              <span className="mono grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-soft text-[11px] font-bold text-ink">
                {i + 1}
              </span>
              <div>
                <h4 className="font-bold tracking-[-0.01em] text-ink">{step.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-start gap-2.5 rounded-2xl border border-amber/40 bg-amber-soft/60 px-4 py-3">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" strokeWidth={3} />
          <span className="text-sm font-semibold text-ink">{service.deliverable}</span>
        </span>
        <Link
          href={service.href}
          className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-ink"
        >
          See the full service
          <ArrowUpRight className="h-4 w-4 text-amber transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

export default function Bento() {
  const [open, setOpen] = useState<string | null>(null);

  // Opening from a card scrolls the matching row into view, since the
  // accordion sits below the grid and would otherwise expand off-screen.
  const openFromCard = (id: string) => {
    setOpen(id);
    window.requestAnimationFrame(() => {
      document
        .getElementById(`service-row-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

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
            const isOpen = open === s.id;

            return (
              <motion.div key={s.id} variants={scaleIn} className={s.span}>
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

                    {/* A real control now — it opens this service's detail below. */}
                    <button
                      type="button"
                      onClick={() => openFromCard(s.id)}
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${s.id}`}
                      className="mt-auto flex w-fit items-center gap-1.5 pt-5 text-sm font-semibold text-ink/70 transition-colors hover:text-amber group-hover:text-amber"
                    >
                      {isOpen ? "Showing below" : "Learn more"}
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                        strokeWidth={2.4}
                      />
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ---------- how each one actually works ---------- */}
        <div className="mt-16 md:mt-20">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">The detail</span>
            <h3 className="mt-3 text-2xl font-bold tracking-[-0.01em] text-ink md:text-3xl">
              How each of these actually works.
            </h3>
            <p className="mt-3 leading-relaxed text-muted">
              Open any service to see the steps we run, in order, and what you
              walk away with at the end of it.
            </p>
          </div>

          <div className="space-y-3">
            {services.map((s) => {
              const Icon = s.icon;
              const isOpen = open === s.id;

              return (
                <div
                  key={s.id}
                  id={`service-row-${s.id}`}
                  className={`scroll-mt-28 overflow-hidden rounded-3xl border bg-white transition-colors duration-300 ${
                    isOpen ? "border-amber/50 shadow-card" : "border-hairline shadow-soft"
                  }`}
                >
                  <h4>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : s.id)}
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${s.id}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
                            isOpen ? "bg-amber text-ink" : "bg-amber-soft text-amber"
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <span className="text-lg font-semibold tracking-[-0.01em] text-ink md:text-xl">
                          {s.title}
                        </span>
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          isOpen ? "bg-amber text-ink" : "bg-amber-soft text-amber"
                        }`}
                      >
                        <Plus className="h-[18px] w-[18px]" strokeWidth={2.4} />
                      </motion.span>
                    </button>
                  </h4>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`service-panel-${s.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <DetailPanel service={s} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
