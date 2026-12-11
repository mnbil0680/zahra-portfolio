import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWork, works } from "@/content/works";
import { WorkDetail } from "@/components/sections/WorkDetail";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};

  return {
    title: work.title,
    description: work.summary,
    alternates: { canonical: `/works/${work.slug}` },
    openGraph: {
      title: `${work.title} · ${site.artistName}`,
      description: work.summary,
      images: [
        {
          url: work.image.src,
          width: work.image.width,
          height: work.image.height,
          alt: work.image.alt,
        },
      ],
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: work.title,
    creator: { "@type": "Person", name: site.artistName },
    artform: "Painting",
    artMedium: "Acrylic",
    artworkSurface: "Canvas",
    image: `${site.url}${work.image.src}`,
    dateCreated: work.year?.toString(),
    description: work.summary,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <WorkDetail work={work} />
    </>
  );
}
