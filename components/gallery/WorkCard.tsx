import Link from "next/link";
import Image from "next/image";
import type { LocalizedWork } from "@/lib/types";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * One painting on the wall. Spans live at the call site so the card can be
 * wrapped in a Reveal without duplicating grid classes.
 */
export function WorkCard({
  work,
  sizes,
  lang,
  className,
}: {
  work: LocalizedWork;
  sizes: string;
  lang: Locale;
  className?: string;
}) {
  const { image } = work;

  return (
    <article className={cn("group relative h-full", className)} data-room={work.slug}>
      <Link
        href={localePath(lang, `/works/${work.slug}`)}
        aria-label={`${work.title} — ${work.medium}`}
        className="flex h-full flex-col border-[length:var(--stroke)] border-ink bg-[var(--room-bg)] p-4 transition-[transform,border-color] duration-[var(--dur-base)] ease-out group-hover:border-crimson active:scale-[0.98] md:p-6"
      >
        <div
          className="relative w-full overflow-hidden bg-cream shadow-canvas"
          style={{ aspectRatio: `${image.width} / ${image.height}` }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL}
            className="h-full w-full object-contain transition-transform duration-[var(--dur-base)] ease-out group-hover:scale-[1.04]"
          />
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-4 text-[var(--room-fg)]">
          <h3 className="font-display text-h3 font-semibold">{work.title}</h3>
          <p className="text-small">{[work.year, work.medium].filter(Boolean).join(" · ")}</p>
        </div>
      </Link>

      {/* A6 — heart pops on hover. Decorative. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -end-3 -top-3 size-10 scale-0 -rotate-12 transition-transform duration-[var(--dur-pop)] ease-pop group-hover:scale-100 group-hover:rotate-0"
      >
        <svg viewBox="0 0 48 48" className="h-full w-full">
          <path
            d="M24 42C6 30 8 12 20 14c2 .4 4 2 4 4 0-2 2-3.6 4-4 12-2 14 16-4 28Z"
            fill="var(--color-crimson)"
            stroke="var(--color-ink)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </article>
  );
}
