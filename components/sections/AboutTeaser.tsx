import Link from "next/link";
import { PatternTile } from "@/components/art/PatternTile";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { format, localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

/** 7.1 C — statement, symbol row follows. */
export async function AboutTeaser() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  return (
    <section aria-labelledby="about-teaser-title" className="bg-wall-deep py-24 lg:py-32">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <PatternTile variant="eyes" className="aspect-square w-full max-w-md" />
        </div>

        <div className="lg:col-span-7">
          <h2 id="about-teaser-title" className="font-display text-h2 font-semibold">
            {dict.aboutTeaser.title}
          </h2>
          <p className="mt-6 max-w-[60ch] text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
            {format(dict.aboutTeaser.body, { name: site.name[lang] })}
          </p>
          <Link
            href={localePath(lang, "/about")}
            className="mt-8 inline-flex min-h-11 items-center font-display text-[1.0625rem] font-semibold underline decoration-[3px] underline-offset-4 hover:text-ruby"
          >
            {dict.aboutTeaser.readMore}{" "}
            <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
