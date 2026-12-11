import Link from "next/link";
import { PatternTile } from "@/components/art/PatternTile";
import { site } from "@/lib/site";

/** 7.1 C — statement, symbol row follows. */
export function AboutTeaser() {
  return (
    <section aria-labelledby="about-teaser-title" className="bg-wall-deep py-24 lg:py-32">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <PatternTile variant="eyes" className="aspect-square w-full max-w-md" />
        </div>

        <div className="lg:col-span-7">
          <h2 id="about-teaser-title" className="font-display text-h2 font-semibold">
            A small gallery, kept by hand
          </h2>
          <p className="mt-6 max-w-[60ch] text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
            {site.artistName} paints frontal figures in flat colour and thick ink: girls with
            heart-shaped cheeks, watching faces, and whole fields of symbols saying one thing at a
            time. These are the rooms those paintings live in.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex min-h-11 items-center font-display text-[1.0625rem] font-semibold underline decoration-[3px] underline-offset-4 hover:text-ruby"
          >
            Read more →
          </Link>
        </div>
      </div>
    </section>
  );
}
