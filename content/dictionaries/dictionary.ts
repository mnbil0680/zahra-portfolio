import type { WorkTag } from "@/lib/types";

/**
 * The full set of interface strings. Both content/dictionaries/ar.ts and en.ts
 * are typed as `Dictionary`, so a missing or misspelt key fails `tsc`.
 *
 * Strings may contain `{name}`, `{year}`, `{title}`, `{n}`, `{hex}` and
 * `{location}` placeholders — fill them with `format()` from lib/i18n.
 */
export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    worksTitle: string;
    worksDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  nav: {
    works: string;
    about: string;
    contact: string;
  };
  chrome: {
    skipLink: string;
    homeSr: string;
    menu: string;
    closeMenu: string;
    siteMenu: string;
    primaryNav: string;
    mobileNav: string;
    language: string;
    switchLanguage: string;
    loading: string;
    backToTop: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  wall: {
    title: string;
    allWorks: string;
  };
  aboutTeaser: {
    title: string;
    body: string;
    readMore: string;
  };
  story: {
    aboutEyebrow: string;
    aboutTitle: string;
    aboutBody: string;
    aboutCta: string;
    stats: { value: string; label: string }[];
    galleryEyebrow: string;
    galleryTitle: string;
    galleryBody: string;
    galleryCta: string;
    credentialsEyebrow: string;
    credentialsTitle: string;
    credentialsBody: string;
    credentialsCta: string;
    highlightsTitle: string;
    highlights: string[];
    certificatesTitle: string;
    certificatesCta: string;
  };
  symbols: {
    title: string;
    intro: string;
    appearsIn: string;
  };
  contactStrip: {
    title: string;
    body: string;
  };
  works: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  filters: {
    all: string;
    groupLabel: string;
    empty: string;
  };
  tags: Record<WorkTag, string>;
  work: {
    palette: string;
    copyColour: string;
    copied: string;
    copiedAnnouncement: string;
    detailsTitle: string;
    detailsIntro: string;
    viewFullSize: string;
    viewDetail: string;
    previous: string;
    next: string;
    otherWorks: string;
  };
  viewer: {
    label: string;
    close: string;
    previous: string;
    next: string;
    zoomIn: string;
    zoomOut: string;
  };
  footer: {
    sayHello: string;
    copyright: string;
    ctaTitle: string;
    exploreTitle: string;
    contactTitle: string;
    socialLabel: string;
  };
  error: {
    title: string;
    body: string;
    retry: string;
    home: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
  };
  about: {
    eyebrow: string;
    roles: string;
    intro: string[];
    experienceTitle: string;
    experience: string[];
    exhibitionsTitle: string;
    exhibitionsIntro: string;
    exhibitions: string[];
    styleTitle: string;
    style: string[];
    missionTitle: string;
    mission: string[];
    certificationsTitle: string;
    certificationsIntro: string;
    atlasTitle: string;
    atlasIntro: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    elsewhere: string;
    note: string;
    basedIn: string;
  };
}
