/**
 * Builds content/image-meta.json: intrinsic size + tiny blur placeholder for
 * every painting image in public/works. Run after adding or replacing photos:
 *
 *   bun run prepare
 *
 * Writes only the derived data; your original files are never modified.
 */
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = "public/works";
const outPath = "content/image-meta.json";
const out = {};

const slugs = await readdir(root, { withFileTypes: true });
for (const entry of slugs) {
  if (!entry.isDirectory()) continue;
  const dir = path.join(root, entry.name);
  for (const file of await readdir(dir)) {
    if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue;
    const p = path.join(dir, file);
    const { width, height } = await sharp(p).metadata();
    if (!width || !height) continue;
    const buf = await sharp(p).resize(16).blur(1).jpeg({ quality: 40 }).toBuffer();
    out[`/${p.replace(/^public\//, "")}`] = {
      width,
      height,
      blurDataURL: `data:image/jpeg;base64,${buf.toString("base64")}`,
    };
  }
}

await writeFile(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`✔ ${outPath} (${Object.keys(out).length} images)`);
