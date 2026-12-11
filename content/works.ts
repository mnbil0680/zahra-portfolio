import type { Work, WorkTag } from "@/lib/types";
import { workImage } from "@/lib/image";

/**
 * Content is typed so a missing alt text, palette or ratio fails the build.
 *
 * TODO (artist to supply): real titles, years, dimensions, confirmed medium,
 * one short note per work, and 2–4 close-up photographs per painting.
 * The images below are generated stand-ins — replace the files in
 * public/works/<slug>/ and run `bun run prepare`.
 *
 * NOTE: `iqra.text` is intentionally absent. Qur'an 96:1–5 must be supplied
 * with verified diacritics before it is displayed; never ship a guess.
 */

export const tagLabels: Record<WorkTag, string> = {
  portrait: "Portraits",
  pattern: "Pattern",
  faith: "Faith",
  emotion: "Emotion",
};

export const works: Work[] = [
  {
    slug: "iqra",
    title: "Iqra",
    medium: "Acrylic on canvas",
    summary:
      "A girl reads beneath a beam of light while white birds sing from golden-leafed branches.",
    story: [
      "A girl sits frontally at the centre of a dry-brushed green field, holding a pink book with a gold spine. A pale-blue beam descends from the top edge toward her head, carrying hand-painted Arabic script that stays the same blue as the light it travels in.",
      "Four white birds with closed eyes sing from brown branches threaded with gold leaves. Thin gold lines run through her hair; a small gold heart sits on her chin. Nothing in the room is loud — the composition is mirrored left and right, but never exactly, so the green keeps breathing.",
    ],
    tags: ["portrait", "faith"],
    image: workImage(
      "/works/iqra/cover.png",
      "Painting of a girl with long brown hair and a white dress, eyes closed, holding a pink book. A pale-blue beam of Arabic text comes down toward her from the top edge. White birds sing from brown branches with gold leaves against a streaky green background."
    ),
    details: [
      workImage(
        "/works/iqra/detail-1.png",
        "Close-up of the girl's face: yellow skin, closed lashed eyes, heart-shaped pink cheeks and a small gold heart on the chin."
      ),
      workImage(
        "/works/iqra/detail-2.png",
        "Close-up of the pink book with a gold spine and the white dress below the beam of light."
      ),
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
    title: "Held by Monsters",
    medium: "Acrylic on canvas",
    summary:
      "A stitched girl stands among friendly monsters, balloons and a heavy-outlined rainbow.",
    story: [
      "On a dark charcoal ground, a girl with auburn hair stands with golden stitches across her mouth and blue tears on her cheeks. Small red dots cover her face like freckles turned up loud.",
      "Around her, a crowd of monsters leans in: donuts, worms, a carrot, a ghost. Their thick ink outlines make every colour glow against the dark. Above the group, a four-band rainbow arcs over balloon strings and red hearts — a crowd that is strange, and clearly on her side.",
    ],
    tags: ["portrait", "emotion"],
    image: workImage(
      "/works/held-by-monsters/cover.png",
      "Painting on a dark grey canvas. A girl with auburn hair, a face covered in small red dots, golden stitches across her mouth and blue tears stands among colourful smiling monsters, balloons and red hearts, beneath a thick-outlined rainbow."
    ),
    details: [
      workImage(
        "/works/held-by-monsters/detail-1.png",
        "Close-up of the girl's face with stitched mouth, blue tears and red freckles."
      ),
      workImage(
        "/works/held-by-monsters/detail-2.png",
        "Close-up of a purple monster with horns and round eyes beside a balloon string."
      ),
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
    title: "Two Halves",
    medium: "Acrylic on canvas",
    summary:
      "A face split yellow and blue, surrounded by panels of hearts, lightning, diamonds and signs.",
    story: [
      "A square canvas divided into rectangular panels, each filled with a single repeated symbol: hearts inside rings, lightning bolts, exclamation marks, diamonds, dots, math signs. Hard straight edges, flat colour, no blending.",
      "Across the middle, one face is split vertically. The left half is yellow with black hair, a single large brown eye and a moustache; the right is blue with red hair, a closed lashed eye and red lips. The panels hold the pattern; the face curves over them and refuses to be a panel at all.",
    ],
    tags: ["portrait", "pattern"],
    featured: true,
    image: workImage(
      "/works/two-halves/cover.png",
      "Square painting of a face split down the middle: the left half yellow with black hair, one large brown eye and a moustache; the right half blue with red hair, a closed lashed eye and red lips. Around it are rectangular panels of hearts, dots, lightning bolts and diamonds."
    ),
    details: [
      workImage(
        "/works/two-halves/detail-1.png",
        "Close-up of the split face: one open brown eye on the yellow half, one closed eye on the blue half."
      ),
      workImage(
        "/works/two-halves/detail-2.png",
        "Close-up of the surrounding panels: crimson hearts with rose rings and cream dots."
      ),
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
    title: "Rays",
    medium: "Acrylic on canvas",
    summary:
      "A smiling girl under a fan of pastel rays, watched by six oversized faces.",
    story: [
      "A fan of flat colour rays opens from the lower centre — orange, butter, mint, sky and mauve, mirrored. White dots, small red hearts and four-point sparkles drift through the light.",
      "Six oversized faces lean in from the top and side edges, cropped by the canvas. Above the girl, a small blue figure carries an infinity sign on its chest. The lower half splits into two panels: thin gold lines on maroon at the left, blue-ringed eyes on red at the right. She closes her eyes and smiles through all of it.",
    ],
    tags: ["portrait", "pattern", "emotion"],
    image: workImage(
      "/works/rays/cover.png",
      "Tall painting of a smiling girl with curly golden hair and a navy dress, with a small blue figure marked with an infinity sign above her head. Pastel rays burst upward past six large faces looking in from the edges."
    ),
    details: [
      workImage(
        "/works/rays/detail-1.png",
        "Close-up of the girl's closed smiling face with heart-shaped cheeks beneath the ray fan."
      ),
      workImage(
        "/works/rays/detail-2.png",
        "Close-up of the surrounding faces and the sparkles scattered through the rays."
      ),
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
    title: "Aura",
    medium: "Acrylic on canvas",
    summary:
      "A girl with arms stretched wide inside a layered flame of red, orange and amber.",
    story: [
      "Grey ground, brushed horizontally, flecked with ochre and gold. A girl in a white dress with a teal collar and belt stands with her arms open, eyes closed, cheeks shaped like hearts.",
      "Behind her, a flame-shaped aura builds in four nested bands from deep red to amber. It is the most open of the paintings: the air around her is quiet, and the colour does all the talking.",
    ],
    tags: ["portrait", "emotion"],
    image: workImage(
      "/works/aura/cover.png",
      "Painting of a smiling girl with closed eyes and heart-shaped cheeks, arms stretched wide in a white dress with a teal collar and belt, surrounded by a layered red, orange and amber flame-shaped glow against a grey background with gold brush marks."
    ),
    details: [
      workImage(
        "/works/aura/detail-1.png",
        "Close-up of the girl's lemon-yellow face, closed eyes and heart cheeks."
      ),
      workImage(
        "/works/aura/detail-2.png",
        "Close-up of the nested red, orange and amber flame bands behind her."
      ),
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
