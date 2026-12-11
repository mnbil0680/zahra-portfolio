import Link from "next/link";
import Image from "next/image";
import { neighbours } from "@/content/works";
import { ArrowNav } from "@/components/gallery/ArrowNav";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { dirOf, localePath } from "@/lib/i18n";
import { localizeWork } from "@/lib/localize";

/** Previous / next painting plus keyboard ← / →. */
export async function WorkNav({ currentSlug }: { currentSlug: string }) {
  const lang = await currentLocale();
  const dict = getDictionary(lang);
  const { prev, next } = neighbours(currentSlug);
  const prevWork = localizeWork(prev, lang);
  const nextWork = localizeWork(next, lang);

  return (
    <nav
      aria-label={dict.work.otherWorks}
      className="border-t-[length:var(--stroke)] border-ink"
    >
      <ArrowNav
        prev={localePath(lang, `/works/${prev.slug}`)}
        next={localePath(lang, `/works/${next.slug}`)}
        dir={dirOf(lang)}
      />
      <div className="page-shell grid gap-px py-10 sm:grid-cols-2 lg:py-14">
        <Link
          href={localePath(lang, `/works/${prev.slug}`)}
          className="group flex items-center gap-4 p-2 transition-colors duration-[var(--dur-fast)] hover:bg-wall-deep"
        >
          <Image
            src={prevWork.image.src}
            alt=""
            width={prevWork.image.width}
            height={prevWork.image.height}
            sizes="96px"
            className="h-16 w-16 shrink-0 border-[length:var(--stroke)] border-ink object-cover"
          />
          <span>
            <span className="block label text-[var(--fg-muted)]">
              <span aria-hidden className="inline-block rtl:-scale-x-100">←</span>{" "}
              {dict.work.previous}
            </span>
            <span className="font-display text-h3 font-semibold">{prevWork.title}</span>
          </span>
        </Link>

        <Link
          href={localePath(lang, `/works/${next.slug}`)}
          className="group flex items-center justify-start gap-4 p-2 transition-colors duration-[var(--dur-fast)] hover:bg-wall-deep sm:justify-end sm:text-end rtl:sm:text-start"
        >
          <span className="sm:order-2">
            <Image
              src={nextWork.image.src}
              alt=""
              width={nextWork.image.width}
              height={nextWork.image.height}
              sizes="96px"
              className="h-16 w-16 shrink-0 border-[length:var(--stroke)] border-ink object-cover"
            />
          </span>
          <span>
            <span className="block label text-[var(--fg-muted)]">
              {dict.work.next}{" "}
              <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
            </span>
            <span className="font-display text-h3 font-semibold">{nextWork.title}</span>
          </span>
        </Link>
      </div>
    </nav>
  );
}
