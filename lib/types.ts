export type RoomSlug = "iqra" | "held-by-monsters" | "two-halves" | "rays" | "aura";

export type WorkTag = "portrait" | "pattern" | "faith" | "emotion";

export interface WorkImage {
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
  title: string;
  year?: number;
  medium: string;
  dimensions?: string;
  summary: string;
  story: string[];
  tags: WorkTag[];
  image: WorkImage;
  details: WorkImage[];
  palette: string[];
  grid: WorkGrid;
  symbols: string[];
  featured?: boolean;
  /** Iqra only. Sacred text is never shipped unverified — see content/works.ts. */
  text?: WorkVerse;
}
