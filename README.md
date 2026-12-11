# Painted Rooms — Zahra's portfolio

A static Next.js portfolio that hangs each painting in its own colour-tinted room.
Built from three specs in `docs/`:

- `Design-System.md` — tokens, components, motion (source of truth)
- `UI-UX-Analysis.md` — experience, pages, accessibility
- `Portfolio-NextJS-Guide.md` — implementation reference (targets `src/`; this repo keeps everything at the root)

## Run

```bash
bun install
bun dev          # http://localhost:3000
bun run build && bun start
```

Other scripts:

| Script | Purpose |
| --- | --- |
| `bun run lint` | ESLint (ignores `.opencode/**`) |
| `bunx tsc --noEmit` | Type check |
| `bun run prepare` | Rebuild `content/image-meta.json` (sizes + blur placeholders) after changing images |
| `bun run placeholders` | Regenerate the stand-in artwork in `public/works/` |

## Routes

`/` · `/works` · `/works/[slug]` (5 static pages) · `/about` · `/contact` · `404` · `sitemap.xml` · `robots.txt`

## Structure

```
app/            routes, layout, template, globals.css (tokens + patterns)
components/
  art/          CanvasFrame, PatternTile, RayBurst, AuraHalo
  gallery/      PatchworkGrid, WorkCard, Lightbox, PaletteStrip, WorkNav, filters
  layout/       SiteHeader, MobileMenu, Footer
  motion/       MotionProvider (LazyMotion), Reveal, Parallax, Magnetic
  sections/     Hero, TheWall, AboutTeaser, SymbolRow, ContactStrip, WorkDetail
  ui/           Button, NavLink, Sticker, LoadingMark
content/        works.ts, symbols.ts, image-meta.json (generated)
lib/            site.ts, types.ts, image.ts, glyphs.ts, cn.ts
scripts/        generate-placeholders.mjs, prepare-images.mjs
public/works/   one folder per painting: cover.png, detail-1.png, detail-2.png
```

## Replace the stand-in paintings

The images in `public/works/` are **generated placeholders** that follow each
painting's palette and motifs. To use the real work:

1. Crop each photograph to the canvas edge, perspective-correct, remove wall/shadow/paint
   drops, export sRGB (3200 px long edge recommended).
2. Overwrite `public/works/<slug>/cover.png`, `detail-1.png`, `detail-2.png`
   (JPEG/WebP also work — update the paths in `content/works.ts` if extensions change).
3. Run `bun run prepare` to refresh intrinsic sizes and blur placeholders.
4. `bun run build` — a missing image or alt text fails loudly.

## Content still to confirm

`lib/site.ts` and `content/works.ts` mark every placeholder with `TODO`:

- artist name, email, socials, location
- real titles, years, dimensions, confirmed medium
- one short note per work
- **Qur'an 96:1–5 for *Iqra* is intentionally absent.** It is only rendered when
  `iqra.text` is set, and must be verified (full text, correct diacritics) first.

## Notes

- TypeScript strict, no `any`; server components by default.
- Tokens are the only source of colour, spacing, motion; new tokens go in
  `app/globals.css` **and** `docs/Design-System.md` in the same change.
- Cache Components is enabled: `new Date()` / `Math.random()` during prerender fails the build.
- Motion uses `LazyMotion` + `domAnimation`; no layout animations.
