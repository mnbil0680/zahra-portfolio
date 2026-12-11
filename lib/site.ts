/**
 * Site-wide identity. Placeholders are marked with TODO and must be confirmed
 * by the artist before publishing.
 */
export const site = {
  artistName: "Zahra", // TODO: artist's full name / signature
  title: "Zahra — Paintings",
  tagline: "Paintings of joy, vulnerability and imagination.",
  description:
    "A small gallery of acrylic paintings: painted rooms where every work tints the walls around it.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@example.com", // TODO: real contact address
  location: "", // TODO: city only, if desired
  socials: [
    { label: "Instagram", href: "https://instagram.com/" }, // TODO: real profile
    { label: "Email", href: "mailto:hello@example.com" }, // TODO: keep in sync with site.email
  ],
  nav: [
    { href: "/works", label: "Works" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type Site = typeof site;
