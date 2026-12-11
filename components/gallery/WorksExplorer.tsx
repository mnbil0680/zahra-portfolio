"use client";

import { useState } from "react";
import type { Work, WorkTag } from "@/lib/types";
import { WorkCard } from "@/components/gallery/WorkCard";
import { FilterChips } from "@/components/gallery/FilterChips";
import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { localizeWork } from "@/lib/localize";

export function WorksExplorer({
  works,
  lang,
  dict,
}: {
  works: Work[];
  lang: Locale;
  dict: Dictionary;
}) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? works : works.filter((w) => w.tags.includes(active as WorkTag));

  const options = [
    { key: "all", label: dict.filters.all },
    ...(Object.keys(dict.tags) as WorkTag[]).map((key) => ({ key, label: dict.tags[key] })),
  ];

  return (
    <div>
      <FilterChips
        options={options}
        active={active}
        onChange={setActive}
        groupLabel={dict.filters.groupLabel}
      />

      <div className="mt-10" aria-live="polite">
        {/* Masonry columns keep each painting at its own height, with no empty grid cells. */}
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {shown.map((work) => (
            <div key={work.slug} className="mb-6 break-inside-avoid">
              <WorkCard
                work={localizeWork(work, lang)}
                lang={lang}
                sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw"
              />
            </div>
          ))}
        </div>

        {shown.length === 0 && (
          <p className="py-16 text-center text-body-lg text-[var(--fg-muted)]">
            {dict.filters.empty}
          </p>
        )}
      </div>
    </div>
  );
}
