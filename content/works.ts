import type { Work } from "@/lib/types";
import { imageSource } from "@/lib/image";

/**
 * Content is typed so a missing alt text, palette, ratio or one of the two
 * languages fails the build.
 *
 * NOTE: the Arabic descriptions for all five works were supplied by the artist
 * and lightly edited for spelling and punctuation. Years, dimensions and the
 * medium still need her final confirmation.
 *
 * NOTE: `iqra.text` carries Qur'an 96:1 exactly as the artist supplied it.
 * Do not add guessed diacritics; any further sacred text needs her verification.
 */
export const works: Work[] = [
  {
    slug: "iqra",
    title: { ar: "اقرأ", en: "Iqra" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "لوحة «اقرأ»: فتاة تقرأ في ضوء أزرق، والقراءة أجمل ما نفعله.",
      en: "The Iqra painting: a girl reading in blue light — reading as the most beautiful thing we do.",
    },
    story: {
      ar: [
        "أول كلمة نزلت من السماء كانت أمرًا بالقراءة.",
        "رسمت «اقرأ» بحب، لأن الفن والقرآن في قلبي لا يفترقان. فكيف لا تكون القراءة أجمل ما نفعله؟",
      ],
      en: [
        "The first word to come down from the sky was a command to read.",
        "I painted Iqra with love, because art and the Qur'an never part in my heart. How could reading not be the most beautiful thing we do?",
      ],
    },
    text: {
      lang: "ar",
      dir: "rtl",
      value: "اقرأ باسم ربك الذي خلق",
      reference: "سورة العلق ٩٦:١",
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
    slug: "perfect-depression",
    title: { ar: "فتاة الاكتئاب المثالية", en: "The Perfect Depressed Girl" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "وجه مخيط الفم ودموع زرقاء ووحوش تحيط بفتاة أنهكها أن تبدو بخير.",
      en: "A stitched mouth, blue tears and monsters around a girl exhausted by having to seem fine.",
    },
    story: {
      ar: [
        "كم أنا باهتة اللون والشعور، مصابة بداء فقدان الوجود. أعيش صراعًا بين الوهم والواقع، وكل من حولي لا يساهم في فهمي، بلا إلقاء اللوم عليّ وتحميلي ما لا أقدر عليه.",
        "كم هي صعبة تلك الشهور والأيام، وكم هو مرهق جدًا أن أنهض من السرير دون رغبة أو شغف بالحياة. أستيقظ كل صباح والألم يتخلخل روحي، أبكي كثيرًا دون سبب، أحتضن وسادتي وأصرخ من الكلل.",
        "سئمت الاستمرار رغم ألم الثقوب في كل مكان. حياتي عبارة عن أحلام محطمة يدفنها وحوش لا ترى ولا تعرف الرحمة. غرقت في موجات بهجة عالية وتعسة؛ مغفلون أولئك الذين يهتفون لك أن تستمر رغم الظروف القهرية والمؤلمة.",
        "لا يعلمون كم ذلك مرهق جدًا: أن نرسم ابتسامة زائفة وضحكة باهتة. كيف لي أمثالي أن يعرفوا ما هي السعادة، إن كانت كل ما يحكمهم عقول مضطربة ومشاعر باردة غير متزنة، قلوبهم فارغة وعيونهم متعبة وصمتهم حاكم الموقف، وهناك ضجيج عارم في صدورهم وصوت محبوس في حناجرهم؟",
      ],
      en: [
        "How colourless I feel, as if I suffer from a loss of existence. I live in a struggle between illusion and reality; no one around me helps me be understood without blaming me or burdening me with what I cannot bear.",
        "How hard those months and days are, how exhausting it is to rise from bed without desire or appetite for life. Every morning I wake with pain seeping through my soul; I cry for no reason, hold my pillow and scream with fatigue.",
        "I am tired of going on despite the ache of holes everywhere. My life is broken dreams buried by monsters that see nothing and know no mercy. I drowned in waves of high joy and misery; fools are those who cheer you on to keep going despite the coercive, painful circumstances.",
        "They do not know how exhausting it is to draw a false smile and a dim laugh. How can people like me know what happiness is, when all that rules them is a disturbed mind and cold, unbalanced feelings, empty hearts, tired eyes and a silence that rules the moment — while an enormous noise rages in their chests and a voice is trapped in their throats?",
      ],
    },
    tags: ["portrait", "emotion"],
    image: imageSource("/works/perfect-depression/cover.jpeg", {
      ar: "لوحة على قماش رمادي داكن. فتاة بشعر كستنائي ووجه تغطيه نقاط حمراء صغيرة وخيوط ذهبية عبر فمها ودموع زرقاء، تقف بين وحوش ملوّنة مبتسمة وبالونات وقلوب حمراء، تحت قوس قزح سميك الخطوط.",
      en: "Painting on a dark grey canvas. A girl with auburn hair, a face covered in small red dots, golden stitches across her mouth and blue tears stands among colourful smiling monsters, balloons and red hearts, beneath a thick-outlined rainbow.",
    }),
    details: [
      imageSource("/works/perfect-depression/detail-1.jpeg", {
        ar: "منظر قريب لوجه الفتاة بفم مخيط ودموع زرقاء ونمش أحمر.",
        en: "Close-up of the girl's face with stitched mouth, blue tears and red freckles.",
      }),
      imageSource("/works/perfect-depression/detail-2.jpeg", {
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
    slug: "union",
    title: { ar: "اتحاد الأنوثة والذكورة", en: "The Union of Femininity and Masculinity" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "وجه ينقسم بين الأصفر والأزرق، وحوله رموز تحرس سؤال الهوية: من نحن؟",
      en: "A face split between yellow and blue, surrounded by symbols guarding the question of identity: who are we?",
    },
    story: {
      ar: [
        "الأنوثة: جمال، عاطفة، خيال، جوهر داخلي، روحانية، وتساؤلات تغوص في الأعماق الفلسفية، تقول غالبًا: «لماذا؟»",
        "الذكورة: تخطيط، عمل، وقت، طاقة، سعي وجهد، وغوص في الصناعة والمعرفة وحل المشكلات، تقول غالبًا: «كيف؟»",
        "من نحن؟ تزاوج بين صفتين، الذكورية والأنثوية، لنتحد ونتطور في رحلة غير نهائية. روح الله فينا أبدعت وصنعت من أجل اللعب واللهو وصنع الأمجاد والجمال والتعبير المطلق والمتعدد عبر جسد إنسان. فما هو تعبيرك الروحي الذي تسعى إليه؟",
      ],
      en: [
        "Femininity: beauty, emotion, imagination, an inner essence, spirituality, and questions that dive into philosophical depths — it usually asks, “Why?”",
        "Masculinity: planning, work, time, energy, effort, and a dive into making, knowledge and problem-solving — it usually asks, “How?”",
        "Who are we? A marriage of two qualities, the masculine and the feminine, so that we unite and evolve on a journey without end. The spirit of God within us created and made — for play and delight, for glory, beauty and absolute, multiple expression through a human body. So what is the spiritual expression you are seeking?",
      ],
    },
    tags: ["portrait", "pattern"],
    featured: true,
    image: imageSource("/works/union/cover.jpeg", {
      ar: "لوحة مربعة لوجه مقسوم في المنتصف: النصف الأيسر أصفر بشعر أسود وعين بنية كبيرة وشارب؛ والنصف الأيمن أزرق بشعر أحمر وعين مغمضة برموش وشفاه حمراء. حوله لوحات مستطيلة من القلوب والنقاط والصواعق والمعينات.",
      en: "Square painting of a face split down the middle: the left half yellow with black hair, one large brown eye and a moustache; the right half blue with red hair, a closed lashed eye and red lips. Around it are rectangular panels of hearts, dots, lightning bolts and diamonds.",
    }),
    details: [
      imageSource("/works/union/detail-1.jpeg", {
        ar: "منظر قريب للوجه المقسوم: عين بنية مفتوحة على النصف الأصفر، وعين مغمضة على النصف الأزرق.",
        en: "Close-up of the split face: one open brown eye on the yellow half, one closed eye on the blue half.",
      }),
      imageSource("/works/union/detail-2.jpeg", {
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
    slug: "passion",
    title: { ar: "شغف", en: "Passion" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "امرأة بذراعين مفتوحتين داخل لهب دافئ، تروي شغفًا هادئًا لا يحتاج إلى صخب.",
      en: "A woman with open arms inside a warm flame, telling a quiet passion that needs no noise.",
    },
    story: {
      ar: [
        "امرأة تقف في منتصف اللوحة بعينين مغمضتين وابتسامة صغيرة، تمدّ ذراعيها كأنها تستقبل الحياة بسلام. يحيط بها لهبٌ متدرّج من الأحمر إلى البرتقالي إلى الأصفر، يلتفّ حولها بدفء لا يؤذي. ثوبها الأبيض الواسع تزيّنه لمسات خضراء هادئة، وخداها يحملان قلبين ورديين صغيرين. وخلف كل هذا خلفية رمادية بضربات فرشاة عفوية، تتناثر فيها بقع ذهبية كشرارات خافتة.",
        "اللوحة تروي شغفًا مطمئنًا، لا يحتاج إلى صخب ليكون حاضرًا.",
      ],
      en: [
        "A woman stands at the centre of the painting with her eyes closed and a small smile, her arms open as if she is receiving life in peace. A flame in gradients of red, orange and yellow surrounds her, curling around her with a warmth that does not burn. Her wide white dress is touched with quiet green, and her cheeks hold two small pink hearts. Behind all this, a grey background of loose brushstrokes is scattered with gold flecks like faint sparks.",
        "The painting tells of a settled passion — one that does not need noise to be present.",
      ],
    },
    tags: ["portrait", "emotion"],
    image: imageSource("/works/passion/cover.jpeg", {
      ar: "لوحة لفتاة مبتسمة مغمضة العينين ووجناتها على شكل قلب، ذراعاها مفتوحتان في ثوب أبيض بياقة وحزام تركوازي، تحيط بها هالة لهبية متعددة الطبقات من الأحمر والبرتقالي والعنبري على خلفية رمادية بعلامات فرشاة ذهبية.",
      en: "Painting of a smiling girl with closed eyes and heart-shaped cheeks, arms stretched wide in a white dress with a teal collar and belt, surrounded by a layered red, orange and amber flame halo against a grey background with gold brush marks.",
    }),
    details: [
      imageSource("/works/passion/detail-1.jpeg", {
        ar: "منظر قريب لوجه الفتاة الأصفر الليموني وعينيها المغمضتين ووجنتيها على شكل قلب.",
        en: "Close-up of the girl's lemon-yellow face, closed eyes and heart cheeks.",
      }),
      imageSource("/works/passion/detail-2.jpeg", {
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
  {
    slug: "liberation",
    title: { ar: "التحرر", en: "Liberation" },
    medium: { ar: "أكريليك على قماش", en: "Acrylic on canvas" },
    summary: {
      ar: "روح تتحرر من مخاوفها وعقدها، في رحلة تجدّد لا تنتهي.",
      en: "A soul freeing itself from fear and guilt, in an endless journey of renewal.",
    },
    story: {
      ar: [
        "أدركت بعين بصيرة دروسًا، وبحب قهرت مخاوفي وعقد ذنبي وجَلد الذات. تحررت روحي أخيرًا، ولكنها بداية فقط.",
        "أسمو بروحي، وتعبر أدواتي عن تجليات ذات أصلية، وتزهق ألف جثة لذاتي القديمة. أعيش لأرى ألف جنازة لنفسي؛ تلك مهنتي وطبعي: تغيّر وتجدّد، لا يأس، والاستسلام يعرف سبيلًا إلى...",
      ],
      en: [
        "With an inner eye I understood lessons; with love I overcame my fears, my knots of guilt and my self-flagellation. My soul is finally free — but this is only the beginning.",
        "I rise with my soul; my tools express the manifestations of an original self, and a thousand corpses of my old self fall away. I live to witness a thousand funerals for myself; that is my craft and my nature: change and renewal, no despair, and surrender knows a path to...",
      ],
    },
    tags: ["portrait", "pattern", "emotion"],
    image: imageSource("/works/liberation/cover.jpeg", {
      ar: "لوحة طويلة لفتاة مبتسمة بشعر ذهبي مجعّد وثوب كحلي، وفوق رأسها شخصية زرقاء صغيرة تحمل علامة اللانهاية. أشعة باستيلية تنفجر إلى الأعلى حول وجوه كبيرة تنظر من الحواف.",
      en: "Tall painting of a smiling girl with curly golden hair and a navy dress, with a small blue figure marked with an infinity sign above her head. Pastel rays burst upward past oversized faces looking in from the edges.",
    }),
    details: [
      imageSource("/works/liberation/detail-1.jpeg", {
        ar: "منظر قريب لوجه الفتاة المبتسم المغمض العينين بوجنات على شكل قلب، والشخصية الزرقاء الصغيرة التي تحمل علامة اللانهاية فوق رأسها.",
        en: "Close-up of the girl's closed smiling face with heart-shaped cheeks and the small blue figure carrying an infinity sign above her.",
      }),
      imageSource("/works/liberation/detail-2.jpeg", {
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
