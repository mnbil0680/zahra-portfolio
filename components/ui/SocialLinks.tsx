import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * The artist's channels as icon buttons. Icons are decorative; every link is
 * named by its platform label. `labels` adds the visible name beside the icon.
 */
export function SocialLinks({
  lang,
  labels = false,
  className,
  itemClassName,
}: {
  lang: Locale;
  labels?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {site.socials.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            aria-label={social.label[lang]}
            title={social.label[lang]}
            {...(social.href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            className={cn(
              "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[length:var(--stroke)] border-ink bg-cream text-ink transition-[transform,background-color] duration-[var(--dur-fast)] ease-out hover:-translate-y-0.5 hover:bg-sunshine active:translate-y-0 active:scale-95",
              labels ? "px-4" : "w-11",
              itemClassName
            )}
          >
            <SocialIcon name={social.icon} className="h-5 w-5 shrink-0" />
            {labels && (
              <span className="font-display text-[0.9375rem] font-semibold">
                {social.label[lang]}
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
