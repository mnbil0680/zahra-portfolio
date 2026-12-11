import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { works } from "@/content/works";
import { WorksExplorer } from "@/components/gallery/WorksExplorer";
import { getDictionary } from "@/content/dictionaries";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = getDictionary(lang);
  return pageMeta(lang, "/works", dict.meta.worksTitle, dict.meta.worksDescription);
}

export default async function WorksPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <section className="page-shell py-16 lg:py-24">
      <header className="max-w-[62ch]">
        <p className="label text-[var(--fg-muted)]">{dict.works.eyebrow}</p>
        <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
          {dict.works.title}
        </h1>
        <p className="mt-4 text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
          {dict.works.intro}
        </p>
      </header>

      <div className="mt-12">
        <WorksExplorer works={works} lang={lang} dict={dict} />
      </div>
    </section>
  );
}
