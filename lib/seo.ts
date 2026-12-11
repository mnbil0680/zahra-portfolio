import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";

/**
 * Per-page metadata with a locale-prefixed canonical and hreflang pairs, so
 * /ar/works and /en/works point search engines at each other.
 */
export function pageMeta(
  lang: Locale,
  path: string,
  title: string,
  description: string
): Metadata {
  const canonical = localePath(lang, path);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: localePath("ar", path),
        en: localePath("en", path),
        "x-default": localePath("ar", path),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: lang === "ar" ? "ar_AR" : "en_US",
    },
  };
}
