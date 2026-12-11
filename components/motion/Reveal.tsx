"use client";

import { useRef } from "react";
import { m, useInView } from "motion/react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  variant?: "up" | "fade" | "scale";
  className?: string;
};

const hidden = {
  up: { opacity: 0, y: 24, scale: 0.98 },
  fade: { opacity: 0, y: 0, scale: 1 },
  scale: { opacity: 0, y: 0, scale: 0.94 },
} as const;

const shown = { opacity: 1, y: 0, scale: 1 };

/**
 * A4 — reveals once when 20% of the element is in view. Uses useInView (a hook)
 * rather than whileInView so it does not depend on a lazy feature bundle.
 */
export function Reveal({ children, delay = 0, variant = "up", className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <m.div
      ref={ref}
      className={className}
      initial={hidden[variant]}
      animate={inView ? shown : hidden[variant]}
      transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1], delay: Math.min(delay, 0.3) }}
    >
      {children}
    </m.div>
  );
}
