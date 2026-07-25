"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { EASE, fadeUp, staggerParent } from "@/lib/motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { services } from "./servicesData";

/* Quick-jump chips that highlight whichever service is currently on screen. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // the entry closest to the top of the viewport wins
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids]);

  return active;
}

export default function ServicesView() {
  const reduce = useSafeReducedMotion();
  const ids = useRef(services.map((s) => s.id)).current;
  const active = useActiveSection(ids);

  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-16%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.9),rgba(248,245,241,0))] blur-2xl animate-aurora-drift" />
          <div className="absolute inset-0 opacity-[0.4] [background-image:linear-gradient(var(--slate-200)_1px,transparent_1px),linear-gradient(90deg,var(--slate-200)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_78%)]" />
        </div>

        <div className="container-x">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="max-w-3xl"
          >
            <span className="eyebrow">What we do</span>
            <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl md:text-[4rem]">
              Everything between where you are and a{" "}
              <span className="text-amber">signed U.S. offer.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Six services that work as one engagement — planning, positioning,
              preparation, applications, interviews and the offer itself. You
              can start at any of them, and most candidates use more than one.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton href="/#contact" variant="primary">
                Book a consultation
              </MagneticButton>
              <MagneticButton href="#strategic-planning" variant="ghost" withArrow={false}>
                See the services
              </MagneticButton>
            </div>
          </motion.div>

          {/* quick-jump rail */}
          <motion.nav
            aria-label="Jump to a service"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
            className="no-scrollbar mt-12 flex gap-2.5 overflow-x-auto pb-1"
          >
            {services.map((s, i) => {
              const on = active === s.id;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    on
                      ? "border-transparent bg-ink text-cream shadow-raised"
                      : "border-hairline bg-white text-ink/70 hover:border-amber/50 hover:bg-amber-soft hover:text-ink"
                  }`}
                >
                  <span
                    className={`mono text-[10px] ${on ? "text-amber" : "text-ink/40"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.nav}
                </a>
              );
            })}
          </motion.nav>
        </div>
      </section>

      {/* ---------------- services ---------------- */}
      <div className="pb-8">
        {services.map((service, i) => {
          const Icon = service.icon;
          const flip = i % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-28 py-16 md:py-24 ${
                flip ? "bg-[#f1ede6]" : ""
              }`}
            >
              <div className="container-x">
                <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
                  {/* --- left: the pitch (sticky on desktop) --- */}
                  <div className={flip ? "lg:order-2" : ""}>
                    {/* plain wrapper — a transformed ancestor would kill position:sticky */}
                    <div className="lg:sticky lg:top-28">
                      <motion.div
                        variants={staggerParent(0.08)}
                        initial={reduce ? false : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                      >
                        <motion.div variants={fadeUp} className="flex items-center gap-4">
                          <span className="mono text-5xl font-bold leading-none text-amber/35 md:text-6xl">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-hairline bg-white text-ink shadow-soft">
                            <Icon className="h-6 w-6 text-amber" strokeWidth={2} />
                          </span>
                        </motion.div>

                        <motion.h2
                          variants={fadeUp}
                          className="mt-6 text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-ink md:text-4xl"
                        >
                          {service.title}
                        </motion.h2>

                        <motion.p
                          variants={fadeUp}
                          className="mt-4 text-lg font-semibold text-amber"
                        >
                          {service.tagline}
                        </motion.p>

                        <motion.p
                          variants={fadeUp}
                          className="mt-4 leading-relaxed text-muted"
                        >
                          {service.intro}
                        </motion.p>

                        <motion.div
                          variants={fadeUp}
                          className="mt-7 inline-flex items-start gap-2.5 rounded-2xl border border-amber/40 bg-amber-soft/60 px-4 py-3"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" strokeWidth={3} />
                          <span className="text-sm font-semibold text-ink">
                            {service.outcome}
                          </span>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>

                  {/* --- right: what's included --- */}
                  <motion.ul
                    variants={staggerParent(0.1, 0.05)}
                    initial={reduce ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className={`space-y-4 ${flip ? "lg:order-1" : ""}`}
                  >
                    {service.features.map((f, fi) => (
                      <motion.li
                        key={f.title}
                        variants={fadeUp}
                        className="group relative overflow-hidden rounded-3xl border border-hairline bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-amber/50 hover:shadow-raised md:p-8"
                      >
                        {/* sheen sweep on hover */}
                        <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-amber/[0.07] to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full" />

                        <div className="relative flex items-start gap-4">
                          <span className="mono mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber-soft text-[11px] font-bold text-ink transition-colors duration-300 group-hover:bg-amber">
                            {i + 1}.{fi + 1}
                          </span>
                          <div>
                            <h3 className="text-xl font-bold tracking-[-0.01em] text-ink">
                              {f.title}
                            </h3>
                            <p className="mt-2.5 leading-relaxed text-muted">{f.body}</p>
                          </div>
                        </div>

                        <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-amber transition-all duration-500 group-hover:w-full" />
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ---------------- closing strip ---------------- */}
      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative overflow-hidden rounded-[2rem] border border-hairline bg-ink p-8 text-cream shadow-card md:p-14"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.3),transparent)] blur-2xl"
            />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <span className="eyebrow">Not sure where to start?</span>
                <h2 className="mt-3 text-3xl font-bold leading-[1.15] tracking-[-0.02em] md:text-4xl">
                  Most people start with a conversation, not a package.
                </h2>
                <p className="mt-4 leading-relaxed text-cream/70">
                  Tell us where you are — graduating, on OPT, laid off, or just
                  stuck — and we&apos;ll tell you which of these six actually
                  moves your situation, including if the answer is none of them
                  yet.
                </p>
              </div>
              <MagneticButton href="/#contact" variant="primary" className="shrink-0">
                Book a consultation
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
