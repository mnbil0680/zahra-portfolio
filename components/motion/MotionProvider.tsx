"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/**
 * LazyMotion + domAnimation keeps the motion bundle small; `strict` forbids
 * accidental `motion.*` imports. MotionConfig honours the OS reduced-motion
 * preference and keeps opacity changes only.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
