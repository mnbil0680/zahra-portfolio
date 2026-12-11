"use client";

import { useRef } from "react";
import { m, useInView } from "motion/react";
import { RayBurst } from "@/components/art/RayBurst";

/**
 * A2 (burst reveal) and A3 (gentle sway, paused offscreen). The sway lives on
 * the inner CSS layer so it never fights the transform Motion animates.
 */
export function HeroBurst() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.05 });

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-full origin-bottom [mask-image:linear-gradient(to_top,black_52%,transparent_100%)] lg:h-[130%] lg:[mask-image:none]"
    >
      <m.div
        initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 origin-bottom"
      >
        <RayBurst className="ray-sway h-full w-full" style={{ animationPlayState: inView ? "running" : "paused" }} />
      </m.div>
    </div>
  );
}
