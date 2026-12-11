import Link from "next/link";
import { cn } from "@/lib/cn";
import { getWork } from "@/content/works";
import { PatchworkGrid } from "@/components/gallery/PatchworkGrid";
import { WorkCard } from "@/components/gallery/WorkCard";
import { PatternTile } from "@/components/art/PatternTile";
import { Reveal } from "@/components/motion/Reveal";

const sizes = "(min-width:1024px) 40vw, (min-width:768px) 60vw, 100vw";

/** 7.1 B — five paintings interleaved with pattern cells. */
export function TheWall() {
  const iqra = getWork("iqra")!;
  const monsters = getWork("held-by-monsters")!;
  const halves = getWork("two-halves")!;
  const rays = getWork("rays")!;
  const aura = getWork("aura")!;

  return (
    <section aria-labelledby="wall-title" className="page-shell py-24 lg:py-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="wall-title" className="font-display text-h2 font-semibold">
          The Wall
        </h2>
        <Link
          href="/works"
          className="font-display text-[1.0625rem] font-semibold underline decoration-[3px] underline-offset-4 hover:text-ruby"
        >
          All works →
        </Link>
      </div>

      <div className="mt-12">
        <PatchworkGrid>
          <Reveal className={cn(iqra.grid.base, iqra.grid.md, iqra.grid.lg)}>
            <WorkCard work={iqra} sizes={sizes} />
          </Reveal>

          <PatternTile
            variant="hearts"
            className="col-span-2 min-h-36 md:col-span-3 md:min-h-44 lg:col-span-5"
          />

          <Reveal delay={0.06} className={cn(monsters.grid.base, monsters.grid.md, monsters.grid.lg)}>
            <WorkCard work={monsters} sizes={sizes} />
          </Reveal>

          <PatternTile
            variant="lightning"
            className="col-span-2 min-h-36 md:col-span-3 md:min-h-44 lg:col-span-4"
          />

          <Reveal delay={0.12} className={cn(halves.grid.base, halves.grid.md, halves.grid.lg)}>
            <WorkCard work={halves} sizes={sizes} />
          </Reveal>

          <Reveal delay={0.18} className={cn(rays.grid.base, rays.grid.md, rays.grid.lg)}>
            <WorkCard work={rays} sizes={sizes} />
          </Reveal>

          <PatternTile
            variant="question"
            className="hidden min-h-36 md:col-span-4 md:block md:min-h-44 lg:col-span-4"
          />

          <Reveal delay={0.24} className={cn(aura.grid.base, aura.grid.md, aura.grid.lg)}>
            <WorkCard work={aura} sizes={sizes} />
          </Reveal>

          <PatternTile
            variant="diamond"
            className="col-span-2 min-h-36 md:col-span-2 md:min-h-44 lg:col-span-4"
          />        </PatchworkGrid>
      </div>
    </section>
  );
}
