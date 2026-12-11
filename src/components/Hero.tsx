import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { siteConfig } from "@/data/siteConfig";
import { scrollToSection } from "@/hooks/useScroll";
import { ButtonGhost, ButtonPrimary, Reveal } from "@/components/primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const h = siteConfig.hero;

  return (
    <section id="home" className="relative isolate overflow-hidden bg-ink">
      {/* Visual layer — workstation photograph bleeding off the right edge */}
      <div className="absolute inset-0 lg:left-[40%]">
        <motion.img
          src={heroImg}
          alt="Rows of modern computer workstations in a dark internet café lit by cyan screen glow"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
          initial={reduce ? undefined : { scale: 1.06 }}
          animate={reduce ? undefined : { scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {/* Scrims: keep type contrast high on every breakpoint */}
        <div className="absolute inset-0 bg-ink/[0.82] lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/88 to-ink/25 lg:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
        <div className="absolute inset-0 scanlines opacity-60" />
      </div>

      {/* Single restrained light spill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[560px] w-[560px] rounded-full opacity-70 blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(14,58,76,0.75), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1360px] px-5 pb-16 pt-[124px] sm:px-8 lg:px-12 lg:pb-24 lg:pt-[176px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 xl:col-span-7">
            {/* Panel micro-label */}
            <Reveal className="flex items-center gap-3 sm:gap-4">
              <span className="u-label text-signal">{h.eyebrow}</span>
              <span className="hidden h-px w-16 bg-hair sm:block lg:w-24" />
              <span className="u-label hidden text-muted sm:inline">{h.eyebrowRight}</span>
            </Reveal>

            <motion.h1
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="mt-7 font-display text-[clamp(2.5rem,7.2vw,5.75rem)] font-bold leading-[0.96] tracking-[-0.035em] text-fg"
            >
              {h.headline}
              <br />
              <span className="text-signal">{h.headlineAccent}</span>
            </motion.h1>

            <motion.div
              initial={reduce ? undefined : { scaleX: 0 }}
              animate={reduce ? undefined : { scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
              className="mt-8 h-px w-full max-w-[560px] origin-left bg-hair"
            />

            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
              className="mt-7 max-w-[560px] text-[16.5px] leading-[1.72] text-muted sm:text-[17.5px]"
            >
              {h.subheading}
            </motion.p>

            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <ButtonPrimary
                onClick={() => scrollToSection("services")}
                className="w-full sm:w-auto"
              >
                Explore Our Services
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </ButtonPrimary>
              <ButtonGhost onClick={() => scrollToSection("contact")} className="w-full sm:w-auto">
                Contact Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonGhost>
            </motion.div>

            {/* Trust indicators — no invented figures */}
            <motion.ul
              initial={reduce ? undefined : { opacity: 0 }}
              animate={reduce ? undefined : { opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex flex-col gap-4 border-t border-hair pt-6 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-4"
            >
              {h.trust.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal shadow-[0_0_10px_rgba(54,185,233,0.9)]"
                  />
                  <span className="u-label text-[10px] text-muted">{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>

      {/* Bottom hairline with panel serial */}
      <div className="relative border-t border-hair">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <span className="u-label text-[9px] text-muted/70">Connecting You to a Smarter Digital World</span>
          <span className="u-num text-[10px] text-muted/50">SN—01 / HOME</span>
        </div>
      </div>
    </section>
  );
}
