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

Every page exists in both languages. Arabic is the default:

`/ar` · `/ar/works` · `/ar/works/[slug]` (5 pages) · `/ar/about` · `/ar/contact`
and the same set under `/en`. `sitemap.xml` and `robots.txt` live at the root.

`/` and any unprefixed path redirect to the remembered language (`NEXT_LOCALE`
cookie), falling back to `/ar`. The switcher links to the same page in the other
language and updates that cookie.

## Structure

```
app/[lang]/     root layout (lang/dir), pages, template, error, loading, not-found
app/            globals.css, global-not-found.tsx, sitemap.ts, robots.ts
proxy.ts        unprefixed → /ar|/en redirect
components/
  art/          CanvasFrame, PatternTile, RayBurst, AuraHalo
  gallery/      PatchworkGrid, WorkCard, Lightbox, PaletteStrip, WorkNav, filters
  layout/       SiteHeader, MobileMenu, LanguageSwitcher, Footer
  motion/       MotionProvider (LazyMotion), Reveal, Parallax, Magnetic
  sections/     Hero, TheWall, AboutTeaser, SymbolRow, ContactStrip, WorkDetail
  ui/           Button, NavLink, Sticker, LoadingMark
content/        works.ts, symbols.ts, dictionaries/{ar,en}.ts, image-meta.json (generated)
lib/            site.ts, types.ts, i18n.ts, locale.ts, seo.ts, localize.ts, image.ts, glyphs.ts, cn.ts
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

- artist name/signature and city (email and socials are set in `lib/site.ts`)
- real titles, years, dimensions, confirmed medium
- one short note per work
- **Arabic copy is a first draft** in `content/dictionaries/ar.ts`, `content/works.ts`
  and `content/symbols.ts`; proofread it in the artist's voice.
- **Qur'an 96:1–5 for *Iqra* is intentionally absent.** It is only rendered when
  `iqra.text` is set, and must be verified (full text, correct diacritics) first.

## Notes

- TypeScript strict, no `any`; server components by default.
- Tokens are the only source of colour, spacing, motion; new tokens go in
  `app/globals.css` **and** `docs/Design-System.md` in the same change.
- Cache Components is enabled: `new Date()` / `Math.random()` during prerender fails the build.
- Motion uses `LazyMotion` + `domAnimation`; no layout animations.
- Arabic runs RTL with Baloo Bhaijaan 2; `html[lang="ar"]` in `globals.css` owns the type overrides.
