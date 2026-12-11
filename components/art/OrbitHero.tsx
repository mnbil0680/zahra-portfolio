import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CanvasFrame } from "@/components/art/CanvasFrame";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import type { LocalizedWork, ResolvedImage } from "@/lib/types";

type OrbitStyle = CSSProperties & { "--orbit-angle": string };

type PlanetLayout = {
  slug: LocalizedWork["slug"];
  angle: number;
  inset: number;
  width: string;
  duration: number;
  tilt: string;
};

/** Outer ring holds three larger paintings, inner ring two smaller ones. */
const layout: PlanetLayout[] = [
  { slug: "iqra", angle: 18, inset: 6, width: "w-[22%]", duration: 64, tilt: "-rotate-3" },
  {
    slug: "perfect-depression",
    angle: 78,
    inset: 16,
    width: "w-[21%]",
    duration: 44,
    tilt: "rotate-2",
  },
  { slug: "union", angle: 138, inset: 6, width: "w-[22%]", duration: 76, tilt: "rotate-3" },
  { slug: "passion", angle: 198, inset: 16, width: "w-[21%]", duration: 70, tilt: "-rotate-2" },
  { slug: "liberation", angle: 258, inset: 6, width: "w-[22%]", duration: 52, tilt: "rotate-2" },
];

type Props = {
  works: LocalizedWork[];
  avatar: ResolvedImage;
  lang: Locale;
};

/**
 * The hero painting is replaced by a small solar system: the artist's portrait
 * as the sun, her paintings as planets on two dashed orbits. Orbits are pure
 * CSS (transform only); every planet counter-rotates so the artwork stays
 * upright, and reduced-motion users see the same arrangement held still.
 */
export function OrbitHero({ works, avatar, lang }: Props) {
  const planets = layout.flatMap((config) => {
    const work = works.find((candidate) => candidate.slug === config.slug);
    return work ? [{ ...config, work }] : [];
  });

  return (
    <div className="orbit-stage relative mx-auto aspect-square w-full max-w-[32rem]">
      <div
        aria-hidden
        className="absolute inset-[6%] rounded-full border-[1.5px] border-dashed border-ink/25"
      />
      <div
        aria-hidden
        className="absolute inset-[16%] rounded-full border-[1.5px] border-dashed border-ink/20"
      />

      <div
        aria-hidden
        className="absolute inset-[19%] rounded-full bg-sunshine/70 blur-2xl"
      />

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative aspect-square w-[38%] overflow-hidden rounded-full border-[3px] border-ink bg-cream shadow-canvas">
          <Image
            src={avatar.src}
            alt={avatar.alt}
            fill
            sizes="(min-width: 1024px) 220px, 140px"
            preload
            placeholder={avatar.blurDataURL ? "blur" : "empty"}
            blurDataURL={avatar.blurDataURL}
            className="object-cover"
          />
        </div>
      </div>

      {planets.map((planet) => (
        <div
          key={planet.slug}
          className="orbit-arm absolute"
          style={
            {
              inset: `${planet.inset}%`,
              "--orbit-angle": `${planet.angle}deg`,
              animationDuration: `${planet.duration}s`,
            } as OrbitStyle
          }
        >
          <div
            className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 ${planet.width}`}
          >
            <div
              className="orbit-keep"
              style={
                {
                  "--orbit-angle": `${planet.angle}deg`,
                  animationDuration: `${planet.duration}s`,
                } as OrbitStyle
              }
            >
              <Link
                href={localePath(lang, `/works/${planet.work.slug}`)}
                aria-label={`${planet.work.title} — ${planet.work.medium}`}
                className={`orbit-planet block w-full ${planet.tilt} transition-transform duration-[var(--dur-base)] ease-out hover:scale-105 focus-visible:scale-105`}
              >
                <CanvasFrame
                  image={planet.work.image}
                  sizes="(min-width: 1024px) 140px, 80px"
                  interactive
                />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
