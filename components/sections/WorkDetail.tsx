import { CanvasFrame } from "@/components/art/CanvasFrame";
import { LightboxTrigger } from "@/components/gallery/LightboxTrigger";
import { PaletteStrip } from "@/components/gallery/PaletteStrip";
import { WorkAccent } from "@/components/gallery/WorkAccent";
import { WorkNav } from "@/components/gallery/WorkNav";
import type { LocalizedWork } from "@/lib/types";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { dirOf, format } from "@/lib/i18n";
import { metaLine } from "@/lib/localize";

/** 7.3 — room band, info panel, palette, close-ups, verse, neighbours. */
export async function WorkDetail({ work, subtitle }: { work: LocalizedWork; subtitle?: string }) {
  const lang = await currentLocale();
  const dict = getDictionary(lang);
  const allImages = [work.image, ...work.details];

  return (
    <div data-room={work.slug}>
      <section className="relative overflow-hidden bg-[var(--room-bg)] py-12 text-[var(--room-fg)] lg:py-20">
        <WorkAccent slug={work.slug} />

        <div className="page-shell relative grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LightboxTrigger
              images={allImages}
              label={format(dict.work.viewFullSize, { title: work.title })}
              labels={dict.viewer}
              dir={dirOf(lang)}
            >
              <CanvasFrame
                image={work.image}
                preload
                interactive
                sizes="(min-width:1024px) 58vw, 100vw"
                className="mx-auto max-h-[80svh]"
              />
            </LightboxTrigger>
          </div>

          <div className="bg-cream p-6 text-ink lg:col-span-5 lg:p-10">
            <h1 className="font-display text-display-lg font-semibold">{work.title}</h1>
            {subtitle && (
              <p lang="en" dir="ltr" className="mt-1 font-display text-h3 text-[var(--fg-muted)]">
                {subtitle}
              </p>
            )}
            <p className="mt-3 text-small text-[var(--fg-muted)]">
              {metaLine(work.year, work.medium, work.dimensions)}
            </p>

            <div className="mt-8 space-y-4 text-body [text-wrap:pretty]">
              {work.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <PaletteStrip colors={work.palette} labels={dict.work} />
          </div>
        </div>
      </section>

      {work.text && <VerseSection text={work.text} />}

      <section aria-labelledby="details-title" className="page-shell py-20 lg:py-28">
        <h2 id="details-title" className="font-display text-h2 font-semibold">
          {dict.work.detailsTitle}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[var(--fg-muted)]">{dict.work.detailsIntro}</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {work.details.map((detail, i) => (
            <LightboxTrigger
              key={detail.src}
              images={allImages}
              startIndex={i + 1}
              label={format(dict.work.viewDetail, { n: i + 1, title: work.title })}
              labels={dict.viewer}
              dir={dirOf(lang)}
            >
              <CanvasFrame image={detail} sizes="(min-width:640px) 45vw, 92vw" interactive />
            </LightboxTrigger>
          ))}
        </div>
      </section>

      <WorkNav currentSlug={work.slug} />
    </div>
  );
}

function VerseSection({ text }: { text: NonNullable<LocalizedWork["text"]> }) {
  return (
    <section aria-labelledby="verse-title" className="bg-cream py-16 lg:py-24">
      <div className="page-shell max-w-3xl text-center">
        <h2 id="verse-title" className="font-display text-h3 font-semibold">
          {text.reference}
        </h2>
        <p
          lang={text.lang}
          dir={text.dir}
          className="mx-auto mt-8 max-w-[46ch] font-[family-name:var(--font-quran)] text-[clamp(1.5rem,1.2rem+1.5vw,2.25rem)] leading-[2.1] text-ink"
        >
          {text.value}
        </p>
      </div>
    </section>
  );
}
