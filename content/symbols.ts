import type { RoomSlug } from "@/lib/types";
import { works } from "@/content/works";

export type SymbolKey =
  | "heart"
  | "infinity"
  | "eye"
  | "question"
  | "lightning"
  | "diamond"
  | "sparkle"
  | "music-note"
  | "balloon"
  | "dots"
  | "math"
  | "rainbow"
  | "flame"
  | "rays"
  | "beam"
  | "eyes";

export interface SymbolDef {
  key: SymbolKey;
  label: string;
  /** One sentence the artist can replace in her own voice. */
  note: string;
  works: RoomSlug[];
}

const appearsIn = (key: string): RoomSlug[] =>
  works.filter((w) => w.symbols.includes(key)).map((w) => w.slug);

export const symbols: SymbolDef[] = (
  [
    { key: "heart", label: "Heart", note: "Cheeks, balloons and whole fields of them." },
    { key: "infinity", label: "Infinity", note: "A quiet sign of something without end." },
    { key: "eye", label: "Eye", note: "Watching, and being watched." },
    { key: "question", label: "Question mark", note: "Doubt, painted in gold on black." },
    { key: "lightning", label: "Lightning", note: "A sudden charge through a flat field." },
    { key: "diamond", label: "Diamond", note: "Something small and precious." },
    { key: "sparkle", label: "Sparkle", note: "Light catching on the edge of a moment." },
    { key: "music-note", label: "Music note", note: "The birds' song floating free." },
    { key: "balloon", label: "Balloon", note: "Joy on a thin black string." },
    { key: "dots", label: "Dots", note: "Rain, freckles and breath." },
    { key: "math", label: "Math signs", note: "The world measured and counted." },
    { key: "rainbow", label: "Rainbow", note: "A promise arching over the monsters." },
    { key: "flame", label: "Flame", note: "Warmth that grows outward, never burns." },
    { key: "rays", label: "Rays", note: "Light arriving all at once." },
    { key: "beam", label: "Beam", note: "A word coming down to be read." },
  ] as const
).map((s) => ({ ...s, works: appearsIn(s.key) }));
