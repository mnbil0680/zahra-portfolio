import type { Locale } from "@/lib/i18n";

/** A value that exists once per language. */
export type Localized<T> = Record<Locale, T>;

export type RoomSlug = "iqra" | "perfect-depression" | "union" | "passion" | "liberation";

export type WorkTag = "portrait" | "pattern" | "faith" | "emotion";

/** Source image as stored in content/works.ts (alt text is translated). */
export interface ImageSource {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
  blurDataURL?: string;
}

/** An image with the alt text already resolved for one language. */
export interface ResolvedImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL?: string;
}

export interface WorkGrid {
  base: string;
  md: string;
  lg: string;
}

export interface WorkVerse {
  lang: "ar";
  dir: "rtl";
  value: string;
  reference: string;
}

export interface Work {
  slug: RoomSlug;
  title: Localized<string>;
  year?: number;
  medium: Localized<string>;
  dimensions?: string;
  summary: Localized<string>;
  story: Localized<string[]>;
  tags: WorkTag[];
  image: ImageSource;
  details: ImageSource[];
  palette: string[];
  grid: WorkGrid;
  symbols: string[];
  featured?: boolean;
  /** Iqra only. Sacred text is never shipped unverified — see content/works.ts. */
  text?: WorkVerse;
}

export interface LocalizedWork
  extends Omit<Work, "title" | "medium" | "summary" | "story" | "image" | "details"> {
  title: string;
  medium: string;
  summary: string;
  story: string[];
  image: ResolvedImage;
  details: ResolvedImage[];
}
