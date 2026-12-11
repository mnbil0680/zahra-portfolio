import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { certifications, portrait } from "@/content/artist";
import { symbols } from "@/content/symbols";
import { works } from "@/content/works";
import { symbolGlyph } from "@/lib/glyphs";
import { Sticker } from "@/components/ui/Sticker";
import { LightboxTrigger } from "@/components/gallery/LightboxTrigger";
import { getDictionary } from "@/content/dictionaries";
import { dirOf, format, isLocale, localePath } from "@/lib/i18n";
import { localizeImage } from "@/lib/localize";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = getDictionary(lang);
  return pageMeta(
    lang,
    "/about",
    dict.meta.aboutTitle,
    dict.meta.aboutDescription.replace("{name}", site.name[lang])
  );
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const certImages = certifications.map((cert) => localizeImage(cert.image, lang));

  return (
    <div className="page-shell py-16 lg:py-24">
      <header className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="max-w-[64ch] lg:col-span-8">
          <p className="label text-[var(--fg-muted)]">{dict.about.eyebrow}</p>
          <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
            {site.name[lang]}
          </h1>
          <p className="mt-3 font-display text-h3 text-[var(--fg-muted)]">{dict.about.roles}</p>
          <div className="mt-6 space-y-4 text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
            {dict.about.intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <figure className="w-full max-w-[18rem] border-[length:var(--stroke)] border-ink bg-cream p-3 shadow-canvas lg:col-span-4 lg:justify-self-end">
          <div className="relative aspect-[4/5] overflow-hidden bg-wall">
            <Image
              src={portrait.src}
              alt={portrait.alt[lang]}
              fill
              sizes="(min-width: 1024px) 18rem, 70vw"
              placeholder="blur"
              blurDataURL={portrait.blurDataURL}
              className="object-cover"
            />
          </div>
          <figcaption className="label mt-3 text-center text-[var(--fg-muted)]">
            {site.name[lang]}
          </figcaption>
        </figure>
      </header>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <section aria-labelledby="experience-title" className="lg:col-span-7">
          <h2 id="experience-title" className="font-display text-h2 font-semibold">
            {dict.about.experienceTitle}
          </h2>
          <ul className="mt-6 space-y-4">
            {dict.about.experience.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-b-[length:var(--stroke-thin)] border-ink/20 pb-4"
              >
                <Sticker variant="diamond" className="mt-1 h-5 w-5 shrink-0" strokeWidth={3} />
                <span className="text-body">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="exhibitions-title" className="lg:col-span-5">
          <h2 id="exhibitions-title" className="font-display text-h2 font-semibold">
            {dict.about.exhibitionsTitle}
          </h2>
          <p className="mt-4 text-body text-[var(--fg-muted)]">{dict.about.exhibitionsIntro}</p>
          <ul className="mt-6 space-y-3">
            {dict.about.exhibitions.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-b-[length:var(--stroke-thin)] border-ink/20 pb-3"
              >
                <Sticker variant="sparkle" className="mt-1 h-4 w-4 shrink-0" strokeWidth={3} />
                <span className="text-body">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="style-title">
          <h2 id="style-title" className="font-display text-h2 font-semibold">
            {dict.about.styleTitle}
          </h2>
          <div className="mt-6 space-y-4 text-body [text-wrap:pretty]">
            {dict.about.style.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="mission-title">
          <h2 id="mission-title" className="font-display text-h2 font-semibold">
            {dict.about.missionTitle}
          </h2>
          <div className="mt-6 space-y-4 text-body [text-wrap:pretty]">
            {dict.about.mission.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>
      </div>

      <section
        id="certifications"
        aria-labelledby="certifications-title"
        className="mt-24 scroll-mt-24"
      >
        <h2 id="certifications-title" className="font-display text-h2 font-semibold">
          {dict.about.certificationsTitle}
        </h2>
        <p className="mt-4 max-w-[60ch] text-body-lg text-[var(--fg-muted)]">
          {dict.about.certificationsIntro}
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, i) => {
            const image = localizeImage(cert.image, lang);
            return (
              <li
                key={cert.image.src}
                className="border-[length:var(--stroke)] border-ink bg-cream p-3"
              >
                <LightboxTrigger
                  images={certImages}
                  startIndex={i}
                  label={format(dict.work.viewFullSize, { title: cert.title[lang] })}
                  labels={dict.viewer}
                  dir={dirOf(lang)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-[length:var(--stroke-thin)] border-ink/20 bg-wall">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 640px) 45vw, 90vw"
                      placeholder="blur"
                      blurDataURL={image.blurDataURL}
                      className="object-contain"
                    />
                  </div>
                </LightboxTrigger>
                <p className="mt-3 text-small font-semibold">{cert.title[lang]}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="atlas-title" className="mt-24">
        <h2 id="atlas-title" className="font-display text-h2 font-semibold">
          {dict.about.atlasTitle}
        </h2>
        <p className="mt-4 max-w-[60ch] text-body-lg text-[var(--fg-muted)]">
          {dict.about.atlasIntro}
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {symbols.map((symbol) => {
            const seenIn = works.filter((work) => symbol.works.includes(work.slug));
            return (
              <li
                key={symbol.key}
                className="flex gap-4 border-[length:var(--stroke)] border-ink bg-cream p-5"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full border-[length:var(--stroke)] border-ink bg-wall">
                  <Sticker
                    variant={symbolGlyph[symbol.key]}
                    className="h-6 w-6"
                    strokeWidth={2.5}
                  />
                </span>
                <div>
                  <h3 className="font-display text-h3 font-semibold">{symbol.label[lang]}</h3>
                  <p className="mt-1 text-small text-[var(--fg-muted)]">{symbol.note[lang]}</p>
                  {seenIn.length > 0 && (
                    <p className="mt-2 text-small">
                      {seenIn.map((work, i) => (
                        <span key={work.slug}>
                          {i > 0 && ", "}
                          <Link
                            href={localePath(lang, `/works/${work.slug}`)}
                            className="font-semibold underline decoration-2 underline-offset-2"
                          >
                            {work.title[lang]}
                          </Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
