import type { ImageSource } from "@/lib/types";
import imageMeta from "@/content/image-meta.json";

type Meta = { width: number; height: number; blurDataURL: string };

const meta = imageMeta as Record<string, Meta>;

/**
 * Resolves intrinsic size and blur placeholder from content/image-meta.json.
 * Run `bun run prepare` after adding or replacing images in public/works.
 */
export function workImage(src: string, alt: { ar: string; en: string }): ImageSource {
  const m = meta[src];
  if (!m) {
    throw new Error(
      `Missing image metadata for "${src}". Add the file to public/works and run \`bun run prepare\`.`
    );
  }
  return { src, width: m.width, height: m.height, blurDataURL: m.blurDataURL, alt };
}
