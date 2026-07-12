"use client";

import { motion } from "framer-motion";
import { staggerParent, wordChild } from "@/lib/motion";

type AnimatedTextProps = {
  text: string;
  className?: string;
  /** words wrapped in {curly braces} render in amber (one highlight per headline) */
  highlightClassName?: string;
  as?: "h1" | "h2" | "h3" | "p";
  stagger?: number;
  delay?: number;
  once?: boolean;
};

/**
 * Per-word staggered headline reveal. Mark the highlighted word with braces:
 *   text="Land the {U.S.} tech role"
 */
export default function AnimatedText({
  text,
  className,
  highlightClassName = "text-amber",
  as = "h2",
  stagger = 0.07,
  delay = 0,
  once = true,
}: AnimatedTextProps) {
  const words = text.split(" ");
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={staggerParent(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.5 }}
    >
      {words.map((word, i) => {
        const isHighlight = word.startsWith("{") && word.endsWith("}");
        const clean = isHighlight ? word.slice(1, -1) : word;
        return (
          <span
            key={`${clean}-${i}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              variants={wordChild}
              className={`inline-block ${isHighlight ? highlightClassName : ""}`}
            >
              {clean}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}
