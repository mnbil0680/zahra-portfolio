import Link from "next/link";
import Image from "next/image";
import { neighbours } from "@/content/works";
import { ArrowNav } from "@/components/gallery/ArrowNav";

/** Previous / next painting plus keyboard ← / →. */
export function WorkNav({ currentSlug }: { currentSlug: string }) {
  const { prev, next } = neighbours(currentSlug);

  return (
    <nav aria-label="Other works" className="border-t-[length:var(--stroke)] border-ink">
      <ArrowNav prev={`/works/${prev.slug}`} next={`/works/${next.slug}`} />
      <div className="page-shell grid gap-px py-10 sm:grid-cols-2 lg:py-14">
        <Link
          href={`/works/${prev.slug}`}
          className="group flex items-center gap-4 p-2 transition-colors duration-[var(--dur-fast)] hover:bg-wall-deep"
        >
          <Image
            src={prev.image.src}
            alt=""
            width={prev.image.width}
            height={prev.image.height}
            sizes="96px"
            className="h-16 w-16 shrink-0 border-[length:var(--stroke)] border-ink object-cover"
          />
          <span>
            <span className="block text-label uppercase tracking-[0.08em] text-[var(--fg-muted)]">
              ← Previous
            </span>
            <span className="font-display text-h3 font-semibold">{prev.title}</span>
          </span>
        </Link>

        <Link
          href={`/works/${next.slug}`}
          className="group flex items-center justify-start gap-4 p-2 transition-colors duration-[var(--dur-fast)] hover:bg-wall-deep sm:justify-end sm:text-end"
        >
          <span className="sm:order-2">
            <Image
              src={next.image.src}
              alt=""
              width={next.image.width}
              height={next.image.height}
              sizes="96px"
              className="h-16 w-16 shrink-0 border-[length:var(--stroke)] border-ink object-cover"
            />
          </span>
          <span>
            <span className="block text-label uppercase tracking-[0.08em] text-[var(--fg-muted)]">
              Next →
            </span>
            <span className="font-display text-h3 font-semibold">{next.title}</span>
          </span>
        </Link>
      </div>
    </nav>
  );
}
