import { site } from "@/lib/site";
import { getDictionary } from "@/content/dictionaries";
import { format, type Locale } from "@/lib/i18n";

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
        <div className="page-shell flex flex-col items-center gap-8 py-16 text-center md:flex-row md:justify-between md:text-start lg:py-20">
          <svg
            aria-hidden
            viewBox="0 0 96 48"
            className="h-12 w-24 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
          >
            <path d="M24 24c0-8 6-14 14-14 14 0 20 28 34 28 8 0 14-6 14-14s-6-14-14-14c-14 0-20 28-34 28-8 0-14-6-14-14Z" />
          </svg>

          <div className="space-y-2">
            <p className="font-display text-[1.75rem] font-semibold">{dict.footer.sayHello}</p>
            <a
              href={`mailto:${site.email}`}
              className="font-display text-[1.25rem] underline decoration-[3px] underline-offset-4"
            >
              {site.email}
            </a>
          </div>

          <ul className="flex items-center gap-6">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="font-display text-[1.0625rem] font-semibold underline decoration-[3px] underline-offset-4"
                  {...(s.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {s.label[lang]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-ink text-cream">
        <div className="page-shell flex flex-col items-center justify-between gap-3 py-5 text-small md:flex-row">
          <p>{format(dict.footer.copyright, { year, name: site.name[lang] })}</p>
          <a
            href="#main"
            className="inline-flex min-h-11 items-center gap-2 font-display font-semibold"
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
    </footer>
  );
}
