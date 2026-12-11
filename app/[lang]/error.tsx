"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { getDictionary } from "@/content/dictionaries";
import { defaultLocale, isLocale, localePath } from "@/lib/i18n";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const params = useParams<{ lang?: string | string[] }>();
  const raw = Array.isArray(params.lang) ? params.lang[0] : params.lang;
  const lang = raw && isLocale(raw) ? raw : defaultLocale;
  const dict = getDictionary(lang);

  return (
    <section className="page-shell max-w-2xl py-32 text-center">
      <h1 className="font-display text-display-lg font-semibold">{dict.error.title}</h1>
      <p className="mt-4 text-body-lg text-[var(--fg-muted)]">{dict.error.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button onClick={reset}>{dict.error.retry}</Button>
        <Button href={localePath(lang, "/")} variant="secondary">
          {dict.error.home}
        </Button>
      </div>
    </section>
  );
}
