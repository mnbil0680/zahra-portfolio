import type { MetadataRoute } from "next";
import { works } from "@/content/works";
import { locales, localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const paths = ["/", "/works", "/about", "/contact", ...works.map((w) => `/works/${w.slug}`)];

  // `lastModified` is omitted on purpose: Cache Components blocks reading the
  // clock during prerender, and a stale pull date is worse than none.
  return locales.flatMap((lang) =>
    paths.map((path) => ({
      url: `${base}${localePath(lang, path)}`,
      alternates: {
        languages: {
          ar: `${base}${localePath("ar", path)}`,
          en: `${base}${localePath("en", path)}`,
        },
      },
    }))
  );
}
