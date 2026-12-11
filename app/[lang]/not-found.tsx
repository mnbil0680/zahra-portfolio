import { Button } from "@/components/ui/Button";
import { PatternTile } from "@/components/art/PatternTile";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { localePath } from "@/lib/i18n";

export default async function NotFound() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  return (
    <section className="page-shell py-24 lg:py-32">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <PatternTile variant="question" className="aspect-square w-full max-w-sm lg:col-span-5" />
        <div className="lg:col-span-7">
          <p className="label text-[var(--fg-muted)]">{dict.notFound.eyebrow}</p>
          <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
            {dict.notFound.title}
          </h1>
          <p className="mt-4 max-w-[52ch] text-body-lg text-[var(--fg-muted)]">
            {dict.notFound.body}
          </p>
          <div className="mt-8">
            <Button href={localePath(lang, "/works")}>{dict.notFound.cta}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
