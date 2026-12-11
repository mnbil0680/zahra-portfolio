"use client";

import Link from "next/link";
import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  languageName,
  localeCookie,
  localeCookieMaxAge,
  otherLocale,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * Links to the same page in the other language. A real <Link> keeps the URL
 * shareable and crawlable; the cookie only helps "/" remember the choice.
 */
export function LanguageSwitcher({
  lang,
  label,
  className,
}: {
  lang: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const target = otherLocale(lang);

  const segments = pathname.split("/");
  if (segments.length > 1) segments[1] = target;
  const href = segments.join("/") || `/${target}`;

  function remember() {
    document.cookie = `${localeCookie}=${target}; path=/; max-age=${localeCookieMaxAge}; samesite=lax`;
  }

  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      onClick={remember}
      aria-label={label}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full border-[length:var(--stroke)] border-ink bg-wall px-0 font-display text-[0.9375rem] font-semibold text-ink transition-colors duration-[var(--dur-fast)] hover:bg-wall-deep sm:w-auto sm:px-4",
        className
      )}
    >
      <Languages aria-hidden className="h-4 w-4" strokeWidth={2.5} />
      <span className="hidden sm:inline">{languageName(target)}</span>
    </Link>
  );
}
