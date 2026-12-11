"use client";

import { useState } from "react";
import type { Work, WorkTag } from "@/lib/types";
import { cn } from "@/lib/cn";
import { PatchworkGrid } from "@/components/gallery/PatchworkGrid";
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
        <PatchworkGrid>
          {shown.map((work) => (
            <div
              key={work.slug}
              className={cn("h-full", work.grid.base, work.grid.md, work.grid.lg)}
            >
              <WorkCard
                work={localizeWork(work, lang)}
                lang={lang}
                sizes="(min-width:1024px) 40vw, (min-width:768px) 60vw, 100vw"
              />
            </div>
          ))}
        </PatchworkGrid>

        {shown.length === 0 && (
          <p className="py-16 text-center text-body-lg text-[var(--fg-muted)]">
            {dict.filters.empty}
          </p>
        )}
      </div>
    </div>
  );
}
