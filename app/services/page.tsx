import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ServicesView from "@/components/services/ServicesView";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Career planning, résumé rebranding, technical mentorship, curated application campaigns, interview preparation, and offer negotiation — the six services Kodelock Technologies runs between you and a signed U.S. offer.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <ServicesView />
      </main>
      <Footer />
    </>
  );
}
