import { Button } from "@/components/ui/Button";
import { PatternTile } from "@/components/art/PatternTile";

export default function NotFound() {
  return (
    <section className="page-shell py-24 lg:py-32">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <PatternTile variant="question" className="aspect-square w-full max-w-sm lg:col-span-5" />
        <div className="lg:col-span-7">
          <p className="text-label font-semibold uppercase tracking-[0.08em] text-[var(--fg-muted)]">
            404
          </p>
          <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
            This canvas doesn&apos;t exist (yet)
          </h1>
          <p className="mt-4 max-w-[52ch] text-body-lg text-[var(--fg-muted)]">
            The page you were looking for isn&apos;t hanging here. Try the wall instead.
          </p>
          <div className="mt-8">
            <Button href="/works">See the works</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
