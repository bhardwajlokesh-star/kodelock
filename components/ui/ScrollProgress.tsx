"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { HERO_INTRO_DELAY_SECONDS } from "@/lib/intro";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.35,
        delay: reduce ? 0 : HERO_INTRO_DELAY_SECONDS,
      }}
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left bg-gradient-to-r from-amber via-amber-hover to-amber"
    />
  );
}
