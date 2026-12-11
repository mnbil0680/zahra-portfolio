import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { site } from "@/lib/site";

/** Story chapter four — the crimson invitation band. */
export async function ContactStrip() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  return (
    <section aria-labelledby="contact-strip-title" className="bg-crimson py-16 text-cream lg:py-20">
      <div className="page-shell grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="contact-strip-title" className="font-display text-h2 font-semibold">
            {dict.contactStrip.title}
          </h2>
          <p className="mt-3 max-w-[46ch] text-body-lg">{dict.contactStrip.body}</p>
          <div className="mt-7">
            <Button href={`mailto:${site.email}`} variant="secondary">
              {site.email}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end">
          <p className="label text-cream/80">{dict.footer.socialLabel}</p>
          <SocialLinks lang={lang} className="mt-3" />
        </div>
      </div>
    </section>
  );
}
