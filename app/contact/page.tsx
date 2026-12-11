import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Sticker } from "@/components/ui/Sticker";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.artistName} about paintings, commissions or a studio visit.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="page-shell py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-7">
          <p className="text-label font-semibold uppercase tracking-[0.08em] text-[var(--fg-muted)]">
            Contact
          </p>
          <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
            Say hello
          </h1>
          <p className="mt-6 max-w-[52ch] text-body-lg text-[var(--fg-muted)] [text-wrap:pretty]">
            Questions about a painting, a commission, or a visit? Email is the surest way to reach
            me.
          </p>

          <div className="mt-8">
            <Button href={`mailto:${site.email}`}>{site.email}</Button>
          </div>

          {site.location && (
            <p className="mt-6 text-body text-[var(--fg-muted)]">Based in {site.location}.</p>
          )}
        </header>

        <aside className="lg:col-span-5">
          <div className="border-[length:var(--stroke)] border-ink bg-cream p-8">
            <Sticker variant="heart" className="h-10 w-10" />
            <h2 className="mt-4 font-display text-h3 font-semibold">Elsewhere</h2>
            <ul className="mt-4 space-y-3">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex min-h-11 items-center font-display font-semibold underline decoration-[3px] underline-offset-4 hover:text-ruby"
                    {...(social.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-small text-[var(--fg-muted)]">
              A contact form can be added later; email avoids spam and keeps the page light.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
