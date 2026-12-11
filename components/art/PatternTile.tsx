import { cn } from "@/lib/cn";

const variants = {
  hearts: "pattern-hearts",
  dots: "pattern-dots",
  lightning: "pattern-lightning",
  question: "pattern-question",
  diamond: "pattern-diamond",
  eyes: "pattern-eyes",
  exclaim: "pattern-exclaim",
  math: "pattern-math",
} as const;

export type PatternVariant = keyof typeof variants;

/** Decorative fill cell. Never contains text and never takes focus. */
export function PatternTile({
  variant,
  className,
}: {
  variant: PatternVariant;
  className?: string;
}) {
  return <div aria-hidden className={cn("rounded-none", variants[variant], className)} />;
}
