import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import AboutHero from "@/components/about/AboutHero";
import Manifesto from "@/components/about/Manifesto";
import Story from "@/components/about/Story";
import Impact from "@/components/about/Impact";
import Values from "@/components/about/Values";
import Journey from "@/components/about/Journey";
import Team from "@/components/about/Team";
import FAQ from "@/components/about/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Kodelock Technologies has been connecting talent with opportunity since 2021 — hundreds of candidates placed, dozens of employer partners, and a career-first placement process built on trust.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <AboutHero />
        <Manifesto />
        <Story />
        <Impact />
        <Values />
        <Journey />
        <Team />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
