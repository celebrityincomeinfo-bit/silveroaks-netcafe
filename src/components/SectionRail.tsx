import { siteConfig } from "@/data/siteConfig";
import { scrollToSection, useActiveSection } from "@/hooks/useScroll";
import { cn } from "@/utils/cn";

const IDS = siteConfig.rail.map((r) => r.id);

/**
 * Persistent left channel rail (desktop only) — a console-style section index
 * with a live active-section indicator.
 */
export default function SectionRail() {
  const active = useActiveSection(IDS);

  return (
    <aside
      aria-label="Section index"
      className="fixed inset-y-0 left-0 z-40 hidden w-16 flex-col items-center border-r border-hair bg-ink/70 backdrop-blur-sm xl:flex"
    >
      <div className="h-[72px] w-full border-b border-hair" />

      <nav className="flex flex-1 flex-col items-center justify-center gap-6">
        {siteConfig.rail.map((item, i) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              title={item.label}
              aria-label={`Jump to ${item.label}`}
              aria-current={isActive ? "true" : undefined}
              className="group flex flex-col items-center gap-2 py-1"
            >
              <span
                className={cn(
                  "u-num text-[10px] transition-colors duration-300",
                  isActive ? "text-signal" : "text-muted/55 group-hover:text-fg",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "h-px transition-all duration-500",
                  isActive ? "w-7 bg-signal" : "w-3.5 bg-hair group-hover:w-5 group-hover:bg-frost/60",
                )}
              />
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col items-center gap-5 pb-7">
        <span className="hidden h-10 w-px bg-hair [@media(min-height:820px)]:block" />
        <span
          className="u-label hidden rotate-180 text-[9px] tracking-[0.4em] text-muted/60 [@media(min-height:820px)]:block"
          style={{ writingMode: "vertical-rl" }}
        >
          Silveroaks NetCafe
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
      </div>
    </aside>
  );
}
