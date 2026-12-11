"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** A5 — scroll-linked drift for decorative stickers. Desktop only; mount it inside a `hidden lg:block` wrapper. */
export function Parallax({
  speed = 0.2,
  children,
  className,
}: {
  speed?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40 * speed * 5, -40 * speed * 5]);

  return (
    <m.div ref={ref} style={{ y }} className={className} aria-hidden>
      {children}
    </m.div>
  );
}
