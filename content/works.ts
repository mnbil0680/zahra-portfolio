import type { Work } from "@/lib/types";
import { workImage } from "@/lib/image";

/**
 * Content is typed so a missing alt text, palette, ratio or one of the two
 * languages fails the build.
 *
 * TODO (artist to supply): real titles, years, dimensions, confirmed medium,
 * one short note per work, and 2–4 close-up photographs per painting.
 * The images below are generated stand-ins — replace the files in
 * public/works/<slug>/ and run `bun run prepare`.
 *
 * REVIEW: Arabic copy is a first draft in Modern Standard Arabic.
 *
 * NOTE: `iqra.text` is intentionally absent. Qur'an 96:1–5 must be supplied
 * with verified diacritics before it is displayed; never ship a guess.
 */
export const works: Work[] = [
  {
    slug: "iqra",
    title: { ar: "اقرأ", en: "Iqra" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "فتاة تقرأ تحت شعاع من الضوء، وطيور بيضاء تغني من أغصان بأوراق ذهبية.",
      en: "A girl reads beneath a beam of light while white birds sing from golden-leafed branches.",
    },
    story: {
      ar: [
        "تجلس فتاة في وسط حقل أخضر ممسوح بالفرشاة، تحمل كتابًا ورديًا بكعب ذهبي. ينزل شعاع أزرق فاتح من الحافة العليا نحو رأسها، يحمل نصًا عربيًا مرسومًا باليد يبقى باللون الأزرق نفسه الذي يسافر فيه الضوء.",
        "تغني أربعة طيور بيضاء مغمضة العيون من أغصان بنية تتخللها أوراق ذهبية. خطوط ذهبية رفيعة تجري في شعرها، وقلب ذهبي صغير يجلس على ذقنها. لا شيء في الغرفة صاخب — والتكوين متقابل يمينًا ويسارًا، لكنه ليس متطابقًا أبدًا، فيبقى الأخضر يتنفس.",
      ],
      en: [
        "A girl sits frontally at the centre of a dry-brushed green field, holding a pink book with a gold spine. A pale-blue beam descends from the top edge toward her head, carrying hand-painted Arabic script that stays the same blue as the light it travels in.",
        "Four white birds with closed eyes sing from brown branches threaded with gold leaves. Thin gold lines run through her hair; a small gold heart sits on her chin. Nothing in the room is loud — the composition is mirrored left and right, but never exactly, so the green keeps breathing.",
      ],
    },
    tags: ["portrait", "faith"],
    image: workImage("/works/iqra/cover.png", {
      ar: "لوحة لفتاة بشعر بني طويل وثوب أبيض، مغمضة العينين، تحمل كتابًا ورديًا. ينزل شعاع أزرق فاتح من نص عربي نحوها من أعلى. طيور بيضاء تغني من أغصان بنية بأوراق ذهبية على خلفية خضراء مخططة.",
      en: "Painting of a girl with long brown hair and a white dress, eyes closed, holding a pink book. A pale-blue beam of Arabic text comes down toward her from the top edge. White birds sing from brown branches with gold leaves against a streaky green background.",
    }),
    details: [
      workImage("/works/iqra/detail-1.png", {
        ar: "منظر قريب لوجه الفتاة: بشرة صفراء، عينان مغمضتان برموش، ووجنتان ورديتان على شكل قلب، وقلب ذهبي صغير على الذقن.",
        en: "Close-up of the girl's face: yellow skin, closed lashed eyes, heart-shaped pink cheeks and a small gold heart on the chin.",
      }),
      workImage("/works/iqra/detail-2.png", {
        ar: "منظر قريب للكتاب الوردي بكعبه الذهبي والثوب الأبيض تحت شعاع الضوء.",
        en: "Close-up of the pink book with a gold spine and the white dress below the beam of light.",
      }),
    ],
    palette: ["#6BBF7A", "#A9C6E8", "#5A2418", "#C79A3B", "#F6F1E3"],
    grid: {
      base: "col-span-4",
      md: "md:col-span-5",
      lg: "lg:col-span-7 lg:row-span-2",
    },
    symbols: ["heart", "music-note", "beam", "dots"],
  },
  {
    slug: "held-by-monsters",
    title: { ar: "محتضَنة بالوحوش", en: "Held by Monsters" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "فتاة مخيطة تقف بين وحوش ودودة وبالونات وقوس قزح سميك الخطوط.",
      en: "A stitched girl stands among friendly monsters, balloons and a heavy-outlined rainbow.",
    },
    story: {
      ar: [
        "على أرضية فحمية داكنة، تقف فتاة بشعر كستنائي وعينين تفيضان دموعًا زرقاء، وخيوط ذهبية مخيطة عبر فمها. نقاط حمراء صغيرة تغطي وجهها كالنمش وقد رُفعت صوتها.",
        "حولها حشد من الوحوش يميل نحوها: دونات، ودودة، وجزرة، وشبح. خطوطها السوداء السميكة تجعل كل لون متوهجًا على العتمة. فوق المجموعة يقوس قوس قزح بأربعة أشرطة فوق خيوط البالونات وقلوب حمراء — حشد غريب، وواضح أنه في صفها.",
      ],
      en: [
        "On a dark charcoal ground, a girl with auburn hair stands with golden stitches across her mouth and blue tears on her cheeks. Small red dots cover her face like freckles turned up loud.",
        "Around her, a crowd of monsters leans in: donuts, worms, a carrot, a ghost. Their thick ink outlines make every colour glow against the dark. Above the group, a four-band rainbow arcs over balloon strings and red hearts — a crowd that is strange, and clearly on her side.",
      ],
    },
    tags: ["portrait", "emotion"],
    image: workImage("/works/held-by-monsters/cover.png", {
      ar: "لوحة على قماش رمادي داكن. فتاة بشعر كستنائي ووجه تغطيه نقاط حمراء صغيرة وخيوط ذهبية عبر فمها ودموع زرقاء، تقف بين وحوش ملوّنة مبتسمة وبالونات وقلوب حمراء، تحت قوس قزح سميك الخطوط.",
      en: "Painting on a dark grey canvas. A girl with auburn hair, a face covered in small red dots, golden stitches across her mouth and blue tears stands among colourful smiling monsters, balloons and red hearts, beneath a thick-outlined rainbow.",
    }),
    details: [
      workImage("/works/held-by-monsters/detail-1.png", {
        ar: "منظر قريب لوجه الفتاة بفم مخيط ودموع زرقاء ونمش أحمر.",
        en: "Close-up of the girl's face with stitched mouth, blue tears and red freckles.",
      }),
      workImage("/works/held-by-monsters/detail-2.png", {
        ar: "منظر قريب لوحش بنفسجي بقرون وعيون مستديرة بجانب خيط بالون.",
        en: "Close-up of a purple monster with horns and round eyes beside a balloon string.",
      }),
    ],
    palette: ["#3B3E40", "#D61F3A", "#F5E62E", "#4AA3D8", "#F6F1E3"],
    grid: {
      base: "col-span-4",
      md: "md:col-span-5",
      lg: "lg:col-span-5",
    },
    symbols: ["heart", "balloon", "rainbow", "dots"],
  },
  {
    slug: "two-halves",
    title: { ar: "نصفان", en: "Two Halves" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "وجه مقسوم بين الأصفر والأزرق، تحيط به لوحات من القلوب والصواعق والمعينات والإشارات.",
      en: "A face split yellow and blue, surrounded by panels of hearts, lightning, diamonds and signs.",
    },
    story: {
      ar: [
        "قماش مربع مقسوم إلى لوحات مستطيلة، كل واحدة مملوءة برمز واحد متكرر: قلوب داخل حلقات، وصواعق، وعلامات تعجب، ومعينات، ونقاط، وإشارات رياضية. حواف مستقيمة صلبة، ولون مسطح، بلا مزج.",
        "في المنتصف، ينقسم وجه واحد رأسيًا. النصف الأيسر أصفر بشعر أسود، وعين بنية واحدة كبيرة وشارب؛ والنصف الأيمن أزرق بشعر أحمر، وعين مغمضة برموش ثقيلة وشفاه حمراء. اللوحات تحمل النمط؛ والوجه ينحني فوقها ويرفض أن يكون لوحة.",
      ],
      en: [
        "A square canvas divided into rectangular panels, each filled with a single repeated symbol: hearts inside rings, lightning bolts, exclamation marks, diamonds, dots, math signs. Hard straight edges, flat colour, no blending.",
        "Across the middle, one face is split vertically. The left half is yellow with black hair, a single large brown eye and a moustache; the right is blue with red hair, a closed lashed eye and red lips. The panels hold the pattern; the face curves over them and refuses to be a panel at all.",
      ],
    },
    tags: ["portrait", "pattern"],
    featured: true,
    image: workImage("/works/two-halves/cover.png", {
      ar: "لوحة مربعة لوجه مقسوم في المنتصف: النصف الأيسر أصفر بشعر أسود وعين بنية كبيرة وشارب؛ والنصف الأيمن أزرق بشعر أحمر وعين مغمضة برموش وشفاه حمراء. حوله لوحات مستطيلة من القلوب والنقاط والصواعق والمعينات.",
      en: "Square painting of a face split down the middle: the left half yellow with black hair, one large brown eye and a moustache; the right half blue with red hair, a closed lashed eye and red lips. Around it are rectangular panels of hearts, dots, lightning bolts and diamonds.",
    }),
    details: [
      workImage("/works/two-halves/detail-1.png", {
        ar: "منظر قريب للوجه المقسوم: عين بنية مفتوحة على النصف الأصفر، وعين مغمضة على النصف الأزرق.",
        en: "Close-up of the split face: one open brown eye on the yellow half, one closed eye on the blue half.",
      }),
      workImage("/works/two-halves/detail-2.png", {
        ar: "منظر قريب للوحات المحيطة: قلوب قرمزية بحلقات وردية ونقاط كريمية.",
        en: "Close-up of the surrounding panels: crimson hearts with rose rings and cream dots.",
      }),
    ],
    palette: ["#A24A9A", "#D61F3A", "#EBDD8F", "#4C8FBF", "#2E9E87"],
    grid: {
      base: "col-span-2",
      md: "md:col-span-4",
      lg: "lg:col-span-4",
    },
    symbols: ["heart", "question", "lightning", "diamond", "eyes", "math", "dots"],
  },
  {
    slug: "rays",
    title: { ar: "أشعة", en: "Rays" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "فتاة مبتسمة تحت مروحة من الأشعة الباستيلية، تراقبها ستة وجوه كبيرة.",
      en: "A smiling girl under a fan of pastel rays, watched by six oversized faces.",
    },
    story: {
      ar: [
        "تفتح مروحة من الأشعة المسطحة من المركز السفلي — برتقالي، وزبدي، ونعناعي، وسماوي، وموفي، متقابلة. نقاط بيضاء وقلوب حمراء صغيرة وبريق ذهبي رباعي ينساب في الضوء.",
        "ستة وجوه كبيرة تميل من الحواف العلوية والجانبية، مقطوعة بحافة القماش. فوق الفتاة، شخصية زرقاء صغيرة تحمل علامة اللانهاية على صدرها. ينقسم النصف السفلي إلى لوحتين: خطوط ذهبية رفيعة على عنابي في اليسار، وعيون محاطة بالأزرق على أحمر في اليمين. تغمض عينيها وتبتسم رغم كل ذلك.",
      ],
      en: [
        "A fan of flat colour rays opens from the lower centre — orange, butter, mint, sky and mauve, mirrored. White dots, small red hearts and four-point sparkles drift through the light.",
        "Six oversized faces lean in from the top and side edges, cropped by the canvas. Above the girl, a small blue figure carries an infinity sign on its chest. The lower half splits into two panels: thin gold lines on maroon at the left, blue-ringed eyes on red at the right. She closes her eyes and smiles through all of it.",
      ],
    },
    tags: ["portrait", "pattern", "emotion"],
    image: workImage("/works/rays/cover.png", {
      ar: "لوحة طويلة لفتاة مبتسمة بشعر ذهبي مجعّد وثوب كحلي، وفوق رأسها شخصية زرقاء صغيرة تحمل علامة اللانهاية. أشعة باستيلية تنفجر إلى الأعلى حول ستة وجوه كبيرة تنظر من الحواف.",
      en: "Tall painting of a smiling girl with curly golden hair and a navy dress, with a small blue figure marked with an infinity sign above her head. Pastel rays burst upward past six large faces looking in from the edges.",
    }),
    details: [
      workImage("/works/rays/detail-1.png", {
        ar: "منظر قريب لوجه الفتاة المبتسم المغمض العينين بوجنات على شكل قلب تحت مروحة الأشعة.",
        en: "Close-up of the girl's closed smiling face with heart-shaped cheeks beneath the ray fan.",
      }),
      workImage("/works/rays/detail-2.png", {
        ar: "منظر قريب للوجوه المحيطة والبريق المتناثر في الأشعة.",
        en: "Close-up of the surrounding faces and the sparkles scattered through the rays.",
      }),
    ],
    palette: ["#C77DB5", "#F28C28", "#EBDD8F", "#4AA3D8", "#1B2F7A"],
    grid: {
      base: "col-span-4",
      md: "md:col-span-4",
      lg: "lg:col-span-4",
    },
    symbols: ["heart", "infinity", "sparkle", "eye", "rays"],
  },
  {
    slug: "aura",
    title: { ar: "هالة", en: "Aura" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "فتاة بذراعين مفتوحتين داخل لهب متعدد الطبقات من الأحمر والبرتقالي والعنبري.",
      en: "A girl with arms stretched wide inside a layered flame of red, orange and amber.",
    },
    story: {
      ar: [
        "أرضية رمادية، ممسوحة أفقيًا، مرشوشة بلمسات من الأصفر المغرة والذهبي. تقف فتاة بثوب أبيض وياقة وحزام بلون التركواز، ذراعاها مفتوحتان، عيناها مغمضتان، ووجنتاها على شكل قلب.",
        "خلفها، يبني لهبٌ متعدد الطبقات هالةً من أربعة أشرطة متداخلة من الأحمر الداكن إلى العنبري. إنها الأكثر انفتاحًا بين اللوحات: الهواء حولها هادئ، واللون هو من يتكلم.",
      ],
      en: [
        "Grey ground, brushed horizontally, flecked with ochre and gold. A girl in a white dress with a teal collar and belt stands with her arms open, eyes closed, cheeks shaped like hearts.",
        "Behind her, a flame-shaped aura builds in four nested bands from deep red to amber. It is the most open of the paintings: the air around her is quiet, and the colour does all the talking.",
      ],
    },
    tags: ["portrait", "emotion"],
    image: workImage("/works/aura/cover.png", {
      ar: "لوحة لفتاة مبتسمة مغمضة العينين ووجناتها على شكل قلب، ذراعاها مفتوحتان في ثوب أبيض بياقة وحزام تركوازي، تحيط بها هالة لهبية متعددة الطبقات من الأحمر والبرتقالي والعنبري على خلفية رمادية بعلامات فرشاة ذهبية.",
      en: "Painting of a smiling girl with closed eyes and heart-shaped cheeks, arms stretched wide in a white dress with a teal collar and belt, surrounded by a layered red, orange and amber flame-shaped glow against a grey background with gold brush marks.",
    }),
    details: [
      workImage("/works/aura/detail-1.png", {
        ar: "منظر قريب لوجه الفتاة الأصفر الليموني وعينيها المغمضتين ووجنتيها على شكل قلب.",
        en: "Close-up of the girl's lemon-yellow face, closed eyes and heart cheeks.",
      }),
      workImage("/works/aura/detail-2.png", {
        ar: "منظر قريب لأشرطة اللهب المتداخلة الحمراء والبرتقالية والعنبرية خلفها.",
        en: "Close-up of the nested red, orange and amber flame bands behind her.",
      }),
    ],
    palette: ["#8E9092", "#B3121F", "#E8731F", "#F28C28", "#D9992B"],
    grid: {
      base: "col-span-4",
      md: "md:col-span-4",
      lg: "lg:col-span-4",
    },
    symbols: ["heart", "flame", "dots"],
  },
];

export const getWork = (slug: string): Work | undefined =>
  works.find((w) => w.slug === slug);

export const featuredWork = (): Work => works.find((w) => w.featured) ?? works[0];

export function neighbours(slug: string): { prev: Work; next: Work } {
  const i = works.findIndex((w) => w.slug === slug);
  const len = works.length;
  return {
    prev: works[(i - 1 + len) % len],
    next: works[(i + 1) % len],
  };
}

export const tags = Array.from(new Set(works.flatMap((w) => w.tags)));
