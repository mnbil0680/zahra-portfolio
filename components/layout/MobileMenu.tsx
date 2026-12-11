"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "@/components/ui/NavLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { logo } from "@/content/brand";
import { navItems, site } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

/**
 * Full-screen sheet on mobile. Native <dialog> gives focus trapping, ESC and
 * an inert background for free (A13).
 */
export function MobileMenu({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full border-[length:var(--stroke)] border-ink bg-wall px-0 font-display text-[1rem] font-semibold text-ink sm:w-auto sm:px-4"
      >
        <Menu aria-hidden className="h-5 w-5" strokeWidth={2.5} />
        <span className="hidden sm:inline">{dict.chrome.menu}</span>
      </button>

      <dialog
        ref={ref}
        aria-label={dict.chrome.siteMenu}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-sunshine p-0 text-ink backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col">
          <div className="page-shell flex h-16 items-center justify-between">
            <Image
              src={logo[lang].dark.src}
              alt=""
              width={logo[lang].dark.width}
              height={logo[lang].dark.height}
              sizes="180px"
              className="h-8 w-auto"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-[length:var(--stroke)] border-ink bg-cream"
            >
              <X aria-hidden className="h-5 w-5" strokeWidth={2.5} />
              <span className="sr-only">{dict.chrome.closeMenu}</span>
            </button>
          </div>

          <nav
            aria-label={dict.chrome.mobileNav}
            className="page-shell flex flex-1 flex-col justify-center gap-8"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={localePath(lang, item.href)}
                label={dict.nav[item.key]}
                onNavigate={() => setOpen(false)}
                className="text-[2.5rem] leading-tight"
              />
            ))}
            <a
              href={`mailto:${site.email}`}
              className="mt-6 font-display text-[1.25rem] font-semibold underline decoration-[3px] underline-offset-4"
            >
              {site.email}
            </a>
            <SocialLinks lang={lang} className="mt-1" />
            <LanguageSwitcher
              lang={lang}
              label={dict.chrome.switchLanguage}
              className="mt-2 self-start"
            />
          </nav>
        </div>
      </dialog>
    </div>
  );
}
