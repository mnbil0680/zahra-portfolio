import type { MetadataRoute } from "next";
import { works } from "@/content/works";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");

  // `lastModified` is omitted on purpose: Cache Components blocks reading the
  // clock during prerender, and a stale pull date is worse than none.
  return [
    { url: base },
    { url: `${base}/works` },
    { url: `${base}/about` },
    { url: `${base}/contact` },
    ...works.map((work) => ({ url: `${base}/works/${work.slug}` })),
  ];
}
