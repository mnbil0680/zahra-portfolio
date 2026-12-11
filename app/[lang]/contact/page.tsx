import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Sticker } from "@/components/ui/Sticker";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { getDictionary } from "@/content/dictionaries";
import { format, isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = getDictionary(lang);
  return pageMeta(
    lang,
    "/contact",
    dict.meta.contactTitle,
    dict.meta.contactDescription.replace("{name}", site.name[lang])
  );
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const location = site.location[lang];

  return (
    <div className="page-shell py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-7">
          <p className="label text-[var(--fg-muted)]">{dict.contact.eyebrow}</p>
          <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
            {dict.contact.title}
          </h1>
          <p className="mt-6 max-w-[52ch] text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
            {dict.contact.intro}
          </p>

          <div className="mt-8">
            <Button href={`mailto:${site.email}`}>{site.email}</Button>
          </div>

          {location && (
            <p className="mt-6 text-body text-[var(--fg-muted)]">
              {format(dict.contact.basedIn, { location })}
            </p>
          )}
        </header>

        <aside className="lg:col-span-5">
          <div className="border-[length:var(--stroke)] border-ink bg-cream p-8">
            <Sticker variant="heart" className="h-10 w-10" />
            <h2 className="mt-4 font-display text-h3 font-semibold">{dict.contact.elsewhere}</h2>
            <SocialLinks
              lang={lang}
              labels
              className="mt-4 flex-col items-stretch"
              itemClassName="w-full justify-start"
            />
            <p className="mt-6 text-small text-[var(--fg-muted)]">{dict.contact.note}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
