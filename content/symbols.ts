import type { RoomSlug, Localized } from "@/lib/types";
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
  label: Localized<string>;
  /** One sentence the artist can replace in her own voice. */
  note: Localized<string>;
  works: RoomSlug[];
}

const appearsIn = (key: string): RoomSlug[] =>
  works.filter((w) => w.symbols.includes(key)).map((w) => w.slug);

export const symbols: SymbolDef[] = (
  [
    {
      key: "heart",
      label: { ar: "قلب", en: "Heart" },
      note: { ar: "وجنات وبالونات وحقول كاملة منها.", en: "Cheeks, balloons and whole fields of them." },
    },
    {
      key: "infinity",
      label: { ar: "اللانهاية", en: "Infinity" },
      note: { ar: "إشارة هادئة إلى شيء بلا نهاية.", en: "A quiet sign of something without end." },
    },
    {
      key: "eye",
      label: { ar: "عين", en: "Eye" },
      note: { ar: "المراقبة، وأن تكون مراقَبًا.", en: "Watching, and being watched." },
    },
    {
      key: "question",
      label: { ar: "علامة استفهام", en: "Question mark" },
      note: { ar: "الشك، مرسومًا بالذهب على الأسود.", en: "Doubt, painted in gold on black." },
    },
    {
      key: "lightning",
      label: { ar: "صاعقة", en: "Lightning" },
      note: { ar: "شحنة مفاجئة تعبر حقلًا مسطحًا.", en: "A sudden charge through a flat field." },
    },
    {
      key: "diamond",
      label: { ar: "معيّن", en: "Diamond" },
      note: { ar: "شيء صغير وثمين.", en: "Something small and precious." },
    },
    {
      key: "sparkle",
      label: { ar: "بريق", en: "Sparkle" },
      note: { ar: "الضوء يلتقط على حافة لحظة.", en: "Light catching on the edge of a moment." },
    },
    {
      key: "music-note",
      label: { ar: "نوتة موسيقية", en: "Music note" },
      note: { ar: "أغنية الطيور تطفو حرًة.", en: "The birds' song floating free." },
    },
    {
      key: "balloon",
      label: { ar: "بالون", en: "Balloon" },
      note: { ar: "فرح على خيط أسود رفيع.", en: "Joy on a thin black string." },
    },
    {
      key: "dots",
      label: { ar: "نقاط", en: "Dots" },
      note: { ar: "مطر، ونمش، ونفَس.", en: "Rain, freckles and breath." },
    },
    {
      key: "math",
      label: { ar: "إشارات رياضية", en: "Math signs" },
      note: { ar: "العالم مقيسًا ومعدودًا.", en: "The world measured and counted." },
    },
    {
      key: "rainbow",
      label: { ar: "قوس قزح", en: "Rainbow" },
      note: { ar: "وعد يقوس فوق الوحوش.", en: "A promise arching over the monsters." },
    },
    {
      key: "flame",
      label: { ar: "لهب", en: "Flame" },
      note: { ar: "دفء ينمو للخارج، ولا يحرق أبدًا.", en: "Warmth that grows outward, never burns." },
    },
    {
      key: "rays",
      label: { ar: "أشعة", en: "Rays" },
      note: { ar: "الضوء يصل كله دفعة واحدة.", en: "Light arriving all at once." },
    },
    {
      key: "beam",
      label: { ar: "شعاع", en: "Beam" },
      note: { ar: "كلمة تنزل لتُقرأ.", en: "A word coming down to be read." },
    },
  ] as const
).map((s) => ({
  ...s,
  label: { ...s.label },
  note: { ...s.note },
  works: appearsIn(s.key),
}));
