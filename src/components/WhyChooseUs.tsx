import { features } from "@/data/services";
import { Reveal, SectionLabel } from "@/components/primitives";

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionLabel index="04">Why Choose Us</SectionLabel>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-8">
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-fg">
              Why Choose Silveroaks NetCafe?
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.id} delay={i * 0.07}>
                <div className="group relative">
                  <span
                    aria-hidden="true"
                    className="block h-px w-full bg-hair transition-colors duration-500 group-hover:bg-signal"
                  />
                  <div className="pt-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-hair bg-card transition-colors duration-500 group-hover:border-signal/50">
                        <Icon
                          className="h-[19px] w-[19px] text-frost"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="u-num text-[11px] text-muted/50 transition-colors duration-300 group-hover:text-amber">
                        {feature.index}
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-[17px] font-semibold tracking-[-0.01em] text-fg">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
