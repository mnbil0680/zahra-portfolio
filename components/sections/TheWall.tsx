import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { getWork } from "@/content/works";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { localePath } from "@/lib/i18n";
import { localizeWork } from "@/lib/localize";

/** Story chapter two — five real paintings, shown whole. */
export async function TheWall() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  const works = [
    getWork("iqra")!,
    getWork("perfect-depression")!,
    getWork("union")!,
    getWork("passion")!,
    getWork("liberation")!,
  ].map((work) => localizeWork(work, lang));

  return (
    <section aria-labelledby="wall-title" className="bg-wall-deep py-20 lg:py-28">
      <div className="page-shell">
        <Reveal>
          <div className="max-w-[62ch]">
            <p className="label text-[var(--fg-muted)]">{dict.story.galleryEyebrow}</p>
            <h2
              id="wall-title"
              className="mt-3 font-display text-h2 font-semibold [text-wrap:balance]"
            >
              {dict.story.galleryTitle}
            </h2>
            <p className="mt-5 text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
              {dict.story.galleryBody}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 columns-1 gap-8 md:columns-2 lg:gap-10">
          {works.map((work, i) => (
            <Reveal key={work.slug} delay={i * 0.05} className="mb-8 break-inside-avoid lg:mb-10">
              <Link href={localePath(lang, `/works/${work.slug}`)} className="group block">
                <div className="overflow-hidden border-[length:var(--stroke)] border-ink bg-cream p-3 shadow-canvas transition-[transform,box-shadow] duration-[var(--dur-base)] ease-out group-hover:-translate-y-1 group-hover:shadow-lift md:p-4">
                  <Image
                    src={work.image.src}
                    alt={work.image.alt}
                    width={work.image.width}
                    height={work.image.height}
                    sizes="(min-width: 1024px) 44vw, 92vw"
                    placeholder={work.image.blurDataURL ? "blur" : "empty"}
                    blurDataURL={work.image.blurDataURL}
                    className="h-auto w-full transition-transform duration-[var(--dur-base)] ease-out group-hover:scale-[1.015]"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display text-h3 font-semibold transition-colors duration-[var(--dur-fast)] group-hover:text-ruby">
                    {work.title}
                  </h3>
                  <p className="text-small text-[var(--fg-muted)]">
                    {[work.year, work.medium].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <p className="mt-2 max-w-[58ch] text-body text-[var(--fg-muted)] [text-wrap:pretty]">
                  {work.summary}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10">
            <Button href={localePath(lang, "/works")} variant="secondary">
              {dict.story.galleryCta}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
