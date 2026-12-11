import type { Locale } from "@/lib/i18n";
import type { ImageSource, LocalizedWork, ResolvedImage, Work } from "@/lib/types";

export function localizeImage(image: ImageSource, lang: Locale): ResolvedImage {
  return {
    src: image.src,
    width: image.width,
    height: image.height,
    blurDataURL: image.blurDataURL,
    alt: image.alt[lang],
  };
}

export function localizeWork(work: Work, lang: Locale): LocalizedWork {
  return {
    ...work,
    title: work.title[lang],
    medium: work.medium[lang],
    summary: work.summary[lang],
    story: work.story[lang],
    image: localizeImage(work.image, lang),
    details: work.details.map((detail) => localizeImage(detail, lang)),
  };
}

/** "2025 · Acrylic on canvas · 60 × 80 cm" — skips missing values. */
export const metaLine = (...parts: Array<string | number | undefined>): string =>
  parts.filter(Boolean).join(" · ");
