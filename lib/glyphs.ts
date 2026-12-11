import type { SymbolKey } from "@/content/symbols";
import type { StickerVariant } from "@/components/ui/Sticker";

/** Which painted sticker stands in for each symbol key. */
export const symbolGlyph: Record<SymbolKey, StickerVariant> = {
  heart: "heart",
  infinity: "infinity",
  eye: "eye",
  eyes: "eye",
  question: "question",
  lightning: "lightning",
  diamond: "diamond",
  sparkle: "sparkle",
  "music-note": "note",
  balloon: "dot",
  dots: "dot",
  math: "diamond",
  rainbow: "infinity",
  flame: "sparkle",
  rays: "sparkle",
  beam: "note",
};
