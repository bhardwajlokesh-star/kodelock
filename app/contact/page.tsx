import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import Marquee from "@/components/sections/Marquee";
import FAQ from "@/components/about/FAQ";
import Insights from "@/components/career/Insights";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Got questions? Let's talk. Reach the Kodelock Technologies placement desk — candidates and employers get a reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <ContactHero />
        <ContactForm />
        <Marquee />
        <FAQ />
        <Insights />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
