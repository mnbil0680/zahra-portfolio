import type { Work } from "@/lib/types";
import { imageSource } from "@/lib/image";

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
    image: imageSource("/works/iqra/cover.jpeg", {
      ar: "لوحة لفتاة بشعر بني طويل وثوب أبيض، مغمضة العينين، تحمل كتابًا ورديًا. ينزل شعاع أزرق فاتح من نص عربي نحوها من أعلى. طيور بيضاء تغني من أغصان بنية بأوراق ذهبية على خلفية خضراء مخططة.",
      en: "Painting of a girl with long brown hair and a white dress, eyes closed, holding a pink book. A pale-blue beam of Arabic text comes down toward her from the top edge. White birds sing from brown branches with gold leaves against a streaky green background.",
    }),
    details: [
      imageSource("/works/iqra/detail-1.jpeg", {
        ar: "منظر قريب لوجه الفتاة: بشرة صفراء، عينان مغمضتان برموش، ووجنتان ورديتان على شكل قلب، وقلب ذهبي صغير على الذقن.",
        en: "Close-up of the girl's face: yellow skin, closed lashed eyes, heart-shaped pink cheeks and a small gold heart on the chin.",
      }),
      imageSource("/works/iqra/detail-2.jpeg", {
        ar: "منظر قريب للشعاع الأزرق الفاتح وقد كُتب عليه النص العربي، والطيور البيضاء والأغصان على الخلفية الخضراء.",
        en: "Close-up of the pale-blue beam carrying the Arabic text, with white birds and branches on the green background.",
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
    image: imageSource("/works/held-by-monsters/cover.jpeg", {
      ar: "لوحة على قماش رمادي داكن. فتاة بشعر كستنائي ووجه تغطيه نقاط حمراء صغيرة وخيوط ذهبية عبر فمها ودموع زرقاء، تقف بين وحوش ملوّنة مبتسمة وبالونات وقلوب حمراء، تحت قوس قزح سميك الخطوط.",
      en: "Painting on a dark grey canvas. A girl with auburn hair, a face covered in small red dots, golden stitches across her mouth and blue tears stands among colourful smiling monsters, balloons and red hearts, beneath a thick-outlined rainbow.",
    }),
    details: [
      imageSource("/works/held-by-monsters/detail-1.jpeg", {
        ar: "منظر قريب لوجه الفتاة بفم مخيط ودموع زرقاء ونمش أحمر.",
        en: "Close-up of the girl's face with stitched mouth, blue tears and red freckles.",
      }),
      imageSource("/works/held-by-monsters/detail-2.jpeg", {
        ar: "منظر قريب من أسفل اللوحة: وحش وردي مبتسم، وكعكة محشوة بعيون، ووحشان أخضر وأحمر، وقلب أحمر على الخلفية الرمادية.",
        en: "Close-up of the lower part of the painting: a smiling pink monster, a sprinkle doughnut with eyes, green and red monsters, and a red heart on the grey ground.",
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
    image: imageSource("/works/two-halves/cover.jpeg", {
      ar: "لوحة مربعة لوجه مقسوم في المنتصف: النصف الأيسر أصفر بشعر أسود وعين بنية كبيرة وشارب؛ والنصف الأيمن أزرق بشعر أحمر وعين مغمضة برموش وشفاه حمراء. حوله لوحات مستطيلة من القلوب والنقاط والصواعق والمعينات.",
      en: "Square painting of a face split down the middle: the left half yellow with black hair, one large brown eye and a moustache; the right half blue with red hair, a closed lashed eye and red lips. Around it are rectangular panels of hearts, dots, lightning bolts and diamonds.",
    }),
    details: [
      imageSource("/works/two-halves/detail-1.jpeg", {
        ar: "منظر قريب للوجه المقسوم: عين بنية مفتوحة على النصف الأصفر، وعين مغمضة على النصف الأزرق.",
        en: "Close-up of the split face: one open brown eye on the yellow half, one closed eye on the blue half.",
      }),
      imageSource("/works/two-halves/detail-2.jpeg", {
        ar: "منظر قريب للنصف الأيمن من الوجه الأزرق والشعر الأحمر، وإلى جانبه لوحة القلوب الوردية وعلامات استفهام سوداء.",
        en: "Close-up of the blue right half of the face and red hair, beside the pink hearts panel and black question marks.",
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
      ar: "فتاة مبتسمة تحت مروحة من الأشعة الباستيلية، تراقبها وجوه كبيرة.",
      en: "A smiling girl under a fan of pastel rays, watched by oversized faces.",
    },
    story: {
      ar: [
        "تفتح مروحة من الأشعة المسطحة من المركز السفلي — برتقالي، وزبدي، ونعناعي، وسماوي، وموفي، متقابلة. نقاط بيضاء وقلوب حمراء صغيرة وبريق ذهبي رباعي ينساب في الضوء.",
        "وجوه كبيرة تميل من الحواف العلوية والجانبية، مقطوعة بحافة القماش. فوق الفتاة، شخصية زرقاء صغيرة تحمل علامة اللانهاية على صدرها. ينقسم النصف السفلي إلى لوحتين: خطوط ذهبية رفيعة على عنابي في اليسار، وعيون محاطة بالأزرق على أحمر في اليمين. تغمض عينيها وتبتسم رغم كل ذلك.",
      ],
      en: [
        "A fan of flat colour rays opens from the lower centre — orange, butter, mint, sky and mauve, mirrored. White dots, small red hearts and four-point sparkles drift through the light.",
        "Oversized faces lean in from the top and side edges, cropped by the canvas. Above the girl, a small blue figure carries an infinity sign on its chest. The lower half splits into two panels: thin gold lines on maroon at the left, blue-ringed eyes on red at the right. She closes her eyes and smiles through all of it.",
      ],
    },
    tags: ["portrait", "pattern", "emotion"],
    image: imageSource("/works/rays/cover.jpeg", {
      ar: "لوحة طويلة لفتاة مبتسمة بشعر ذهبي مجعّد وثوب كحلي، وفوق رأسها شخصية زرقاء صغيرة تحمل علامة اللانهاية. أشعة باستيلية تنفجر إلى الأعلى حول وجوه كبيرة تنظر من الحواف.",
      en: "Tall painting of a smiling girl with curly golden hair and a navy dress, with a small blue figure marked with an infinity sign above her head. Pastel rays burst upward past oversized faces looking in from the edges.",
    }),
    details: [
      imageSource("/works/rays/detail-1.jpeg", {
        ar: "منظر قريب لوجه الفتاة المبتسم المغمض العينين بوجنات على شكل قلب، والشخصية الزرقاء الصغيرة التي تحمل علامة اللانهاية فوق رأسها.",
        en: "Close-up of the girl's closed smiling face with heart-shaped cheeks and the small blue figure carrying an infinity sign above her.",
      }),
      imageSource("/works/rays/detail-2.jpeg", {
        ar: "منظر قريب للوحة العيون المحاطة بالأزرق على الأحمر، وإلى جانبها شعر الفتاة الذهبي.",
        en: "Close-up of the red panel of blue-ringed eyes beside the girl's golden hair.",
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
    image: imageSource("/works/aura/cover.jpeg", {
      ar: "لوحة لفتاة مبتسمة مغمضة العينين ووجناتها على شكل قلب، ذراعاها مفتوحتان في ثوب أبيض بياقة وحزام تركوازي، تحيط بها هالة لهبية متعددة الطبقات من الأحمر والبرتقالي والعنبري على خلفية رمادية بعلامات فرشاة ذهبية.",
      en: "Painting of a smiling girl with closed eyes and heart-shaped cheeks, arms stretched wide in a white dress with a teal collar and belt, surrounded by a layered red, orange and amber flame-shaped glow against a grey background with gold brush marks.",
    }),
    details: [
      imageSource("/works/aura/detail-1.jpeg", {
        ar: "منظر قريب لوجه الفتاة الأصفر الليموني وعينيها المغمضتين ووجنتيها على شكل قلب.",
        en: "Close-up of the girl's lemon-yellow face, closed eyes and heart cheeks.",
      }),
      imageSource("/works/aura/detail-2.jpeg", {
        ar: "منظر قريب للثوب الأبيض بياقته وحزامه التركوازيين ويديها المفتوحتين.",
        en: "Close-up of the white dress with its teal collar and belt, and her open hands.",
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
