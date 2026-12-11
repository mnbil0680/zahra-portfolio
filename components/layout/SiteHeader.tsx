"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { NavLink } from "@/components/ui/NavLink";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { logo } from "@/content/brand";
import { navItems, site } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";
import { cn } from "@/lib/cn";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-16 bg-wall/95 md:h-[72px]",
        "transition-[border-color] duration-[var(--dur-base)] ease-out",
        scrolled
          ? "border-b-[length:var(--stroke)] border-ink"
          : "border-b-[length:var(--stroke)] border-transparent"
      )}
    >
      <div className="page-shell flex h-full items-center justify-between gap-4 md:gap-6">
        <Link
          href={`/${lang}`}
          aria-label={site.name[lang]}
          className="inline-flex min-h-11 shrink-0 items-center"
        >
          <Image
            src={logo[lang].dark.src}
            alt=""
            width={logo[lang].dark.width}
            height={logo[lang].dark.height}
            sizes="200px"
            preload
            className="h-8 w-auto md:h-10"
          />
        </Link>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-8">
            <nav aria-label={dict.chrome.primaryNav} className="hidden items-center gap-10 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={localePath(lang, item.href)}
                label={dict.nav[item.key]}
                className="text-[1.125rem]"
              />
            ))}
          </nav>

          <LanguageSwitcher lang={lang} label={dict.chrome.switchLanguage} />

          <MobileMenu lang={lang} dict={dict} />
        </div>
      </div>
    </header>
  );
}
