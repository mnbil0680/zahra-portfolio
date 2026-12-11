import Image from "next/image";
import Link from "next/link";
import { Sticker } from "@/components/ui/Sticker";
import { Reveal } from "@/components/motion/Reveal";
import { portrait } from "@/content/artist";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { localePath } from "@/lib/i18n";

/** Story chapter one — the artist, her portrait and the numbers that matter. */
export async function AboutTeaser() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  return (
    <section aria-labelledby="about-teaser-title" className="page-shell py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal variant="scale" className="lg:col-span-5">
          <figure className="relative mx-auto max-w-[21rem]">
            <div className="rotate-[-1.5deg] border-[length:var(--stroke)] border-ink bg-cream p-3 shadow-canvas">
              <div className="relative aspect-[4/5] overflow-hidden bg-wall">
                <Image
                  src={portrait.src}
                  alt={portrait.alt[lang]}
                  fill
                  sizes="(min-width: 1024px) 21rem, 80vw"
                  placeholder="blur"
                  blurDataURL={portrait.blurDataURL}
                  className="object-cover"
                />
              </div>
            </div>
            <Sticker
              variant="heart"
              className="absolute -end-5 -top-5 h-12 w-12 drop-shadow-[0_2px_0_rgba(20,17,15,0.2)]"
            />
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="label text-[var(--fg-muted)]">{dict.story.aboutEyebrow}</p>
            <h2
              id="about-teaser-title"
              className="mt-3 font-display text-h2 font-semibold [text-wrap:balance]"
            >
              {dict.story.aboutTitle}
            </h2>
            <p className="mt-5 max-w-[62ch] text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
              {dict.story.aboutBody}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-y-[length:var(--stroke-thin)] border-ink/25 py-6">
              {dict.story.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-small text-[var(--fg-muted)]">{stat.label}</dt>
                  <dd className="mt-1 font-display text-h2 font-semibold text-crimson">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href={localePath(lang, "/about")}
              className="mt-6 inline-flex min-h-11 items-center font-display text-[1.0625rem] font-semibold underline decoration-[3px] underline-offset-4 hover:text-ruby"
            >
              {dict.story.aboutCta}{" "}
              <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
