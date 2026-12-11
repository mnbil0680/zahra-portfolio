import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Sticker } from "@/components/ui/Sticker";
import { Reveal } from "@/components/motion/Reveal";
import { certifications } from "@/content/artist";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";
import { localePath } from "@/lib/i18n";
import { localizeImage } from "@/lib/localize";

/** Story chapter three — experience highlights and certificates. */
export async function Achievements() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);
  const certificatesHref = `${localePath(lang, "/about")}#certifications`;

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="page-shell py-20 lg:py-28">
      <Reveal>
        <div className="max-w-[62ch]">
          <p className="label text-[var(--fg-muted)]">{dict.story.credentialsEyebrow}</p>
          <h2
            id="achievements-title"
            className="mt-3 font-display text-h2 font-semibold [text-wrap:balance]"
          >
            {dict.story.credentialsTitle}
          </h2>
          <p className="mt-5 text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
            {dict.story.credentialsBody}
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h3 className="font-display text-h3 font-semibold">{dict.story.highlightsTitle}</h3>
          <ul className="mt-5 space-y-3">
            {dict.story.highlights.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-b-[length:var(--stroke-thin)] border-ink/20 pb-3"
              >
                <Sticker variant="diamond" className="mt-1 h-5 w-5 shrink-0" strokeWidth={3} />
                <span className="text-body">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button href={localePath(lang, "/about")} variant="secondary">
              {dict.story.credentialsCta}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <h3 className="font-display text-h3 font-semibold">{dict.story.certificatesTitle}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {certifications.map((cert) => {
              const image = localizeImage(cert.image, lang);
              return (
                <li key={cert.image.src}>
                  <Link
                    href={certificatesHref}
                    className="group block border-[length:var(--stroke)] border-ink bg-cream p-2 transition-[transform,box-shadow] duration-[var(--dur-base)] ease-out hover:-translate-y-0.5 hover:shadow-canvas"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden bg-wall">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 11rem, 40vw"
                        placeholder="blur"
                        blurDataURL={image.blurDataURL}
                        className="object-contain transition-transform duration-[var(--dur-base)] ease-out group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="mt-2 line-clamp-2 block text-small font-semibold leading-snug">
                      {cert.title[lang]}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
