import { ArrowRight } from "lucide-react";
import ctaImg from "@/assets/cta.jpg";
import { scrollToSection } from "@/hooks/useScroll";
import { Reveal } from "@/components/primitives";

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden border-y border-hair bg-ink">
      <img
        src={ctaImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/[0.84]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 90% at 18% 55%, rgba(54,185,233,0.18), transparent 72%)",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 scanlines opacity-70" />

      <div className="relative mx-auto max-w-[1360px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="u-label text-signal">06</span>
            <span className="h-px w-10 bg-hair" />
            <span className="u-label text-frost">Ready When You Are</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-8 max-w-[16ch] font-display text-[clamp(2.1rem,5.4vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.035em] text-fg">
            Need a Reliable Digital Solution?
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-7 max-w-[54ch] text-[16.5px] leading-[1.75] text-muted">
            Whether you need internet access, document services, or digital assistance, Silveroaks
            NetCafe is here to help.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <button
            onClick={() => scrollToSection("contact")}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-signal px-7 py-4 font-display text-[15px] font-semibold text-ink transition-all duration-300 hover:bg-frost hover:shadow-[0_16px_44px_-18px_rgba(54,185,233,0.85)] active:translate-y-px"
          >
            Contact Silveroaks NetCafe
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
