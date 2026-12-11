import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { symbols } from "@/content/symbols";
import { works } from "@/content/works";
import { symbolGlyph } from "@/lib/glyphs";
import { Sticker } from "@/components/ui/Sticker";
import { getDictionary } from "@/content/dictionaries";
import { isLocale, localePath } from "@/lib/i18n";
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

  return (
    <div className="page-shell py-16 lg:py-24">
      <header className="max-w-[64ch]">
        <p className="label text-[var(--fg-muted)]">{dict.about.eyebrow}</p>
        <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
          {site.name[lang]}
        </h1>
        <p className="mt-6 text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
          {dict.about.intro}
        </p>
      </header>

      <div className="mt-16 grid gap-10 lg:grid-cols-12">
        <section aria-labelledby="statement-title" className="lg:col-span-7">
          <h2 id="statement-title" className="font-display text-h2 font-semibold">
            {dict.about.statementTitle}
          </h2>
          <div className="mt-6 space-y-4 text-body">
            {dict.about.statement.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-title" className="lg:col-span-5">
          <h2 id="process-title" className="font-display text-h2 font-semibold">
            {dict.about.processTitle}
          </h2>
          <ul className="mt-6 space-y-4">
            {dict.about.process.map((step) => (
              <li
                key={step}
                className="flex gap-3 border-b-[length:var(--stroke-thin)] border-ink/20 pb-4"
              >
                <Sticker variant="diamond" className="mt-1 h-5 w-5 shrink-0" strokeWidth={3} />
                <span className="text-body">{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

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
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
