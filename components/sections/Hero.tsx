import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Sticker } from "@/components/ui/Sticker";
import { CanvasFrame } from "@/components/art/CanvasFrame";
import { AuraHalo } from "@/components/art/AuraHalo";
import { HeroBurst } from "@/components/sections/HeroBurst";
import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { featuredWork } from "@/content/works";
import { heroAvatar } from "@/content/brand";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { format, localePath } from "@/lib/i18n";
import { localizeWork } from "@/lib/localize";
import { site } from "@/lib/site";

/** 7.1 A — rays behind everything, frontal headline, featured painting at −2°. */
export async function Hero() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);
  const work = localizeWork(featuredWork(), lang);

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <HeroBurst />

      <div className="page-shell relative grid gap-10 pb-20 pt-14 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-40 lg:pt-24">
        <div className="order-1 lg:col-span-6">
          <div className="mb-6 flex items-center gap-4">
            <span className="relative size-20 shrink-0 overflow-hidden rounded-full border-[length:var(--stroke)] border-ink bg-cream shadow-canvas sm:size-24">
              <Image
                src={heroAvatar.src}
                alt={heroAvatar.alt[lang]}
                fill
                sizes="96px"
                placeholder="blur"
                blurDataURL={heroAvatar.blurDataURL}
                className="object-cover"
              />
            </span>
            <p className="label text-[var(--fg-muted)]">
              {format(dict.hero.eyebrow, { name: site.name[lang] })}
            </p>
          </div>
          <h1
            id="hero-title"
            className="max-w-[13ch] font-display text-display-xl font-semibold text-ink [text-wrap:balance]"
          >
            {dict.hero.title}
          </h1>
        </div>

        <div className="order-2 lg:col-span-6 lg:row-span-2">
          <div className="relative mx-auto w-full max-w-xl">
            <AuraHalo className="absolute -inset-6 h-[112%] w-[112%] opacity-70 lg:-inset-10" />
            <div className="relative rotate-0 lg:-rotate-2">
              <CanvasFrame
                image={work.image}
                preload
                interactive
                sizes="(min-width:1024px) 46vw, 92vw"
              />
            </div>
          </div>
        </div>

        <div className="order-3 lg:col-span-6">
          <p className="max-w-[52ch] text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
            {site.tagline[lang]} {dict.hero.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic className="inline-block">
              <Button href={localePath(lang, "/works")}>{dict.hero.primaryCta}</Button>
            </Magnetic>
            <Button href={localePath(lang, "/about")} variant="secondary">
              {dict.hero.secondaryCta}
            </Button>
          </div>
        </div>
      </div>

      {/* A5 — parallax stickers, desktop only. */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <Parallax speed={0.2} className="absolute start-[4%] top-[16%]">
          <Sticker variant="heart" className="h-14 w-14 -rotate-12" />
        </Parallax>
        <Parallax speed={0.4} className="absolute end-[6%] top-[12%]">
          <Sticker variant="sparkle" className="h-10 w-10" />
        </Parallax>
        <Parallax speed={0.3} className="absolute end-[14%] bottom-[18%]">
          <Sticker variant="dot" className="h-6 w-6" />
        </Parallax>
        <Parallax speed={0.35} className="absolute start-[10%] bottom-[10%]">
          <Sticker variant="note" className="h-8 w-8 rotate-6" />
        </Parallax>
      </div>
    </section>
  );
}
