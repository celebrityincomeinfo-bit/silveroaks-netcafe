import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Scroll-reveal wrapper — elements "seat" into place rather than float. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A hairline rule that draws itself in on scroll. */
export function DrawRule({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  if (reduce) return <span className={cn("block h-px w-full bg-hair", className)} />;

  return (
    <motion.span
      className={cn("block h-px w-full origin-left bg-hair", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: EASE }}
    />
  );
}

/** Screen-printed panel label: index + rule + caption. */
export function SectionLabel({
  index,
  children,
  className,
}: {
  index: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 sm:gap-4", className)}>
      <span className="u-label text-signal">{index}</span>
      <span className="h-px w-6 bg-hair sm:w-10" />
      <span className="u-label text-muted">{children}</span>
      <span className="hidden h-px flex-1 bg-hair sm:block" />
    </div>
  );
}

/** Silveroaks mark: a signal trace resolving into a node. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-8 w-8 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="1.25"
          y="1.25"
          width="29.5"
          height="29.5"
          rx="7"
          fill="#141F30"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
        />
        <path
          d="M6.5 22.5 L13 9.8 L17.2 18.4 L25.2 11.4"
          stroke="#36B9E9"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="25.2" cy="11.4" r="2.6" fill="#A5D8E8" />
        <circle cx="6.5" cy="22.5" r="1.5" fill="#36B9E9" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-bold tracking-[-0.01em] text-fg">
            Silveroaks
          </span>
          <span className="u-label mt-1 text-[9px] tracking-[0.34em] text-signal">NETCAFE</span>
        </span>
      )}
    </span>
  );
}

/** Primary / secondary button primitives. */
export function ButtonPrimary({
  children,
  href,
  onClick,
  type = "button",
  className,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full bg-signal px-6 py-3.5",
    "font-display text-[14px] font-semibold tracking-[-0.01em] text-ink",
    "transition-all duration-300 hover:bg-frost hover:shadow-[0_10px_30px_-12px_rgba(54,185,233,0.7)]",
    "active:translate-y-px",
    className,
  );
  if (href)
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function ButtonGhost({
  children,
  href,
  onClick,
  className,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full border border-hair bg-white/[0.03] px-6 py-3.5",
    "font-display text-[14px] font-semibold tracking-[-0.01em] text-fg backdrop-blur-sm",
    "transition-all duration-300 hover:border-signal/60 hover:bg-signal/[0.08] hover:text-frost",
    "active:translate-y-px",
    className,
  );
  if (href)
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
