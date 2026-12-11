import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWork, works } from "@/content/works";
import { WorkDetail } from "@/components/sections/WorkDetail";
import { isLocale } from "@/lib/i18n";
import { localizeWork } from "@/lib/localize";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const work = getWork(slug);
  if (!isLocale(lang) || !work) return {};

  const meta = pageMeta(lang, `/works/${work.slug}`, work.title[lang], work.summary[lang]);
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [
        {
          url: work.image.src,
          width: work.image.width,
          height: work.image.height,
          alt: work.image.alt[lang],
        },
      ],
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const work = getWork(slug);
  if (!work) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: work.title[lang],
    creator: { "@type": "Person", name: site.name[lang] },
    artform: "Painting",
    artMedium: "Acrylic",
    artworkSurface: "Canvas",
    inLanguage: lang,
    image: `${site.url}${work.image.src}`,
    dateCreated: work.year?.toString(),
    description: work.summary[lang],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <WorkDetail
        work={localizeWork(work, lang)}
        subtitle={lang === "ar" ? work.title.en : undefined}
      />
    </>
  );
}
