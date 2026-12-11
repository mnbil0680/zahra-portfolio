import { Button } from "@/components/ui/Button";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { site } from "@/lib/site";

/** 7.1 D — full-width crimson band. */
export async function ContactStrip() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  return (
    <section aria-labelledby="contact-strip-title" className="bg-crimson py-20 text-cream lg:py-24">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-12">
        <svg
          aria-hidden
          viewBox="0 0 96 48"
          className="h-16 w-32 lg:col-span-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path d="M24 24c0-8 6-14 14-14 14 0 20 28 34 28 8 0 14-6 14-14s-6-14-14-14c-14 0-20 28-34 28-8 0-14-6-14-14Z" />
        </svg>

        <div className="lg:col-span-6">
          <h2 id="contact-strip-title" className="font-display text-h2 font-semibold">
            {dict.contactStrip.title}
          </h2>
          <p className="mt-3 max-w-[46ch] text-body-lg">{dict.contactStrip.body}</p>
        </div>

        <div className="lg:col-span-3 lg:justify-self-end">
          <Button href={`mailto:${site.email}`} variant="secondary">
            {site.email}
          </Button>
        </div>
      </div>
    </section>
  );
}
