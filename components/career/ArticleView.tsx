"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Clock3, Linkedin, PenLine } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { EASE, staggerParent, fadeUp, blurFadeUp } from "@/lib/motion";
import { getTeamMember } from "@/lib/team";
import type { Post } from "./insightsData";

export default function ArticleView({ post }: { post: Post }) {
  // Bylines are team members, so the sign-off can carry a real face and link.
  const author = getTeamMember(post.author);

  return (
    /* overflow-x-clip: the ambient glow below is a fixed 760px wide, so on a
       phone it widened the document and gave the whole page a horizontal
       scroll. Clipping only the x-axis keeps the glow's intentional bleed
       above the article, and changes nothing at laptop width where it fits. */
    <article className="relative overflow-x-clip pb-24 pt-36 md:pt-44">
      {/* warm ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.8),rgba(248,245,241,0))] blur-2xl" />
      </div>

      <div className="container-x">
        <motion.div
          variants={staggerParent(0.1)}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl"
        >
          <motion.div variants={fadeUp}>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              All insights
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mono mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-ink/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-amber" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PenLine className="h-3.5 w-3.5 text-amber" />
              {post.author} · {post.role}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5 text-amber" />
              {post.readTime}
            </span>
          </motion.div>

          <motion.h1
            variants={blurFadeUp}
            className="mt-5 text-balance text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl md:text-5xl"
          >
            {post.title}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-muted">
            {post.excerpt}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.35 }}
          className="relative mx-auto mt-12 aspect-[16/8] max-w-4xl overflow-hidden rounded-[2rem] border border-hairline shadow-raised"
        >
          <Image
            src={post.image}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </motion.div>

        {/* body */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.5 }}
          className="mx-auto mt-14 max-w-3xl"
        >
          {post.content.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2
                  key={i}
                  className="mt-12 text-2xl font-bold tracking-[-0.01em] text-ink md:text-3xl"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={i} className="mt-6 space-y-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      <span className="text-lg leading-relaxed text-ink/80">{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === "quote") {
              return (
                <blockquote
                  key={i}
                  className="my-10 rounded-2xl border-l-4 border-amber bg-white p-6 text-xl font-semibold leading-relaxed tracking-[-0.01em] text-ink shadow-soft md:p-8"
                >
                  &ldquo;{block.text}&rdquo;
                </blockquote>
              );
            }
            return (
              <p key={i} className="mt-6 text-lg leading-[1.85] text-muted">
                {block.text}
              </p>
            );
          })}

          {/* author sign-off + CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-hairline bg-white p-7 shadow-soft sm:flex-row sm:items-center md:p-8">
            <div className="flex items-center gap-4">
              {author && (
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-hairline bg-slate-100">
                  <Image
                    src={author.img}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div>
                <p className="font-bold text-ink">{post.author}</p>
                <p className="text-sm text-muted">{post.role}, Kodelock Technologies</p>
                {author && (
                  <a
                    href={author.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-amber"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-amber" />
                    Connect on LinkedIn
                  </a>
                )}
              </div>
            </div>
            <MagneticButton href="/#contact" variant="primary" className="px-6 py-3 text-sm">
              Book a consultation
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
