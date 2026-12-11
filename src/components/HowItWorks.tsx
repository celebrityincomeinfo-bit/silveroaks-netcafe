import { steps } from "@/data/services";
import { Reveal, SectionLabel } from "@/components/primitives";

export default function HowItWorks() {
  return (
    <section id="process" className="relative bg-panel py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionLabel index="05">How It Works</SectionLabel>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="mt-10 max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-fg">
            Three Steps, Start to Finish.
          </h2>
        </Reveal>

        <div className="mt-16">
          {/* Desktop timeline */}
          <div aria-hidden="true" className="hidden h-px w-full bg-hair md:block" />

          <ol className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <li key={step.index} className="relative border-l border-hair pl-7 md:border-l-0 md:pl-0 md:pt-9">
                {/* Node: vertical (mobile) and on-the-line (desktop) */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[4.5px] top-0 h-2 w-2 rotate-45 bg-amber md:left-0 md:top-[-4px]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 hidden h-9 w-px bg-hair md:block"
                />

                <Reveal delay={i * 0.1}>
                  <span className="u-num block text-[11px] text-amber">{step.index}</span>
                  <h3 className="mt-4 font-display text-[19px] font-semibold tracking-[-0.015em] text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-[15px] leading-[1.7] text-muted">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hair pt-6">
            <span className="u-label text-[9.5px] text-muted/70">Walk in · Choose · Complete</span>
            <span className="hidden h-px flex-1 bg-hair sm:block" />
            <span className="u-num text-[10px] text-muted/50">SN—05 / PROCESS</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
