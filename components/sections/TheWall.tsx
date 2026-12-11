import Link from "next/link";
import { cn } from "@/lib/cn";
import { getWork } from "@/content/works";
import { PatchworkGrid } from "@/components/gallery/PatchworkGrid";
import { WorkCard } from "@/components/gallery/WorkCard";
import { PatternTile } from "@/components/art/PatternTile";
import { Reveal } from "@/components/motion/Reveal";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { localePath } from "@/lib/i18n";
import { localizeWork } from "@/lib/localize";

const sizes = "(min-width:1024px) 40vw, (min-width:768px) 60vw, 100vw";

/** 7.1 B — five paintings interleaved with pattern cells. */
export async function TheWall() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  const iqra = localizeWork(getWork("iqra")!, lang);
  const monsters = localizeWork(getWork("held-by-monsters")!, lang);
  const halves = localizeWork(getWork("two-halves")!, lang);
  const rays = localizeWork(getWork("rays")!, lang);
  const aura = localizeWork(getWork("aura")!, lang);

  return (
    <section aria-labelledby="wall-title" className="page-shell py-24 lg:py-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="wall-title" className="font-display text-h2 font-semibold">
          {dict.wall.title}
        </h2>
        <Link
          href={localePath(lang, "/works")}
          className="font-display text-[1.0625rem] font-semibold underline decoration-[3px] underline-offset-4 hover:text-ruby"
        >
          {dict.wall.allWorks}{" "}
          <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
        </Link>
      </div>

      <div className="mt-12">
        <PatchworkGrid>
          <Reveal className={cn(iqra.grid.base, iqra.grid.md, iqra.grid.lg)}>
            <WorkCard work={iqra} sizes={sizes} lang={lang} />
          </Reveal>

          <PatternTile
            variant="hearts"
            className="col-span-2 min-h-36 md:col-span-3 md:min-h-44 lg:col-span-5"
          />

          <Reveal delay={0.06} className={cn(monsters.grid.base, monsters.grid.md, monsters.grid.lg)}>
            <WorkCard work={monsters} sizes={sizes} lang={lang} />
          </Reveal>

          <PatternTile
            variant="lightning"
            className="col-span-2 min-h-36 md:col-span-3 md:min-h-44 lg:col-span-4"
          />

          <Reveal delay={0.12} className={cn(halves.grid.base, halves.grid.md, halves.grid.lg)}>
            <WorkCard work={halves} sizes={sizes} lang={lang} />
          </Reveal>

          <Reveal delay={0.18} className={cn(rays.grid.base, rays.grid.md, rays.grid.lg)}>
            <WorkCard work={rays} sizes={sizes} lang={lang} />
          </Reveal>

          <PatternTile
            variant="question"
            className="hidden min-h-36 md:col-span-4 md:block md:min-h-44 lg:col-span-4"
          />

          <Reveal delay={0.24} className={cn(aura.grid.base, aura.grid.md, aura.grid.lg)}>
            <WorkCard work={aura} sizes={sizes} lang={lang} />
          </Reveal>

          <PatternTile
            variant="diamond"
            className="col-span-2 min-h-36 md:col-span-2 md:min-h-44 lg:col-span-4"
          />
        </PatchworkGrid>
      </div>
    </section>
  );
}
