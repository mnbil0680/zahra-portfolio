"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/** Five sampled swatches; click or press Enter to copy the hex. */
export function PaletteStrip({ colors }: { colors: string[] }) {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      window.setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1500);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="mt-8">
      <h2 className="text-label font-semibold uppercase tracking-[0.08em] text-[var(--fg-muted)]">
        Palette
      </h2>
      <ul className="mt-3 flex flex-wrap gap-3">
        {colors.map((hex) => (
          <li key={hex}>
            <button
              type="button"
              onClick={() => copy(hex)}
              className="group flex flex-col items-center gap-1"
              aria-label={`Copy colour ${hex}`}
            >
              <span
                className={cn(
                  "block size-12 rounded-none border-[length:var(--stroke)] border-ink transition-transform duration-[var(--dur-fast)] ease-out group-hover:-translate-y-0.5"
                )}
                style={{ backgroundColor: hex }}
              />
              <span className="font-mono text-[0.6875rem] uppercase text-[var(--fg-muted)]">
                {copied === hex ? "Copied" : hex.replace("#", "")}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="sr-only">
        {copied ? `${copied} copied` : ""}
      </p>
    </div>
  );
}
