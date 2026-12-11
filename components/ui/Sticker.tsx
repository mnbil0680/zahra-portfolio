import { cn } from "@/lib/cn";

export type StickerVariant =
  | "heart"
  | "sparkle"
  | "dot"
  | "infinity"
  | "note"
  | "eye"
  | "question"
  | "lightning"
  | "diamond";

const fills: Record<StickerVariant, string> = {
  heart: "var(--color-crimson)",
  sparkle: "var(--color-sunshine)",
  dot: "var(--color-cream)",
  infinity: "none",
  note: "var(--color-ink)",
  eye: "var(--color-cream)",
  question: "none",
  lightning: "var(--color-sunshine)",
  diamond: "var(--color-sky)",
};

/**
 * Painted decorations. Always decorative: `aria-hidden` is baked in so a
 * Sticker can never carry meaning on its own.
 */
export function Sticker({
  variant,
  className,
  strokeWidth = 3,
}: {
  variant: StickerVariant;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      className={cn("h-10 w-10", className)}
      fill={fills[variant]}
      stroke="var(--color-ink)"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {variant === "heart" && (
        <path d="M24 42C6 30 8 12 20 14c2 .4 4 2 4 4 0-2 2-3.6 4-4 12-2 14 16-4 28Z" />
      )}
      {variant === "dot" && <circle cx="24" cy="24" r="12" fill="var(--color-cream)" />}
      {variant === "sparkle" && (
        <path d="M24 4c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16Z" />
      )}
      {variant === "infinity" && (
        <path d="M14 24c0-6 8-6 10 0s10 6 10 0-10-6-10 0-10 6-10 0Z" strokeWidth={strokeWidth + 1} />
      )}
      {variant === "note" && (
        <>
          <path d="M20 34V12l16-4v22" strokeWidth={strokeWidth} />
          <circle cx="16" cy="34" r="5" />
          <circle cx="32" cy="30" r="5" />
        </>
      )}
      {variant === "eye" && (
        <>
          <path d="M4 24c6-9 14-13 20-13s14 4 20 13c-6 9-14 13-20 13S10 33 4 24Z" fill="var(--color-cream)" />
          <circle cx="24" cy="24" r="6" />
        </>
      )}
      {variant === "question" && (
        <path d="M18 18a7 7 0 1 1 9 6.7c-1.6.7-2.4 1.9-2.4 3.6v2M24.6 37.5v.1" stroke="var(--color-gold)" strokeWidth={strokeWidth + 1} />
      )}
      {variant === "lightning" && <path d="M28 4 12 28h12l-4 16 16-24H24Z" />}
      {variant === "diamond" && <path d="M24 6 40 24 24 42 8 24Z" />}
    </svg>
  );
}
