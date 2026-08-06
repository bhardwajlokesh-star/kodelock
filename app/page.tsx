import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Process from "@/components/sections/Process";
import Stats from "@/components/sections/Stats";
import Bento from "@/components/sections/Bento";
import LivePlacements from "@/components/sections/LivePlacements";
import WhyKodelock from "@/components/sections/WhyKodelock";
import Testimonials from "@/components/sections/Testimonials";
import VideoStories from "@/components/sections/VideoStories";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Process />
        <Stats />
        <Bento />
        <WhyKodelock />
        <Testimonials />
        <VideoStories />
        <LivePlacements />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
