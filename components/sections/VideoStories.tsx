"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, BadgeCheck, Youtube } from "lucide-react";
import { EASE, fadeUp, staggerParent } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useScrollLock } from "@/lib/useScrollLock";

type Story = {
  id: string; // YouTube video id
  title: string;
  caption: string;
  thumb: string;
};

const stories: Story[] = [
  {
    id: "HUEx_Ifo0KY",
    title: "Landing a job at TriMark",
    caption: "How our candidate went from search to signed offer",
    thumb: "/Images/testimonials/trimark-placement.jpg",
  },
  {
    id: "jHGZuFT4kbs",
    title: "An F-1 student's route to full-time work",
    caption: "Securing a full-time U.S. role on a student visa",
    thumb: "/Images/testimonials/f1-full-time-offer.jpg",
  },
];

/* Shorts are 9:16, so the player keeps that ratio and is capped by viewport
   height on short screens. nocookie host so no tracking cookie is set until
   the visitor actually chooses to play. */
function PlayerModal({ story, onClose }: { story: Story; onClose: () => void }) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm sm:p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-cream backdrop-blur transition-colors hover:bg-amber hover:text-ink sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" strokeWidth={2.4} />
      </button>

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={story.title}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.32, ease: EASE }}
        className="relative aspect-[9/16] max-h-[86vh] w-auto max-w-full overflow-hidden rounded-[1.75rem] bg-black shadow-raised ring-1 ring-white/10"
        style={{ height: "min(86vh, 780px)" }}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${story.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={story.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </motion.div>
    </motion.div>
  );
}

function StoryCard({ story, onPlay }: { story: Story; onPlay: (s: Story) => void }) {
  return (
    <motion.button
      type="button"
      variants={fadeUp}
      onClick={() => onPlay(story)}
      aria-label={`Play video: ${story.title}`}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] border border-hairline bg-slate-900 text-left shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-amber/50 hover:shadow-raised"
    >
      <Image
        src={story.thumb}
        alt=""
        fill
        quality={90}
        sizes="(max-width: 640px) 92vw, 420px"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />

      {/* Explicit rgba stops rather than from-/via- utilities: the theme
          colours are CSS variables, and the `via` stop silently fails to
          generate against those, which left the caption unreadable. */}
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(20,22,29,0.96)_0%,rgba(20,22,29,0.88)_22%,rgba(20,22,29,0.35)_52%,rgba(20,22,29,0.28)_100%)]" />

      {/* play control */}
      <span className="pointer-events-none absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber text-ink shadow-glow transition-transform duration-500 group-hover:scale-110">
        <Play className="ml-0.5 h-6 w-6 fill-ink" strokeWidth={0} />
      </span>

      <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-cream backdrop-blur">
        <BadgeCheck className="h-3.5 w-3.5 text-amber" />
        Verified
      </span>

      <span className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
        <span className="block text-lg font-bold leading-snug tracking-[-0.01em] text-cream">
          {story.title}
        </span>
        <span className="mt-1.5 block text-sm leading-relaxed text-cream/85">
          {story.caption}
        </span>
        <span className="mono mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-cream/75">
          <Youtube className="h-3.5 w-3.5 text-amber" />
          Watch the story
        </span>
      </span>
    </motion.button>
  );
}

export default function VideoStories() {
  const reduce = useSafeReducedMotion();
  const [playing, setPlaying] = useState<Story | null>(null);

  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <motion.div
          variants={staggerParent(0.08)}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            In their words
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Real success. <span className="text-amber">Real stories.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-lg text-lg text-muted">
            Candidates we placed, telling it themselves — what the search
            actually looked like, and what changed it.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerParent(0.12, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8"
        >
          {stories.map((s) => (
            <StoryCard key={s.id} story={s} onPlay={setPlaying} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {playing && <PlayerModal story={playing} onClose={() => setPlaying(null)} />}
      </AnimatePresence>
    </section>
  );
}
