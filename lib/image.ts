import type { ImageSource } from "@/lib/types";
import imageMeta from "@/content/image-meta.json";

type Meta = { width: number; height: number; blurDataURL: string };

const meta = imageMeta as Record<string, Meta>;

/**
 * Resolves intrinsic size and blur placeholder from content/image-meta.json.
 * Run `bun run prepare` after adding or replacing files in public/works or
 * public/artist.
 */
export function imageSource(src: string, alt: { ar: string; en: string }): ImageSource {
  const m = meta[src];
  if (!m) {
    throw new Error(
      `Missing image metadata for "${src}". Add the file under public/ and run \`bun run prepare\`.`
    );
  }
  return { src, width: m.width, height: m.height, blurDataURL: m.blurDataURL, alt };
}
