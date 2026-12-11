"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { symbols, type SymbolKey } from "@/content/symbols";
import { works } from "@/content/works";
import { symbolGlyph } from "@/lib/glyphs";
import { Sticker } from "@/components/ui/Sticker";

/** Row of painted symbols; selecting one reveals where it appears. */
export function SymbolRow() {
  const [active, setActive] = useState<SymbolKey>("heart");
  const current = symbols.find((s) => s.key === active);
  const seenIn = works.filter((w) => current?.works.includes(w.slug));

  return (
    <section aria-labelledby="symbols-title" className="page-shell py-20 lg:py-28">
      <h2 id="symbols-title" className="font-display text-h2 font-semibold">
        Recurring symbols
      </h2>
      <p className="mt-4 max-w-[60ch] text-body-lg text-[var(--fg-muted)]">
        The paintings speak in a small alphabet. Choose a symbol to see where it appears.
      </p>

      <ul className="mt-8 flex flex-wrap gap-3">
        {symbols.map((symbol) => (
          <li key={symbol.key}>
            <button
              type="button"
              onMouseEnter={() => setActive(symbol.key)}
              onFocus={() => setActive(symbol.key)}
              onClick={() => setActive(symbol.key)}
              aria-pressed={active === symbol.key}
              aria-label={symbol.label}
              className={cn(
                "grid size-14 place-items-center rounded-full border-[length:var(--stroke)] border-ink transition-colors duration-[var(--dur-fast)]",
                active === symbol.key ? "bg-wall-deep" : "bg-cream hover:bg-wall-deep"
              )}
            >
              <Sticker variant={symbolGlyph[symbol.key]} className="h-7 w-7" strokeWidth={2.5} />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-8 min-h-24 border-[length:var(--stroke)] border-ink bg-cream p-6" aria-live="polite">
        {current && (
          <>
            <p className="font-display text-h3 font-semibold">{current.label}</p>
            <p className="mt-2 text-[var(--fg-muted)]">{current.note}</p>
            <p className="mt-4 text-small">
              Appears in:{" "}
              {seenIn.map((work, i) => (
                <span key={work.slug}>
                  {i > 0 && ", "}
                  <Link href={`/works/${work.slug}`} className="font-semibold underline decoration-2 underline-offset-2">
                    {work.title}
                  </Link>
                </span>
              ))}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
