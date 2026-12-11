import { CanvasFrame } from "@/components/art/CanvasFrame";
import { LightboxTrigger } from "@/components/gallery/LightboxTrigger";
import { PaletteStrip } from "@/components/gallery/PaletteStrip";
import { WorkAccent } from "@/components/gallery/WorkAccent";
import { WorkNav } from "@/components/gallery/WorkNav";
import type { Work } from "@/lib/types";

/** 7.3 — room band, info panel, palette, close-ups, verse, neighbours. */
export function WorkDetail({ work }: { work: Work }) {
  const allImages = [work.image, ...work.details];

  return (
    <div data-room={work.slug}>
      <section className="relative overflow-hidden bg-[var(--room-bg)] py-12 text-[var(--room-fg)] lg:py-20">
        <WorkAccent slug={work.slug} />

        <div className="page-shell relative grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LightboxTrigger images={allImages} label={`View ${work.title} full size`}>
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
            <p className="mt-3 text-small text-[var(--fg-muted)]">
              {[work.year, work.medium, work.dimensions].filter(Boolean).join(" · ")}
            </p>

            <div className="mt-8 space-y-4 text-body [text-wrap:pretty]">
              {work.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <PaletteStrip colors={work.palette} />
          </div>
        </div>
      </section>

      {work.text && <VerseSection text={work.text} />}

      <section aria-labelledby="details-title" className="page-shell py-20 lg:py-28">
        <h2 id="details-title" className="font-display text-h2 font-semibold">
          Details
        </h2>
        <p className="mt-3 max-w-[52ch] text-[var(--fg-muted)]">
          Closer views of the brushwork, the gold, and the small marks that only show up near the
          canvas.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {work.details.map((detail, i) => (
            <LightboxTrigger
              key={detail.src}
              images={allImages}
              startIndex={i + 1}
              label={`View detail ${i + 1} of ${work.title} full size`}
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

function VerseSection({ text }: { text: NonNullable<Work["text"]> }) {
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
