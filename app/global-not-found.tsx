import type { Metadata } from "next";
import Link from "next/link";
import { Baloo_Bhaijaan_2 } from "next/font/google";
import "@/app/globals.css";

/**
 * The root layout lives under app/[lang], so unmatched URLs have no layout to
 * inherit. `global-not-found` (experimental) renders this standalone document
 * instead, with Arabic first and an English line for /en visitors.
 */
const baloo = Baloo_Bhaijaan_2({
  subsets: ["arabic", "latin"],
  variable: "--font-baloo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 — زهرة",
  description: "هذه اللوحة غير موجودة (بعد).",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={`${baloo.variable} font-display`}>
      <body className="grid min-h-dvh place-items-center bg-wall p-6 text-ink antialiased">
        <main className="w-full max-w-xl border-[length:var(--stroke)] border-ink bg-cream p-8 md:p-12">
          <p className="label text-[var(--fg-muted)]">404</p>
          <h1 className="mt-4 font-display text-display-lg font-semibold [text-wrap:balance]">
            هذه اللوحة غير موجودة (بعد)
          </h1>
          <p className="mt-4 text-body-lg text-[var(--fg-muted)]">
            الصفحة التي تبحث عنها ليست معلّقة هنا. جرّب الجدار.
          </p>
          <p lang="en" dir="ltr" className="mt-2 text-small text-[var(--fg-muted)]">
            The page you were looking for isn&apos;t hanging here either.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/ar/works"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-[length:var(--stroke)] border-ink bg-crimson px-6 font-display font-semibold text-cream"
            >
              شاهد الأعمال
            </Link>
            <Link
              href="/en/works"
              lang="en"
              dir="ltr"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-[length:var(--stroke)] border-ink bg-wall px-6 font-display font-semibold text-ink"
            >
              See the works
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
