import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import ReferHero from "@/components/refer/ReferHero";
import Steps from "@/components/refer/Steps";
import RewardTiers from "@/components/refer/RewardTiers";
import ReferTerms from "@/components/refer/ReferTerms";
import ReferStats from "@/components/refer/ReferStats";
import FAQ from "@/components/about/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Refer & Earn",
  description:
    "Refer friends to Kodelock Technologies and earn up to $400 per successful placement — instant signup bonus, placement bonus on the offer letter, and transparent tracking.",
};

export default function ReferEarnPage() {
  return (
    <>
      <Navbar dark />
      <main id="main">
        <ReferHero />
        <Steps />
        <RewardTiers />
        <ReferTerms />
        <ReferStats />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
