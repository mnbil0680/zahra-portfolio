import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { logo } from "@/content/brand";
import { site, navItems } from "@/lib/site";
import { getDictionary } from "@/content/dictionaries";
import { format, localePath, type Locale } from "@/lib/i18n";

/**
 * Cache Components blocks reading the clock during prerender, so the year is
 * cached explicitly. A rebuild picks up the new year.
 */
async function currentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ lang }: { lang: Locale }) {
  const year = await currentYear();
  const dict = getDictionary(lang);

  return (
    <footer className="mt-auto">
      <div className="bg-crimson text-cream">
        <div className="page-shell grid gap-10 py-14 lg:grid-cols-12 lg:items-end lg:py-16">
          <div className="lg:col-span-8">
            <p className="label text-cream/75">{dict.footer.sayHello}</p>
            <p className="mt-3 max-w-[20ch] font-display text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] font-semibold leading-[1.05] [text-wrap:balance]">
              {dict.footer.ctaTitle}
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center font-display text-[1.0625rem] font-semibold underline decoration-[3px] underline-offset-4 transition-colors duration-[var(--dur-fast)] hover:text-sunshine sm:text-[1.125rem]"
            >
              {site.email}
            </a>
            <p className="label mt-6 text-cream/75">{dict.footer.socialLabel}</p>
            <SocialLinks lang={lang} className="mt-3" />
          </div>
        </div>
      </div>

      <div className="bg-ink text-cream">
        <div className="page-shell grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src={logo[lang].light.src}
              alt=""
              width={logo[lang].light.width}
              height={logo[lang].light.height}
              sizes="200px"
              className="h-9 w-auto"
            />
            <span className="sr-only">{site.name[lang]}</span>
            <p className="mt-4 max-w-[32ch] text-body text-cream/75">{site.tagline[lang]}</p>
            <p className="mt-3 text-small text-cream/60">{site.location[lang]}</p>
          </div>

          <nav aria-label={dict.footer.exploreTitle} className="md:col-span-3">
            <p className="label text-cream/60">{dict.footer.exploreTitle}</p>
            <ul className="mt-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(lang, item.href)}
                    className="inline-flex min-h-11 items-center font-display text-[1.0625rem] font-medium text-cream/90 transition-colors duration-[var(--dur-fast)] hover:text-sunshine"
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label text-cream/60">{dict.footer.contactTitle}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 flex w-fit min-h-11 items-center font-display text-[1.0625rem] font-medium underline decoration-[3px] underline-offset-4 transition-colors duration-[var(--dur-fast)] hover:text-sunshine"
            >
              {site.email}
            </a>
            <a
              href={site.phone.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex w-fit min-h-11 items-center gap-2 font-display text-[1.0625rem] font-medium underline decoration-[3px] underline-offset-4 transition-colors duration-[var(--dur-fast)] hover:text-sunshine"
            >
              <SocialIcon name="whatsapp" className="h-5 w-5 shrink-0 text-cream/75" />
              <span dir="ltr">{site.phone.display}</span>
            </a>
            <p className="text-small text-cream/60">{site.location[lang]}</p>
          </div>
        </div>

        <div className="border-t border-cream/15">
          <div className="page-shell flex flex-col items-center justify-between gap-3 py-5 text-small text-cream/70 md:flex-row">
            <p>{format(dict.footer.copyright, { year, name: site.name[lang] })}</p>
            <a
              href="#main"
              className="inline-flex min-h-11 items-center gap-2 font-display font-semibold text-cream/90 transition-colors duration-[var(--dur-fast)] hover:text-sunshine"
            >
              {dict.chrome.backToTop}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
