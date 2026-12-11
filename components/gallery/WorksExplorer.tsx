"use client";

import { useState } from "react";
import type { Work, WorkTag } from "@/lib/types";
import { tagLabels } from "@/content/works";
import { cn } from "@/lib/cn";
import { PatchworkGrid } from "@/components/gallery/PatchworkGrid";
import { WorkCard } from "@/components/gallery/WorkCard";
import { FilterChips } from "@/components/gallery/FilterChips";

const options = [
  { key: "all", label: "All" },
  ...(Object.keys(tagLabels) as WorkTag[]).map((key) => ({ key, label: tagLabels[key] })),
];

export function WorksExplorer({ works }: { works: Work[] }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? works : works.filter((w) => w.tags.includes(active as WorkTag));

  return (
    <div>
      <FilterChips options={options} active={active} onChange={setActive} />

      <div className="mt-10" aria-live="polite">
        <PatchworkGrid>
          {shown.map((work) => (
            <div key={work.slug} className={cn("h-full", work.grid.base, work.grid.md, work.grid.lg)}>
              <WorkCard
                work={work}
                sizes="(min-width:1024px) 40vw, (min-width:768px) 60vw, 100vw"
              />
            </div>
          ))}
        </PatchworkGrid>

        {shown.length === 0 && (
          <p className="py-16 text-center text-body-lg text-[var(--fg-muted)]">
            No works in this theme yet.
          </p>
        )}
      </div>
    </div>
  );
}
