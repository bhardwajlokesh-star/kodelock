import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import CTA from "@/components/sections/CTA";
import InsightsIndex from "@/components/insights/InsightsIndex";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Straight answers on U.S. visas, OPT timelines, hiring cycles, and interviews — written by the Kodelock Technologies placement team.",
};

export default function InsightsPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <InsightsIndex />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
