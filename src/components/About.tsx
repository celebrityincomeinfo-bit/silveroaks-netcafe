import { ArrowUpRight, Check } from "lucide-react";
import aboutImg from "@/assets/about.jpg";
import { Reveal, SectionLabel, DrawRule } from "@/components/primitives";

const POINTS = [
  {
    index: "A",
    title: "Reliable Facilities",
    body: "A comfortable, technology-focused environment built for everyday digital tasks.",
  },
  {
    index: "B",
    title: "Helpful Support",
    body: "Assistance when you need it, from browsing to document preparation.",
  },
  {
    index: "C",
    title: "Accessible Technology",
    body: "Straightforward access to the tools and services people use every day.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-ink py-24 lg:py-32">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionLabel index="02">About Silveroaks</SectionLabel>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Image plate */}
          <Reveal className="lg:col-span-5">
            <figure className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-hair">
                <img
                  src={aboutImg}
                  alt="A tidy workstation with keyboard and document scanner lit by cool cyan light"
                  loading="lazy"
                  className="aspect-[5/4] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-4 h-4 w-4 border-l border-t border-signal/70"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-signal/70"
                />
              </div>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="u-label text-[9px] text-muted/70">Fig. 01</span>
                <span className="h-px flex-1 bg-hair" />
                <span className="u-label text-[9px] text-muted/70">Workstation &amp; document desk</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-7 lg:pl-4">
            <Reveal delay={0.08}>
              <h2 className="font-display text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-fg">
                Technology Meets
                <br />
                Convenience.
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-7 max-w-[62ch] text-[16.5px] leading-[1.78] text-muted">
                Silveroaks NetCafe is dedicated to providing convenient internet access and
                professional digital services in a comfortable, technology-focused environment. Our
                goal is to make everyday digital tasks easier through reliable facilities, helpful
                support, and accessible technology solutions.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-10">
              <DrawRule />
              <ul className="mt-1">
                {POINTS.map((p) => (
                  <li
                    key={p.index}
                    className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-b border-hair py-5 transition-colors duration-300 hover:border-signal/40 sm:grid-cols-[auto_18ch_1fr] sm:items-baseline"
                  >
                    <span className="u-num text-[11px] text-signal">{p.index}</span>
                    <span className="font-display text-[15.5px] font-semibold tracking-[-0.01em] text-fg">
                      {p.title}
                    </span>
                    <span className="col-span-2 text-[14.5px] leading-[1.65] text-muted sm:col-span-1">
                      {p.body}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-hair bg-card/70 px-5 py-3">
                <Check className="h-4 w-4 text-signal" aria-hidden="true" />
                <span className="u-label text-[9.5px] text-frost">
                  Everyday digital tasks, made simpler
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
