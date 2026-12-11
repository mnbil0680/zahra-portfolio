import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries/dictionary";
import { ar } from "@/content/dictionaries/ar";
import { en } from "@/content/dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

export type { Dictionary };
