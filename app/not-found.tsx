import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-12%] h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(251,229,201,0.85),rgba(248,245,241,0))] blur-2xl" />
        </div>

        <div className="container-x flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
          <span className="mono text-[11px] uppercase tracking-[0.22em] text-amber">
            404
          </span>
          <h1 className="mt-4 max-w-2xl text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
            That page isn&apos;t <span className="text-amber">on the board.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            The link may be out of date, or the page may have moved. Everything
            else is still where you left it.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink shadow-glow transition-colors hover:bg-amber-hover"
            >
              Back to home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-amber/60 hover:bg-amber-soft"
            >
              Our services
            </Link>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-amber/60 hover:bg-amber-soft"
            >
              Read insights
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
