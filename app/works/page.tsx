import type { Metadata } from "next";
import { works } from "@/content/works";
import { WorksExplorer } from "@/components/gallery/WorksExplorer";

export const metadata: Metadata = {
  title: "Works",
  description: "All paintings, hung as one wall. Filter by theme: portraits, pattern, faith, emotion.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <section className="page-shell py-16 lg:py-24">
      <header className="max-w-[62ch]">
        <p className="text-label font-semibold uppercase tracking-[0.08em] text-[var(--fg-muted)]">
          The collection
        </p>
        <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">Works</h1>
        <p className="mt-4 text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
          Five paintings, each shown whole. Filter by what they are thinking about.
        </p>
      </header>

      <div className="mt-12">
        <WorksExplorer works={works} />
      </div>
    </section>
  );
}
