"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Timer, Send } from "lucide-react";
import { gsap } from "@/lib/gsapClient";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { ADDRESS, CONTACT_EMAIL } from "@/lib/contact";

const audiences = ["Job seeker", "Employer"] as const;
type Audience = (typeof audiences)[number];

const infoCards = [
  {
    icon: MapPin,
    title: "Visit us",
    lines: [ADDRESS.line1, ADDRESS.line2],
    href: ADDRESS.mapsUrl,
  },
  {
    icon: Mail,
    title: "Email us on",
    lines: [CONTACT_EMAIL],
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: Timer,
    title: "Response time",
    lines: ["Within one business day", "Mon–Sat, aligned to U.S. hours"],
  },
];

const inputClass =
  "w-full min-w-0 rounded-2xl border border-hairline bg-cream/60 px-5 py-4 text-[15px] text-ink placeholder:text-ink/35 outline-none transition-all duration-300 focus:border-amber focus:bg-white focus:shadow-glow";

export default function ContactForm() {
  const scope = useRef<HTMLElement>(null);
  const reduce = useSafeReducedMotion();
  const [audience, setAudience] = useState<Audience>("Job seeker");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // No backend yet — submitting composes a prefilled email in the visitor's
  // mail client. Swap this for an API route when one exists.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${audience} inquiry — ${form.name || "Website"}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "—"}`,
      `I am a: ${audience}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-connect-reveal]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: scope.current, start: "top 93%" },
        },
      );
      gsap.fromTo(
        "[data-connect-form]",
        { y: 50, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 93%" },
        },
      );
    }, scope);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={scope} id="connect" className="relative py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* left — pitch + info cards */}
        <div className="min-w-0">
          <span data-connect-reveal className="eyebrow">
            You can reach us anytime
          </span>
          <h2
            data-connect-reveal
            className="mt-3 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl md:text-6xl"
          >
            Let&apos;s make <span className="text-amber">something happen.</span>
          </h2>
          <p data-connect-reveal className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Big careers and great teams usually start with a simple message.
            Send us one and let&apos;s see what we can build together.
          </p>

          <div className="mt-10 space-y-4">
            {infoCards.map((card) => {
              const Icon = card.icon;
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-soft text-amber transition-colors duration-300 group-hover:bg-amber group-hover:text-ink">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  {/* min-w-0 + break-words: the email address is one long
                      unbreakable token and was setting a ~341px min-width on
                      this column, pushing the whole page wider than a 320px
                      phone. */}
                  <div className="min-w-0">
                    <p className="font-bold text-ink">{card.title}</p>
                    {card.lines.map((l) => (
                      <p key={l} className="mt-0.5 [overflow-wrap:anywhere] text-sm text-muted">
                        {l}
                      </p>
                    ))}
                  </div>
                </>
              );
              const cls =
                "group flex items-start gap-4 rounded-3xl border border-hairline bg-white p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-amber/50 hover:shadow-card";
              return card.href ? (
                <a
                  key={card.title}
                  data-connect-reveal
                  href={card.href}
                  {...(card.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <div key={card.title} data-connect-reveal className={cls}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>

        {/* right — the form */}
        <form
          data-connect-form
          onSubmit={onSubmit}
          className="relative min-w-0 overflow-hidden rounded-[2rem] border border-hairline bg-white p-7 shadow-raised md:p-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,rgba(239,162,61,0.16),transparent)] blur-2xl"
          />

          {/* audience toggle — amber pill glides between the two */}
          <div className="flex w-fit gap-1 rounded-full border border-hairline bg-cream/70 p-1">
            {audiences.map((a) => {
              const selected = a === audience;
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAudience(a)}
                  aria-pressed={selected}
                  className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
                    selected ? "text-ink" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="audience-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-amber"
                    />
                  )}
                  <span className="relative z-10">{a}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 grid gap-5 [&>*]:min-w-0 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="c-name" className="mb-2 block text-sm font-semibold text-ink">
                Full name
              </label>
              <input
                id="c-name"
                required
                value={form.name}
                onChange={set("name")}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-2 block text-sm font-semibold text-ink">
                Email
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={form.email}
                onChange={set("email")}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="c-phone" className="mb-2 block text-sm font-semibold text-ink">
                Phone <span className="font-normal text-ink/40">(optional)</span>
              </label>
              <input
                id="c-phone"
                type="tel"
                value={form.phone}
                onChange={set("phone")}
                placeholder="+1 555 000 0000"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="c-msg" className="mb-2 block text-sm font-semibold text-ink">
                How can we help?
              </label>
              <textarea
                id="c-msg"
                required
                rows={5}
                value={form.message}
                onChange={set("message")}
                placeholder={
                  audience === "Job seeker"
                    ? "Tell us about your background, visa status, and the roles you're targeting…"
                    : "Tell us about the roles you're hiring for and your timeline…"
                }
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={reduce ? undefined : { scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-8 py-4 text-[15px] font-semibold text-ink shadow-glow transition-colors duration-300 hover:bg-amber-hover sm:w-auto"
          >
            Send message
            <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </motion.button>

          <p className="mt-5 text-xs leading-relaxed text-ink/45">
            By submitting this form, you agree to receive emails, calls, or
            messages from Kodelock Technologies regarding your inquiry.
          </p>
        </form>
      </div>
    </section>
  );
}
