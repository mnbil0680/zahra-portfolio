/**
 * Builds content/image-meta.json: intrinsic size + tiny blur placeholder for
 * every image in public/works and public/artist. Run after adding or replacing
 * photos:
 *
 *   bun run prepare
 *
 * Writes only the derived data; your original files are never modified.
 */
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const roots = ["public/works", "public/artist", "public/brand"];
const outPath = "content/image-meta.json";
const out = {};

async function add(p) {
  const { width, height } = await sharp(p).metadata();
  if (!width || !height) return;
  const buf = await sharp(p).resize(16).blur(1).jpeg({ quality: 40 }).toBuffer();
  out[`/${p.replace(/^public\//, "")}`] = {
    width,
    height,
    blurDataURL: `data:image/jpeg;base64,${buf.toString("base64")}`,
  };
}

for (const root of roots) {
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const dir = path.join(root, entry.name);
      for (const file of await readdir(dir)) {
        if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue;
        await add(path.join(dir, file));
      }
    } else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) {
      await add(path.join(root, entry.name));
    }
  }
}

await writeFile(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`✔ ${outPath} (${Object.keys(out).length} images)`);
