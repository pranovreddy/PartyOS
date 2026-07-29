import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

/* Palette — mirrors src/styles/premium.css so TS and CSS never drift. */
export const P = {
  ink: "#0b0b0c",
  ink2: "#131316",
  ink3: "#1c1c20",
  gold: "#c9a227",
  goldHi: "#f3dfa0",
  goldLo: "#8c6b14",
  bone: "#faf8f3",
  slate: "#6b6963",
  metal:
    "linear-gradient(135deg, #8c6b14 0%, #c9a227 28%, #f3dfa0 50%, #c9a227 72%, #8c6b14 100%)",
} as const;

/** True when the visitor has asked the OS to reduce motion. */
export function useReducedMotionPref(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return reduced;
}

/** Wide-tracked micro-caps. The page's utility voice. */
export function Eyebrow({
  children,
  tone = "gold",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "gold" | "light" | "dark";
  className?: string;
}) {
  const color =
    tone === "gold" ? P.gold : tone === "light" ? "rgba(255,255,255,0.55)" : P.slate;

  return (
    <span className={`p-eyebrow inline-flex items-center gap-3 ${className}`} style={{ color }}>
      <span
        aria-hidden="true"
        className="h-px w-8"
        style={{ background: `linear-gradient(90deg, transparent, ${color})` }}
      />
      {children}
    </span>
  );
}

/** A gold hairline. Used as a structural divider, never as decoration. */
export function GoldRule({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-px w-full ${className}`}
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(201,162,39,0.55) 22%, rgba(243,223,160,0.75) 50%, rgba(201,162,39,0.55) 78%, transparent)",
      }}
    />
  );
}

/** Scroll-triggered reveal. Fires once; respects reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px -12% 0px" });
  const reduced = useReducedMotionPref();

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
