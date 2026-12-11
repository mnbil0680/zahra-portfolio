"use client";

import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="page-shell max-w-2xl py-32 text-center">
      <h1 className="font-display text-display-lg font-semibold">Something smudged</h1>
      <p className="mt-4 text-body-lg text-[var(--fg-muted)]">
        The page didn&apos;t load properly. Try again, or head back to the wall.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="secondary">
          Home
        </Button>
      </div>
    </section>
  );
}
