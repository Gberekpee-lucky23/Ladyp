import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import Stats from "@/sections/Stats";
import Materials from "@/sections/Materials";
import About from "@/sections/About";
import Services from "@/sections/Services";
import HowItWorks from "@/sections/HowItWorks";
import Testimonials from "@/sections/Testimonials";
import Gallery from "@/sections/Gallery";
import FAQ from "@/sections/FAQ";
import QuickQuote from "@/sections/QuickQuote";
import Contact from "@/sections/Contact";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Materials />
        <About />
        <Services />
        <HowItWorks />
        <Testimonials />
        <Gallery />
        <FAQ />
        <QuickQuote />
        <Contact />
      </main>
      <WhatsAppFloat />
    </div>
  );
}
