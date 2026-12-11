import { cn } from "@/lib/cn";

const bands = [
  { fill: "var(--color-ruby)", scale: 1 },
  { fill: "var(--color-flame)", scale: 0.86 },
  { fill: "var(--color-orange)", scale: 0.72 },
  { fill: "var(--color-ochre)", scale: 0.58 },
] as const;

const FLAME =
  "M100 0 C130 40 190 90 190 170 C190 230 150 260 100 260 C50 260 10 230 10 170 C10 90 70 40 100 0Z";

/** Four nested flame bands (Aura). Decorative only. */
export function AuraHalo({ className, breathing = false }: { className?: string; breathing?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 270"
      className={cn("pointer-events-none", breathing && "aura-breathe", className)}
    >
      {bands.map((band) => (
        <path
          key={band.fill}
          d={FLAME}
          fill={band.fill}
          transform={`translate(100 130) scale(${band.scale}) translate(-100 -130)`}
        />
      ))}
    </svg>
  );
}
