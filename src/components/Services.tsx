import { services } from "@/data/services";
import { Reveal, SectionLabel } from "@/components/primitives";

export default function Services() {
  return (
    <section id="services" className="relative bg-panel py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionLabel index="03">Services</SectionLabel>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-fg">
              Everything You Need,
              <br />
              In One Place.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="max-w-[46ch] text-[16px] leading-[1.72] text-muted md:pb-2">
              Explore our range of internet, computer, and digital services.
            </p>
          </Reveal>
        </div>

        {/* Channel-strip grid */}
        <Reveal delay={0.06} className="mt-12">
          <div className="grid grid-cols-1 border-l border-t border-hair sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  className="group relative flex min-h-[204px] flex-col overflow-hidden border-b border-r border-hair bg-ink/40 p-6 transition-colors duration-500 hover:bg-card lg:p-7"
                >
                  {/* Channel rule */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <Icon
                      className="h-[22px] w-[22px] text-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="u-num text-[10px] text-muted/60 transition-colors duration-300 group-hover:text-signal">
                      {service.code}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-fg">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-muted">
                    {service.description}
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-auto pt-5 text-[10px] tracking-[0.2em] text-muted/0 transition-colors duration-500 group-hover:text-signal/80"
                  >
                    ENQUIRE →
                  </span>
                </article>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="u-label mt-6 text-[9.5px] leading-[1.9] text-muted/60">
            Service list is indicative — availability may vary. Contact us to confirm current
            offerings.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
