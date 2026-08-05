"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedText from "@/components/ui/AnimatedText";
import { CONTACT_EMAIL } from "@/lib/contact";

// Opens the visitor's mail client addressed to the official inbox, with the
// subject pre-filled so enquiries arrive already labelled.
const BOOK_A_CALL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Consultation request — Kodelock Technologies",
)}`;

export default function CTA() {
  return (
    <section id="contact" className="px-4 pb-8 md:px-6">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[2.5rem] bg-ink-deep px-6 py-24 text-center text-cream md:py-32">
        {/* owl-rings brand background */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src="/Images/bg/owl-rings.png"
            alt=""
            fill
            sizes="(max-width: 1240px) 100vw, 1240px"
            className="object-cover object-center"
          />
          {/* darken for legibility: overall wash + radial core behind the text */}
          <div className="absolute inset-0 bg-ink-deep/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_center,rgba(27,30,38,0.9),rgba(27,30,38,0.4)_55%,transparent)]" />
          {/* warm amber glow accent */}
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.22),transparent)] blur-2xl" />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-5 inline-block"
          >
            Your next chapter
          </motion.span>

          <AnimatedText
            as="h2"
            text="What's the next step in your career journey ?"
            className="text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl"
            stagger={0.05}
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mx-auto mt-6 max-w-xl text-lg text-cream/75"
          >
            Book a consultation and take the first step toward the U.S. tech role
            you&apos;ve been working toward — we&apos;ll map the path together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.62, type: "spring", stiffness: 140, damping: 16 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <MagneticButton href={BOOK_A_CALL} variant="primary">
              Book a call
            </MagneticButton>
            <p className="mono text-xs uppercase tracking-[0.16em] text-cream/60">
              Replies within one business day
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
