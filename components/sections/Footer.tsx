import Image from "next/image";
import Link from "next/link";
import { Linkedin, Youtube, Mail, Instagram, MapPin } from "lucide-react";
import { ADDRESS, CONTACT_EMAIL, SOCIALS } from "@/lib/contact";

// `href: "#"` entries are still placeholders awaiting a destination.
const columns = [
  {
    title: "Services",
    links: [
      { label: "Career coaching", href: "/services#strategic-planning" },
      { label: "Résumé rebranding", href: "/services#resume-rebranding" },
      { label: "Interview prep", href: "/services#interview-prep" },
      { label: "Offer & onboarding", href: "/services#offer-onboarding" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Book a consultation", href: "/#contact" },
      { label: "Refer & Earn", href: "/refer-earn" },
      { label: "Careers", href: "/career" },
      { label: "Success stories", href: "/#success" },
    ],
  },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: SOCIALS.linkedin },
  { icon: Instagram, label: "Instagram", href: SOCIALS.instagram },
  { icon: Youtube, label: "YouTube", href: SOCIALS.youtube },
  { icon: Mail, label: "Email", href: `mailto:${CONTACT_EMAIL}` },
];

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-amber/40 bg-[linear-gradient(180deg,#1f232c_0%,#151821_100%)] pt-16 text-cream shadow-[0_-30px_80px_-30px_rgba(0,0,0,0.55)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(90%_100%_at_50%_0%,rgba(239,162,61,0.22),transparent_70%)]"
      />
      <div className="container-x relative">
        <div className="rounded-[28px] border border-white/10 bg-white/8 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm sm:p-8 md:p-10">
          <div className="grid gap-10 pb-10 md:grid-cols-[1.25fr_1fr_1fr_1fr]">
            <div className="max-w-sm">
              <Image
                src="/logo-light.png"
                alt="Kodelock Technologies"
                width={950}
                height={286}
                className="h-11 w-auto"
              />
              <p className="mt-5 text-sm leading-relaxed text-cream/80">
                Connecting talent with opportunity. Helping businesses hire smarter and
                professionals grow faster across the U.S.
              </p>
              <a
                href={ADDRESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-cream/70 transition-colors hover:text-amber"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" strokeWidth={2} />
                <span>
                  {ADDRESS.line1}
                  <br />
                  {ADDRESS.line2}
                </span>
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  const base =
                    "flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-cream transition-all duration-200";

                  // No confirmed URL yet — render the mark, but don't ship a
                  // link that goes nowhere.
                  if (!s.href) {
                    return (
                      <span
                        key={s.label}
                        aria-label={`${s.label} — coming soon`}
                        title={`${s.label} — coming soon`}
                        className={`${base} opacity-45`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </span>
                    );
                  }

                  const external = s.href.startsWith("http");
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={`${base} hover:-translate-y-0.5 hover:border-amber hover:bg-amber/15 hover:text-amber`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </a>
                  );
                })}
              </div>
            </div>

            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="mono mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/80 transition-colors duration-200 hover:text-amber"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm md:flex-row">
            <p className="text-center text-cream/70 md:text-left">
              © {new Date().getFullYear()} Kodelock Technologies (Kodelock LLC). All rights reserved.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-cream/70 transition-colors hover:text-amber"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
