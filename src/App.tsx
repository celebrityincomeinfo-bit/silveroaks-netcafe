import Navbar from "@/components/Navbar";
import SectionRail from "@/components/SectionRail";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:font-display focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <SectionRail />
      <Navbar />

      <div className="xl:pl-16">
        <main id="main">
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <HowItWorks />
          <CTA />
          <Contact />
        </main>
        <Footer />
      </div>

      <BackToTop />
    </div>
  );
}
