/**
 * Site-wide identity. Placeholders are marked with TODO and must be confirmed
 * by the artist before publishing. Translatable fields carry both languages;
 * labels for the shared social accounts stay as written by the platform.
 */
export const site = {
  name: {
    ar: "زهرة", // TODO: artist's full name / signature
    en: "Zahra",
  },
  tagline: {
    ar: "لوحات عن الفرح والهشاشة والخيال.",
    en: "Paintings of joy, vulnerability and imagination.",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@example.com", // TODO: real contact address
  location: {
    ar: "", // TODO: city only, if desired
    en: "",
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com/" }, // TODO: real profile
    { label: "Email", href: "mailto:hello@example.com" }, // TODO: keep in sync with site.email
  ],
} as const;

/** Nav hrefs are shared; their labels live in the dictionaries. */
export const navItems = [
  { href: "/works", key: "works" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export type Site = typeof site;
