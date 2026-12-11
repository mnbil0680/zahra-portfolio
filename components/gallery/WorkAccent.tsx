import type { RoomSlug } from "@/lib/types";

/**
 * Optional per-work accent (UI/UX §7.3). All decorative and CSS-only, so this
 * stays a server component and respects reduced motion through the global rule.
 */
export function WorkAccent({ slug }: { slug: RoomSlug }) {
  if (slug === "iqra") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="note absolute left-[12%] top-[30%] text-ink/70">
          <NoteGlyph />
        </div>
        <div className="note absolute right-[14%] top-[22%] text-ink/70">
          <NoteGlyph />
        </div>
        <div className="note absolute left-[22%] top-[62%] text-ink/70">
          <NoteGlyph />
        </div>
      </div>
    );
  }

  if (slug === "liberation") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="twinkle absolute left-[8%] top-[18%] block size-8 text-sunshine">
          <Sparkle />
        </span>
        <span className="twinkle absolute right-[10%] top-[34%] block size-6 text-sunshine">
          <Sparkle />
        </span>
        <span className="twinkle absolute left-[20%] bottom-[16%] block size-5 text-sunshine">
          <Sparkle />
        </span>
      </div>
    );
  }

  if (slug === "perfect-depression") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="balloon absolute left-[6%] top-[20%] block size-10 text-crimson">
          <Balloon />
        </span>
        <span className="balloon absolute right-[8%] top-[30%] block size-8 text-sunshine">
          <Balloon />
        </span>
      </div>
    );
  }

  return null;
}

function NoteGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  );
}

function Sparkle() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" fill="currentColor">
      <path d="M24 2c2 11 6 15 17 17-11 2-15 6-17 17-2-11-6-15-17-17 11-2 15-6 17-17Z" />
    </svg>
  );
}

function Balloon() {
  return (
    <svg viewBox="0 0 48 64" className="h-full w-full" fill="currentColor" stroke="var(--color-ink)" strokeWidth="2">
      <ellipse cx="24" cy="20" rx="16" ry="19" />
      <path d="M24 39v18" fill="none" />
      <path d="M20 40h8l-4 5Z" />
    </svg>
  );
}
