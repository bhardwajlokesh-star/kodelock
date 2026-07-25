"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE } from "@/lib/motion";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const faqs = [
  {
    q: "Who does Kodelock work with?",
    a: "Primarily early-career and mid-level tech professionals targeting U.S. roles — including international students on OPT/CPT — and the employers hiring for those teams. If you're switching tracks or returning after a gap, that's our bread and butter too.",
  },
  {
    q: "Do you help with OPT, CPT, and H-1B situations?",
    a: "Yes. A large share of our placements involve work authorization timelines. We coach candidates on how to present their status, target employers with a sponsorship track record, and time applications around filing windows.",
  },
  {
    q: "What does the placement process actually involve?",
    a: "Three stages: sourcing (market mapping and role targeting), screening (résumé rebrand, technical and behavioral prep, mock interviews), and placement (warm introductions, offer negotiation, and support through your first 90 days).",
  },
  {
    q: "How long does a typical placement take?",
    a: "Most coached candidates see interview loops within 3–6 weeks and signed offers within 8–12 weeks. Timelines vary with role seniority, visa constraints, and how much prep your profile needs before we put it in front of employers.",
  },
  {
    q: "What does it cost as a candidate?",
    a: "Book a free consultation and we'll walk you through the engagement models before anything is signed. No charges are hidden in the fine print, and you'll know the full structure up front.",
  },
  {
    q: "Do you place contract roles or only full-time?",
    a: "Both. We'll be straight with you about the trade-offs — contract roles often start faster, while full-time roles carry sponsorship and growth advantages — and match based on your goals, not our margins.",
  },
  {
    q: "How do you work with employers?",
    a: "We deliver vetted, interview-ready shortlists against committed timelines — sourcing, screening, and coordination handled end to end. Most employer partners come to us after interviewing one of our candidates.",
  },
  {
    q: "Where is Kodelock based?",
    a: "We operate across the U.S. with a remote-first team. Candidate coaching and employer engagements run over video, so your location — and your target market — set the pace, not ours.",
  },
];

function Item({ faq, index }: { faq: (typeof faqs)[number]; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      data-faq-item
      className={`overflow-hidden rounded-2xl border transition-colors duration-400 ${
        open ? "border-amber/50 bg-white shadow-soft" : "border-hairline bg-white/60 hover:border-amber/30"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-lg font-semibold tracking-[-0.01em] text-ink md:text-xl">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
            open ? "bg-amber text-ink" : "bg-amber-soft text-amber"
          }`}
        >
          <Plus className="h-[18px] w-[18px]" strokeWidth={2.4} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <p className="px-6 pb-6 leading-relaxed text-muted md:max-w-3xl">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-faq-head]",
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
        "[data-faq-item]",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-faq-list]", start: "top 95%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} className="relative bg-[#f1ede6] py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span data-faq-head className="eyebrow">
            Common questions
          </span>
          <h2
            data-faq-head
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Asked before <span className="text-amber">every journey.</span>
          </h2>
          <p data-faq-head className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            The questions we hear on nearly every first call — answered straight.
            Anything else, bring it to a free consultation.
          </p>
        </div>

        <div data-faq-list className="space-y-4">
          {faqs.map((f, i) => (
            <Item key={f.q} faq={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
