"use client";

import { useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { HERO_INTRO_DELAY_SECONDS } from "@/lib/intro";

// No "Home" entry by design — the logo is home. Hash links are prefixed
// with "/" so they resolve from any route, not just the homepage.
// TODO: Insights points at the homepage success stories until a dedicated
// insights index page exists.
const links = [
  { label: "Services", href: "/#services" },
  { label: "About Us", href: "/about" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
  { label: "Refer & Earn", href: "/refer-earn" },
  { label: "Insights", href: "/#success" },
];

export default function Navbar({ dark = false }: { dark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // On pages with a dark hero (e.g. /refer-earn) the transparent navbar sits
  // on ink, so links/logo flip to cream until the scrolled backdrop kicks in.
  const onDark = dark && !scrolled;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: reduce ? 0 : HERO_INTRO_DELAY_SECONDS,
      }}
      className="fixed inset-x-0 top-0 z-[80]"
    >
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-hairline/80 bg-cream/80 shadow-soft backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[84px] items-center justify-between">
          <a href="/" aria-label="Kodelock Technologies home" className="relative">
            {/* Transparent ink mark — no baked background box, so it sits cleanly
                on the cream hero and the blurred scrolled navbar alike. */}
            <Image
              src={onDark ? "/logo-light.png" : "/logo-ink.png"}
              alt="Kodelock Technologies"
              width={919}
              height={254}
              priority
              className="h-11 w-auto md:h-[52px]"
            />
          </a>

          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`group relative whitespace-nowrap text-[15px] font-bold transition-colors xl:text-base ${
                    onDark ? "text-cream/85 hover:text-cream" : "text-ink/85 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-amber transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden xl:block">
            <MagneticButton href="#contact" variant="primary" className="px-6 py-3 text-sm">
              Book a consultation
            </MagneticButton>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
              onDark
                ? "border-cream/20 bg-white/10 text-cream"
                : "border-hairline bg-white/60 text-ink"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="container-x lg:hidden"
          >
            <div className="mt-2 rounded-2xl border border-hairline bg-cream/95 p-4 shadow-raised backdrop-blur-xl">
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-lg font-bold text-ink/85 hover:bg-amber-soft/40 hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-ink"
              >
                Book a consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
