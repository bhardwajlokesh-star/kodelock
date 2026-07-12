import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import CareerHero from "@/components/career/CareerHero";
import Culture from "@/components/career/Culture";
import CareerStats from "@/components/career/CareerStats";
import Roles from "@/components/career/Roles";
import Insights from "@/components/career/Insights";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Join Kodelock Technologies — open roles in recruiting, coaching, marketing, and operations. A team that celebrates loudly, ships offer letters, and builds careers on both sides of the desk.",
};

export default function CareerPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <CareerHero />
        <Culture />
        <CareerStats />
        <Roles />
        <Insights />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
