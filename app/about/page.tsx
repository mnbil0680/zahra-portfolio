import type { Metadata } from "next";
import Link from "next/link";
import { symbols } from "@/content/symbols";
import { works } from "@/content/works";
import { symbolGlyph } from "@/lib/glyphs";
import { Sticker } from "@/components/ui/Sticker";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.artistName}: a painter working in flat colour, thick ink and painted symbols.`,
  alternates: { canonical: "/about" },
};

const process = [
  "Acrylic on stretched canvas, worked flat and slow.",
  "Flat colour first, then the ink line: every shape gets its edge in warm black.",
  "Patterns are built from one symbol at a time — hearts, eyes, question marks, lightning — until a field holds a feeling.",
  "Gold is the last thing added, and always the smallest.",
];

export default function AboutPage() {
  return (
    <div className="page-shell py-16 lg:py-24">
      <header className="max-w-[64ch]">
        <p className="text-label font-semibold uppercase tracking-[0.08em] text-[var(--fg-muted)]">
          The artist
        </p>
        <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
          {site.artistName}
        </h1>
        <p className="mt-6 text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
          I paint frontal figures and whole fields of symbols. The faces are simple on purpose: dot
          eyes, heart-shaped cheeks, a mouth deciding whether to smile. Around them, the colour does
          the arguing.
        </p>
      </header>

      <div className="mt-16 grid gap-10 lg:grid-cols-12">
        <section aria-labelledby="statement-title" className="lg:col-span-7">
          <h2 id="statement-title" className="font-display text-h2 font-semibold">
            Statement
          </h2>
          <div className="mt-6 space-y-4 text-body">
            <p>
              Each painting starts as a room. A wall colour, a ground, a light source — then someone
              walks into it holding something: a book, a balloon, a monster, nothing at all.
            </p>
            <p>
              I keep the vocabulary small and repeat it. Hearts for affection. Lightning for the
              sudden charge of being alive. Question marks for the parts that stay unanswered. The
              repetition is not decoration; it is how the paintings think.
            </p>
            <p>
              Nothing is polished to gloss. Edges wobble. The canvas weave shows through. I would
              rather a painting feel made by a hand than finished by a machine.
            </p>
          </div>
        </section>

        <section aria-labelledby="process-title" className="lg:col-span-5">
          <h2 id="process-title" className="font-display text-h2 font-semibold">
            Process
          </h2>
          <ul className="mt-6 space-y-4">
            {process.map((step) => (
              <li key={step} className="flex gap-3 border-b-[length:var(--stroke-thin)] border-ink/20 pb-4">
                <Sticker variant="diamond" className="mt-1 h-5 w-5 shrink-0" strokeWidth={3} />
                <span className="text-body">{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="atlas-title" className="mt-24">
        <h2 id="atlas-title" className="font-display text-h2 font-semibold">
          Symbol atlas
        </h2>
        <p className="mt-4 max-w-[60ch] text-body-lg text-[var(--fg-muted)]">
          The alphabet the paintings share. Each symbol is only ever itself — but it keeps coming
          back.
        </p>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {symbols.map((symbol) => {
            const seenIn = works.filter((work) => symbol.works.includes(work.slug));
            return (
              <li
                key={symbol.key}
                className="flex gap-4 border-[length:var(--stroke)] border-ink bg-cream p-5"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full border-[length:var(--stroke)] border-ink bg-wall">
                  <Sticker variant={symbolGlyph[symbol.key]} className="h-6 w-6" strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="font-display text-h3 font-semibold">{symbol.label}</h3>
                  <p className="mt-1 text-small text-[var(--fg-muted)]">{symbol.note}</p>
                  <p className="mt-2 text-small">
                    {seenIn.map((work, i) => (
                      <span key={work.slug}>
                        {i > 0 && ", "}
                        <Link
                          href={`/works/${work.slug}`}
                          className="font-semibold underline decoration-2 underline-offset-2"
                        >
                          {work.title}
                        </Link>
                      </span>
                    ))}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
