import { lang as rootLang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

/**
 * The language segment is the root layout's dynamic param, so any Server
 * Component can read it without prop drilling.
 */
export async function currentLocale(): Promise<Locale> {
  const value = await rootLang();
  return isLocale(value) ? value : defaultLocale;
}
