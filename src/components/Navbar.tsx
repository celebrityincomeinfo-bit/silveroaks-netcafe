import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { scrollToSection, useActiveSection, useScrolled } from "@/hooks/useScroll";
import { Logo } from "@/components/primitives";
import { cn } from "@/utils/cn";

const IDS = siteConfig.nav.map((n) => n.id);

export default function Navbar() {
  const scrolled = useScrolled(24);
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-hair bg-ink/88 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="xl:pl-16">
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            aria-label={`${siteConfig.name} — home`}
            className="shrink-0"
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors duration-300",
                    isActive ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-px origin-center bg-signal transition-transform duration-400",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => go("contact")}
              className="group hidden items-center gap-2 rounded-full bg-signal px-5 py-2.5 font-display text-[13.5px] font-semibold text-ink transition-all duration-300 hover:bg-frost hover:shadow-[0_10px_28px_-14px_rgba(54,185,233,0.8)] sm:inline-flex"
            >
              Get In Touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-hair text-fg transition-colors duration-300 hover:border-signal/60 hover:text-signal lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile"
            initial={reduce ? undefined : { height: 0, opacity: 0 }}
            animate={reduce ? undefined : { height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-hair bg-ink/97 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-[1360px] px-5 pb-7 pt-3 sm:px-8">
              {siteConfig.nav.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={reduce ? undefined : { opacity: 0, y: 8 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}
                  onClick={() => go(item.id)}
                  className="flex w-full items-center justify-between border-b border-hair py-4 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="u-num text-[11px] text-signal">
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "font-display text-lg font-semibold transition-colors",
                        active === item.id ? "text-signal" : "text-fg",
                      )}
                    >
                      {item.label}
                    </span>
                  </span>
                  <span className="u-label text-[9px] text-muted/70">Go</span>
                </motion.button>
              ))}
              <button
                onClick={() => go("contact")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-signal px-6 py-3.5 font-display text-sm font-semibold text-ink"
              >
                Get In Touch
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
