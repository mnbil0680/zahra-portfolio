import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Amiri_Quran, Baloo_Bhaijaan_2, Fredoka, Nunito } from "next/font/google";
import "@/app/globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { getDictionary } from "@/content/dictionaries";
import { dirOf, isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const baloo = Baloo_Bhaijaan_2({
  subsets: ["arabic", "latin"],
  variable: "--font-baloo",
  display: "swap",
});

const amiriQuran = Amiri_Quran({
  subsets: ["arabic"],
  weight: "400",
  variable: "--font-amiri-quran",
  display: "swap",
  preload: false,
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dict = getDictionary(lang);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.siteTitle,
      template: `%s · ${site.name[lang]}`,
    },
    description: dict.meta.siteDescription,
    openGraph: {
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      type: "website",
      url: site.url,
      siteName: dict.meta.siteTitle,
      locale: lang === "ar" ? "ar_AR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
    },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      className={`${fredoka.variable} ${nunito.variable} ${baloo.variable} ${amiriQuran.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-wall text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:border-[length:var(--stroke)] focus:border-ink focus:bg-sunshine focus:px-5 focus:py-3 focus:font-display focus:font-semibold"
        >
          {dict.chrome.skipLink}
        </a>

        <MotionProvider>
          <ScrollProgress />
          <SiteHeader lang={lang} dict={dict} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer lang={lang} />
        </MotionProvider>
      </body>
    </html>
  );
}
