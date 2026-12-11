"use client";

import { cn } from "@/lib/cn";

type Option = { key: string; label: string };

export function FilterChips({
  options,
  active,
  onChange,
  groupLabel,
}: {
  options: Option[];
  active: string;
  onChange: (key: string) => void;
  groupLabel: string;
}) {
  return (
    <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-3">
      {options.map((option) => {
        const pressed = option.key === active;
        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(option.key)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full border-[length:var(--stroke)] border-ink px-5 font-display text-[1rem] font-semibold transition-colors duration-[var(--dur-fast)] ease-out",
              pressed ? "bg-crimson text-cream" : "bg-wall text-ink hover:bg-wall-deep"
            )}
          >
            {pressed && (
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            )}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
