/**
 * Site-wide identity. Placeholders are marked with TODO and must be confirmed
 * by the artist before publishing. Translatable fields carry both languages;
 * labels for the shared social accounts stay as written by the platform.
 */
export const site = {
  name: {
    ar: "زهرة الخليفة",
    en: "Zahra Al Khalifa",
  },
  /** Wordmark only; the full name appears in page titles, About and the footer. */
  shortName: {
    ar: "زهرة",
    en: "Zahra",
  },
  tagline: {
    ar: "لوحات عن الفرح والهشاشة والخيال.",
    en: "Paintings of joy, vulnerability and imagination.",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "Zahrahk6038@gmail.com",
  location: {
    ar: "الأحساء",
    en: "Al-Ahsa",
  },
  socials: [
    {
      icon: "instagram",
      label: { ar: "انستقرام", en: "Instagram" },
      href: "https://www.instagram.com/zahr.alkhalifa?evlk=Y3A1Z2twOWt3cDFv&utm_source=qr",
    },
    {
      icon: "youtube",
      label: { ar: "يوتيوب", en: "YouTube" },
      href: "https://youtube.com/@zahr.alkhalifa?si=WUjgCSNXBUOQYO4W",
    },
    {
      icon: "pinterest",
      label: { ar: "بنترست", en: "Pinterest" },
      href: "https://pin.it/3hMyHT07E",
    },
    {
      icon: "email",
      label: { ar: "البريد الإلكتروني", en: "Email" },
      href: "mailto:Zahrahk6038@gmail.com",
    },
  ],
} as const;

/** Nav hrefs are shared; their labels live in the dictionaries. */
export const navItems = [
  { href: "/works", key: "works" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export type Site = typeof site;
