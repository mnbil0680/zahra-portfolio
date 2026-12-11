# Design System — "Painted Rooms"

> Source of truth for tokens. `UI-UX-Analysis.md` defines the experience; `Portfolio-NextJS-Guide.md` implements this file.
> Colour values are **approximate samples from photographs** of the paintings (screens and cameras shift colour). Treat them as the starting palette and fine-tune against the physical or colour-corrected images.

---

## 1. Design Philosophy

**Painted Rooms**: each page is a calm gallery wall; the paintings bring the colour; each work "tints the room" with its own palette.

Seven principles, all traceable to the paintings:

1. **Whole paintings, neutral wall.** The site background is a warm off-white (the wall in the photographs), so every canvas glows.
2. **Flat colour, thick ink.** Shapes are filled with flat colour and outlined in warm black (as in *Held by Monsters* and the hearts in *Two Halves*).
3. **Sharp containers, soft contents.** Panels/cells/frames have square corners (canvas panels in *Two Halves* and *Rays*); hearts, blobs, rays, flames and stickers are organic.
4. **Pattern is language.** Fields of repeated symbols carry emotion (hearts, eyes, `?`, `!`, ⚡, ♦, dots, math signs).
5. **Radiating centre.** Compositions organise around a centre that emits something: beam, rainbow, rays, aura.
6. **Gold is precious and small.** Metallic accents are thin and rare.
7. **Hand-made, never slick.** Slight irregularity beats perfection; no glass, glow or glossy gradients.

---

## 2. Colour Palette

### 2.1 Core / neutral

| Token | HEX | Source / use |
|---|---|---|
| `--color-ink` | `#14110F` | Warm black outlines (*Held by Monsters*), body text, borders |
| `--color-wall` | `#EFE8DA` | **Site background**; derived from the off-white gallery wall in the photos (lightened for screen) |
| `--color-wall-deep` | `#E2D9C6` | Alternate section background, hover wash |
| `--color-cream` | `#F6F1E3` | Dress white, lightning cream; text on dark surfaces, cards |
| `--color-charcoal` | `#3B3E40` | *Held by Monsters* ground; dark surfaces |
| `--color-slate` | `#8E9092` | *Aura* ground; neutral mid-tone |
| `--color-slate-light` | `#C9CACA` | Light brush streaks |
| `--color-silver` | `#C4C6C8` | Silver accents (heart fills in *Two Halves*) |

### 2.2 Warm family (dominant across the works)

| Token | HEX | Source / use |
|---|---|---|
| `--color-crimson` | `#D61F3A` | Hearts, red hair, primary action fill |
| `--color-ruby` | `#B3121F` | Deep red; **text-safe red** (≈ 5.7:1 on wall), hover for crimson |
| `--color-maroon` | `#7A1A12` | Left wall of *Rays*; deep backgrounds |
| `--color-chestnut` | `#5A2418` | Hair (*Iqra*, *Aura*) |
| `--color-flame` | `#E8731F` | Flame band in *Aura* |
| `--color-orange` | `#F28C28` | Panel in *Two Halves*, ray in *Rays* |
| `--color-ochre` | `#D9992B` | Gold-brown dabs in *Aura* |
| `--color-gold` | `#C79A3B` | Metallic accent (leaf, hair lines, spine, question marks) |
| `--color-sunshine` | `#F5E62E` | Neon lemon faces (*Aura*), sparkles |
| `--color-butter` | `#EBDD8F` | Soft yellow half-face, ray |
| `--color-mustard` | `#D2AE2C` | Face of *Iqra* girl |
| `--color-blush` | `#E9A0A8` | Heart cheeks |
| `--color-rose` | `#D98A92` | Pink bands, heart rings |

### 2.3 Cool family (accent and relief)

| Token | HEX | Source / use |
|---|---|---|
| `--color-sky` | `#4AA3D8` | Ray, math panel |
| `--color-denim` | `#4C8FBF` | Blue half-face |
| `--color-cobalt` | `#1E3FA0` | Blue blob/monster; **focus ring** (≈ 7.6:1 on wall) |
| `--color-navy` | `#1B2F7A` | Dress in *Rays* |
| `--color-beam` | `#A9C6E8` | Light beam in *Iqra* |
| `--color-beam-line` | `#5B86C2` | Beam outline and script |
| `--color-teal` | `#2E9E87` | Teal panels, collar/belt |
| `--color-mint` | `#A8E0D0` | Rays, monsters |
| `--color-leaf` | `#6BBF7A` | *Iqra* ground (main) |
| `--color-leaf-light` | `#A9DDA4` | Light green streaks |
| `--color-leaf-deep` | `#3F9A55` | Deeper green streaks |
| `--color-mauve` | `#C77DB5` | Top ray in *Rays* |
| `--color-plum` | `#A24A9A` | Purple heart panel |

### 2.4 Semantic roles

| Role | Token | Value |
|---|---|---|
| Page background | `--bg` | `var(--color-wall)` |
| Raised surface | `--surface` | `var(--color-cream)` |
| Primary text | `--fg` | `var(--color-ink)` |
| Secondary text | `--fg-muted` | `#4A433D` (≈ 9:1 on wall) |
| Link / text accent | `--accent-text` | `var(--color-ruby)` |
| Action fill | `--accent` | `var(--color-crimson)` |
| Highlight (sparkles, hero accent) | `--highlight` | `var(--color-sunshine)` |
| Outline | `--stroke-color` | `var(--color-ink)` |
| Focus ring | `--focus` | `var(--color-cobalt)` |
| Decorative metal | `--metal` | `var(--color-gold)` |

### 2.5 Room themes (per work)

Each work sets four CSS variables on its page wrapper. Body copy still sits on `--bg`/`--surface`; room colours colour **bands, frames' backdrops and accents**.

| Work | `--room-bg` | `--room-fg` | `--room-accent` | `--room-pop` |
|---|---|---|---|---|
| `iqra` | `#6BBF7A` leaf | `#14110F` | `#A9C6E8` beam | `#C79A3B` gold |
| `perfect-depression` | `#3B3E40` charcoal | `#F6F1E3` cream | `#F5E62E` sunshine | `#D61F3A` crimson |
| `union` | `#2E9E87` teal | `#14110F` | `#F28C28` orange | `#D61F3A` crimson |
| `liberation` | `#C77DB5` mauve | `#14110F` | `#F5E62E` sunshine | `#4AA3D8` sky |
| `passion` | `#8E9092` slate | `#14110F` | `#E8731F` flame | `#D9992B` ochre |

Contrast check (approx.): ink on leaf 8.4:1, on mauve 6.3:1, on teal 5.7:1, on slate ≈ 5.9:1; cream on charcoal 9.7:1.

### 2.6 How the colours work together

- **Warm vs cool**: warm reds/oranges/yellows dominate and bring energy; cool blues/teals/greens give relief. *Pair them in 60/30/10*: 60% wall, 30% one room colour, 10% highlight (crimson/sunshine).
- **Outlines unify**: ink outlines let clashing hues (red + teal + purple) sit together as they do in *Two Halves*.
- **Emphasis hierarchy**: crimson (actions) → sunshine (sparkles/highlights) → gold (fine detail only).
- **Never** place gold or beam-blue text on the wall (≈ 2:1 and 1.6:1).

---

## 3. Typography System

**Observed**: all lettering in the paintings is hand-painted: blocky and slightly uneven (math symbols, `?`, `!`), calligraphic Arabic naskh-style script (*Iqra*), and numerals (clock). Shapes are rounded, stubby and friendly. There is **no running text**, so the type system is a **recommendation** that matches the rounded, hand-made feel.

| Role | Family | Weights | Why |
|---|---|---|---|
| Display / headings (Latin) | **Fredoka** | 500, 600 | Rounded, stubby, friendly: echoes painted symbols and cartoon letterforms |
| Body (Latin) | **Nunito** | 400, 600 | Soft terminals, very readable; shares roundness with Fredoka |
| Arabic UI/headings/body | **Baloo Bhaijaan 2** | 500, 700 | Rounded Arabic that pairs with Fredoka; also covers Latin as fallback |
| Qur'anic text | **Amiri Quran** | 400 | Purpose-built for Qur'anic text with full diacritics; serious but warm, matching the painted naskh |

All four are available via Google Fonts / `next/font/google` (self-hosted at build). Load only the weights above; subset to `latin` and `arabic`.

### 3.1 Type scale (fluid)

| Token | Size (clamp) | Line-height | Letter-spacing | Use |
|---|---|---|---|---|
| `--text-display-xl` | `clamp(3rem, 2rem + 5vw, 7rem)` | 0.95 | −0.02em | Hero H1 |
| `--text-display-lg` | `clamp(2.25rem, 1.5rem + 3.5vw, 4.5rem)` | 1.0 | −0.015em | Page H1 |
| `--text-h2` | `clamp(1.75rem, 1.3rem + 2vw, 3rem)` | 1.1 | −0.01em | Section titles |
| `--text-h3` | `clamp(1.25rem, 1.1rem + 0.8vw, 1.75rem)` | 1.2 | 0 | Card titles |
| `--text-body-lg` | `1.1875rem` (19 px) | 1.6 | 0 | Lead paragraphs |
| `--text-body` | `1.0625rem` (17 px) | 1.65 | 0 | Body |
| `--text-small` | `0.875rem` | 1.5 | 0.01em | Captions |
| `--text-label` | `0.8125rem` | 1.2 | 0.08em, uppercase | Eyebrows, chips |

### 3.2 Treatments

- **Headings**: sentence case, Fredoka 600, `text-wrap: balance`. Uppercase only for labels.
- **Body**: Nunito 400, max line length 65 ch, `text-wrap: pretty`.
- **Arabic**: line-height +0.2 over Latin equivalents (Arabic needs more vertical room); no letter-spacing.
- **Qur'anic text**: Amiri Quran 400, `font-size: clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem)`, `line-height: 2.1`, `direction: rtl`, `text-align: center`, ink on `--surface`, no animation, no overlay decoration.
- **Decorative type**: the hand-painted symbols (`?`, `!`, `+`, `×`, `÷`, `=`) are used **as SVG pattern shapes**, not as font text.
- **Do not** letter-space headings widely or use thin weights; the paintings are bold and solid.

---

## 4. Font Recommendations (summary)

Fredoka (display) · Nunito (body) · Baloo Bhaijaan 2 (Arabic UI) · Amiri Quran (verse only). Fallback stacks:

```css
--font-display: "Fredoka", "Baloo Bhaijaan 2", ui-rounded, system-ui, sans-serif;
--font-body: "Nunito", "Baloo Bhaijaan 2", system-ui, sans-serif;
--font-arabic: "Baloo Bhaijaan 2", "Noto Sans Arabic", system-ui, sans-serif;
--font-quran: "Amiri Quran", "Noto Naskh Arabic", serif;
```

---

## 5. Spacing Scale

Base unit **4 px** (matches Tailwind's default `--spacing: 0.25rem`, so Tailwind utilities map 1:1).

| Step | px | Tailwind | Typical use |
|---|---|---|---|
| 1 | 4 | `1` | Icon gaps |
| 2 | 8 | `2` | Tight stacks |
| 3 | 12 | `3` | Chip padding |
| 4 | 16 | `4` | Mobile gutter, card padding |
| 6 | 24 | `6` | Tablet gutter, grid gaps |
| 8 | 32 | `8` | Component separation |
| 10 | 40 | `10` | Desktop gutter |
| 12 | 48 | `12` | Heading → content |
| 16 | 64 | `16` | Wide gutter |
| 24 | 96 | `24` | Mobile section padding |
| 32 | 128 | `32` | Tablet section padding |
| 40 | 160 | `40` | Desktop section padding |

Rule: space between related things ≤ 16 px; between groups 32-48 px; between sections ≥ 96 px. Negative space is generous around paintings (≥ 32 px).

---

## 6. Layout & Grid System

- **Columns**: 4 (base) / 8 (`md`) / 12 (`lg`+).
- **Gutters / page margins**: 16 / 24 / 40 / 64 px (base / md / lg / xl).
- **Max width**: 1440 px (`--container-max`), centred.
- **Patchwork grid**: `grid-template-columns: repeat(12, 1fr); grid-auto-rows: minmax(0, 1fr); grid-auto-flow: dense;` with explicit `col-span` / `row-span` per cell.
- **Ratios kept**: `aspect-ratio` from each painting's real ratio; never force a common ratio.
- **Alignment**: start-aligned text; central axis for hero; decorative stickers may break the grid but must not overlap text.

```html
<!-- Tailwind example: Home "Wall" -->
<div class="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 lg:grid-cols-12 [grid-auto-flow:dense]">
  <article class="col-span-4 md:col-span-5 lg:col-span-7 row-span-2">…large work…</article>
  <div aria-hidden class="col-span-2 md:col-span-3 lg:col-span-5 pattern-hearts"></div>
  <article class="col-span-2 md:col-span-3 lg:col-span-5">…work…</article>
</div>
```

---

## 7. Border & Radius Specifications

| Token | Value | Use |
|---|---|---|
| `--radius-none` | `0` | **Canvas frames, patchwork cells, panels, images** |
| `--radius-sm` | `6px` | Tooltips, swatches |
| `--radius-md` | `14px` | Menu sheet corners, popovers |
| `--radius-lg` | `28px` | Rarely: sticker backplates |
| `--radius-pill` | `9999px` | Buttons, chips |
| `--radius-blob` | `62% 38% 55% 45% / 48% 58% 42% 52%` | Organic decorative shapes |

| Border token | Value | Use |
|---|---|---|
| `--stroke-thin` | `1.5px` | Dividers inside dense areas |
| `--stroke` | `3px` | Default outline (buttons, chips, cards, stickers) |
| `--stroke-bold` | `5px` | Hero stickers, large decorative outlines |

Outline colour is `--color-ink`. Dividers between patchwork cells are **seams** (no border; colour change is the divider).

---

## 8. Shadows & Elevation

The paintings contain **no cast shadows**; depth comes from overlap and outline. The only observed shadow is the soft contact shadow under a canvas on a wall.

| Token | Value | Use |
|---|---|---|
| `--shadow-none` | `none` | Default for UI |
| `--shadow-canvas` | `0 2px 0 rgb(20 17 15 / .18), 0 22px 28px -14px rgb(20 17 15 / .38)` | `CanvasFrame` only |
| `--shadow-lift` | `0 2px 0 rgb(20 17 15 / .18), 0 30px 36px -16px rgb(20 17 15 / .42)` | `CanvasFrame` hover |
| `--shadow-press` | `inset 0 3px 0 rgb(20 17 15 / .18)` | Pressed buttons |

**No** coloured glows, no blur-heavy drop shadows, no `backdrop-filter`.

---

## 9. Gradients & Background Treatments

| Treatment | Observed in | Recipe |
|---|---|---|
| **Ray burst** | *Rays* | `conic-gradient` fan, 11 flat bands, no blending (below) |
| **Flame bands** | *Aura* | 4 nested SVG shapes, flat fills, 1-2 px soft edge allowed |
| **Brush-streak ground** | *Iqra*, *Aura* | Image texture cropped from the painting, or `repeating-linear-gradient` + noise (below) |
| **Canvas weave** | all photos | 256 px tileable noise PNG at 6% opacity, `mix-blend-mode: multiply` |
| **Solid wall** | all photos | `--color-wall` |

```css
/* Ray burst: 11 bands, 180°, anchored at bottom centre (matches Rays) */
.ray-burst {
  background: conic-gradient(
    from 270deg at 50% 100%,
    var(--color-rose)    0deg 16.36deg,
    var(--color-orange)  16.36deg 32.73deg,
    var(--color-butter)  32.73deg 49.09deg,
    var(--color-mint)    49.09deg 65.45deg,
    var(--color-sky)     65.45deg 81.82deg,
    var(--color-mauve)   81.82deg 98.18deg,
    var(--color-sky)     98.18deg 114.55deg,
    var(--color-mint)    114.55deg 130.91deg,
    var(--color-butter)  130.91deg 147.27deg,
    var(--color-orange)  147.27deg 163.64deg,
    var(--color-rose)    163.64deg 180deg,
    transparent 180deg 360deg
  );
}

/* Brush streaks (fallback when no texture image is used) */
.brush-green {
  background:
    repeating-linear-gradient(176deg, rgb(255 255 255 / .10) 0 14px, transparent 14px 38px),
    linear-gradient(180deg, var(--color-leaf-light), var(--color-leaf) 55%, var(--color-leaf-deep));
}
```

Rules: no gradient overlays on paintings; no gradients on text; transparency is used only for the canvas noise, stickers' soft overlap and the lightbox backdrop.

---

## 10. Shapes & Decorative Elements

**Recurring painted vocabulary** (the *only* decorative symbols allowed):

| Symbol | Appears in | Pattern use |
|---|---|---|
| Heart (solid, ring-in-heart, cheek heart, balloon) | 1, 2, 3, 4, 5 | `pattern-hearts`; cheek hearts on avatars |
| Dots (white, round) | 2 (red), 3, 4 | `pattern-dots` |
| Sparkle (4-point star, yellow) | 4 | Hero stickers |
| Infinity ∞ | 3, 4 | Logo mark, loader, footer |
| Eye (almond in circle) | 4 | `pattern-eyes` |
| Question mark | 3 | 404, gold on black |
| Exclamation mark | 3 | `pattern-exclaim` |
| Lightning zigzag | 3 | `pattern-lightning` |
| Diamond / gem | 3 | `pattern-diamond` |
| Math signs (+ − × ÷ =) | 3 | `pattern-math` |
| Music note | 1 | Work accent |
| Balloon (on string) | 2, 3 | Work accent |
| Rainbow arc | 2 | Dividers (rare) |
| Flame/aura | 5 | `AuraHalo` |
| Ray burst | 4 | `RayBurst` |
| Beam/funnel | 1 | Work header accent |
| Bird (white, closed eye) | 1 | Not reused as UI; stays in the painting |

**Component mapping**: `PatternTile`, `Sticker`, `RayBurst`, `AuraHalo`, `LoadingMark`, `CanvasFrame` (see UI/UX §8).

**Pattern recipes** (SVG data/inline; colours via CSS variables):

```html
<!-- Heart-in-ring pattern (cell from Two Halves) -->
<svg width="0" height="0" aria-hidden="true">
  <defs>
    <pattern id="pat-hearts" width="96" height="96" patternUnits="userSpaceOnUse">
      <rect width="96" height="96" fill="var(--color-plum)"/>
      <path d="M48 70 C20 50 26 22 46 30 C48 31 48 32 48 32 C48 32 48 31 50 30 C70 22 76 50 48 70Z"
            fill="var(--color-crimson)" stroke="var(--color-rose)" stroke-width="10" stroke-linejoin="round"/>
      <circle cx="12" cy="14" r="4" fill="var(--color-cream)"/>
      <circle cx="84" cy="80" r="4" fill="var(--color-cream)"/>
    </pattern>
  </defs>
</svg>
```

```css
/* Lightning (cream zigzags on charcoal) */
.pattern-lightning {
  background-color: var(--color-charcoal);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='80'%3E%3Cpath d='M30 4 L14 38 H28 L18 76 L48 30 H32 Z' fill='%23F6F1E3'/%3E%3C/svg%3E");
  background-size: 64px 80px;
}
/* Dots */
.pattern-dots {
  background-color: var(--color-plum);
  background-image: radial-gradient(var(--color-cream) 5px, transparent 5.5px);
  background-size: 44px 44px;
}
```

**Flame aura starting shape** (trace from the painting for final fidelity; layers scaled 1, .86, .72, .58):

```html
<svg viewBox="0 0 200 270" aria-hidden="true">
  <path id="flame" d="M100 0 C130 40 190 90 190 170 C190 230 150 260 100 260 C50 260 10 230 10 170 C10 90 70 40 100 0Z" fill="var(--color-ruby)"/>
  <use href="#flame" transform="translate(14 28) scale(.86)" fill="var(--color-flame)"/>
  <!-- repeat with fills: orange, ochre -->
</svg>
```

---

## 11. Iconography Guidelines

- **Decorative symbols**: the painted vocabulary above, drawn as filled SVG with **3 px ink outline** at 24 px reference size (scale outline proportionally).
- **Functional UI icons** (menu, close, arrow, zoom, copy, mail): use **Lucide** at `stroke-width: 2.5`, `stroke-linecap: round`, 24 px, ink colour. Heavier stroke than Lucide's default 2 approximates the painted line weight.
- **Brand/social icons**: inline SVG logos, monochrome ink.
- **Never** mix outline icon styles with filled stickers in the same control. Controls use Lucide icons only.
- Every icon-only button has an `aria-label` and ≥ 44 px hit area.

---

## 12. Image Treatment & Cropping Rules

1. **Never crop a painting on the site.** Use `object-fit: contain`/natural ratio. Detail crops are allowed only as separate "close-up" images.
2. **Pre-processing** (artist or developer, before import): crop exactly to the canvas edge (include the canvas side only if it is clean); correct perspective; remove wall, shadow and the **pink paint drops visible on the wall** in several photos; export sRGB, long edge 3200 px (zoom master 4800 px optional), source as high-quality JPEG/PNG; let Next.js generate AVIF/WebP.
3. **No filters**: no saturation, contrast, vignette or border-radius on paintings.
4. **Frames**: `CanvasFrame` = `radius: 0` + `--shadow-canvas`; no coloured border.
5. **Placeholders**: tiny blurred base64 (`blurDataURL`) generated at build; blur only appears while loading.
6. **Ratios** (for CLS safety): store `width`/`height` of each image in data. Approx.: 5:4, 3:4, 1:1, 5:8, 5:4.
7. **Close-up crops**: 1:1 or 4:5; chosen to show brushwork, gold accents, impasto, stitches, text.
8. **Alt text** is mandatory (see UI/UX §13).
9. **Texture crops** (green/grey brushwork): ≤ 1200 px wide, WebP at q70, used only as backgrounds for their own room.
10. **Artist portrait** (if supplied): shown in a `CanvasFrame`, never in a circle.

---

## 13. Component Design Principles

1. **One idea per component.** Frame shows a painting; Pattern fills a cell; Sticker decorates.
2. **Outline + flat fill** for every interactive shape.
3. **State by outline and offset, not by glow.** Hover raises 2-4 px and shifts outline colour; press sinks.
4. **Square the container, round the content.**
5. **Tokens only.** No raw hex, px or ms in components.
6. **Accessible by default.** Each component documents its role, keyboard behaviour and focus style.
7. **Decorative is `aria-hidden` and never required to understand content.**
8. **Compose, don't configure.** Prefer small components over many props.

### Button spec

| Property | Value |
|---|---|
| Height | min 48 px; padding-inline 24 px |
| Shape | `--radius-pill` |
| Border | `--stroke` solid `--color-ink` |
| Font | Fredoka 600, 17 px |
| Primary | bg `--color-crimson`, fg `--color-cream` |
| Secondary | bg `--color-wall`, fg `--color-ink` |
| Ghost | transparent bg, ink text |

---

## 14. Hover, Focus & Active States

| State | Rule |
|---|---|
| **Hover** (fine pointer only) | Buttons: bg `crimson → ruby`, translateY −2 px. Cards: image scale 1.04, outline ink → crimson, `--shadow-lift`. Links: squiggle underline draws in |
| **Focus-visible** | `outline: 3px solid var(--color-cobalt); outline-offset: 3px;` on every interactive element. On dark surfaces: `outline-color: var(--color-sunshine)` |
| **Active / pressed** | scale 0.96 (buttons), 0.98 (cards); `--shadow-press` for buttons |
| **Disabled** | opacity .5, `pointer-events: none`, no hover |
| **Selected** (chip/nav) | Filled with room colour + check icon + `aria-pressed`/`aria-current` |
| **Touch** | No hover effects; use `:active` feedback only |

---

## 15. Animation & Transition Tokens

```css
:root {
  --dur-instant: 100ms;  /* press feedback */
  --dur-fast: 180ms;     /* underline, small fades */
  --dur-pop: 240ms;      /* sticker pop */
  --dur-base: 320ms;     /* page enter, hovers, detail swap */
  --dur-medium: 420ms;   /* menu sheet */
  --dur-slow: 560ms;     /* scroll reveal, room crossfade */
  --dur-lightbox: 520ms;
  --dur-scene: 900ms;    /* hero burst */

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-pop: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

Spring tokens (for Motion): `spring-soft = { stiffness: 200, damping: 20 }` (magnetic), `spring-cursor = { stiffness: 300, damping: 28 }`.

Rules (identical to UI/UX §12): animate `transform` and `opacity` only; ≤ 1 looping animation per viewport; `prefers-reduced-motion` → remove transforms, keep ≤ 120 ms opacity fades; loops paused when offscreen/hidden.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 16. Responsive Breakpoints

Use Tailwind's defaults so no custom config is needed:

| Name | Min width | Columns | Gutter |
|---|---|---|---|
| base | 0 | 4 | 16 px |
| `sm` | 640 px | 4 | 16 px |
| `md` | 768 px | 8 | 24 px |
| `lg` | 1024 px | 12 | 40 px |
| `xl` | 1280 px | 12 | 64 px |
| `2xl` | 1536 px | 12 (container 1440) | 64 px |

Input-capability queries: `@media (hover: hover) and (pointer: fine)` for hover/cursor effects.

---

## 17. Accessibility & Contrast Guidelines

| Pair | Ratio (approx.) | Allowed use |
|---|---|---|
| ink on wall | ≈ 15:1 | All text |
| `--fg-muted` on wall | ≈ 9:1 | Secondary text |
| ruby on wall | ≈ 5.7:1 | Links, small red text |
| crimson on wall | ≈ 4.2:1 | **Large text (≥ 24 px / 18.66 px bold) and graphics only** |
| cream on crimson | verify ≥ 4.5:1 with final hex | Primary button text (18 px 600 qualifies as large text at ≥ 18.66 px bold if needed) |
| cream on charcoal | ≈ 9.7:1 | Text on dark surfaces |
| cobalt on wall | ≈ 7.6:1 | Focus ring |
| gold / beam on wall | < 3:1 | **Decorative only** |

Guidelines: verify final values with a contrast checker; non-text UI (outlines, focus) ≥ 3:1; never convey state by colour alone; maintain 44 px touch targets; respect reduced motion; support 200% zoom; RTL via logical properties; Qur'anic text rules in UI/UX §13.

---

## 18. Design Tokens in CSS Variables

### 18.1 `app/globals.css` (Tailwind v4, CSS-first; tokens in `@theme` are emitted as CSS variables and also generate utilities such as `bg-wall`, `text-ink`, `font-display`)

```css
@import "tailwindcss";

@theme {
  /* Colour */
  --color-ink: #14110F;
  --color-wall: #EFE8DA;
  --color-wall-deep: #E2D9C6;
  --color-cream: #F6F1E3;
  --color-charcoal: #3B3E40;
  --color-slate: #8E9092;
  --color-slate-light: #C9CACA;
  --color-silver: #C4C6C8;

  --color-crimson: #D61F3A;
  --color-ruby: #B3121F;
  --color-maroon: #7A1A12;
  --color-chestnut: #5A2418;
  --color-flame: #E8731F;
  --color-orange: #F28C28;
  --color-ochre: #D9992B;
  --color-gold: #C79A3B;
  --color-sunshine: #F5E62E;
  --color-butter: #EBDD8F;
  --color-mustard: #D2AE2C;
  --color-blush: #E9A0A8;
  --color-rose: #D98A92;

  --color-sky: #4AA3D8;
  --color-denim: #4C8FBF;
  --color-cobalt: #1E3FA0;
  --color-navy: #1B2F7A;
  --color-beam: #A9C6E8;
  --color-beam-line: #5B86C2;
  --color-teal: #2E9E87;
  --color-mint: #A8E0D0;
  --color-leaf: #6BBF7A;
  --color-leaf-light: #A9DDA4;
  --color-leaf-deep: #3F9A55;
  --color-mauve: #C77DB5;
  --color-plum: #A24A9A;

  /* Fonts (variables set by next/font in layout.tsx) */
  --font-display: var(--font-fredoka), var(--font-baloo), ui-rounded, system-ui, sans-serif;
  --font-body: var(--font-nunito), var(--font-baloo), system-ui, sans-serif;
  --font-arabic: var(--font-baloo), "Noto Sans Arabic", system-ui, sans-serif;
  --font-quran: var(--font-amiri-quran), "Noto Naskh Arabic", serif;

  /* Type scale */
  --text-display-xl: clamp(3rem, 2rem + 5vw, 7rem);
  --text-display-xl--line-height: 0.95;
  --text-display-lg: clamp(2.25rem, 1.5rem + 3.5vw, 4.5rem);
  --text-display-lg--line-height: 1;
  --text-h2: clamp(1.75rem, 1.3rem + 2vw, 3rem);
  --text-h2--line-height: 1.1;
  --text-h3: clamp(1.25rem, 1.1rem + 0.8vw, 1.75rem);
  --text-h3--line-height: 1.2;
  --text-body-lg: 1.1875rem;
  --text-body-lg--line-height: 1.6;
  --text-body: 1.0625rem;
  --text-body--line-height: 1.65;
  --text-small: 0.875rem;
  --text-small--line-height: 1.5;
  --text-label: 0.8125rem;
  --text-label--line-height: 1.2;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 14px;
  --radius-lg: 28px;

  /* Shadows */
  --shadow-canvas: 0 2px 0 rgb(20 17 15 / .18), 0 22px 28px -14px rgb(20 17 15 / .38);
  --shadow-lift: 0 2px 0 rgb(20 17 15 / .18), 0 30px 36px -16px rgb(20 17 15 / .42);
  --shadow-press: inset 0 3px 0 rgb(20 17 15 / .18);

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-pop: cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Container */
  --container-max: 90rem; /* 1440px */
}

:root {
  /* Strokes & durations (not generating utilities) */
  --radius-none: 0;
  --radius-pill: 9999px;
  --radius-blob: 62% 38% 55% 45% / 48% 58% 42% 52%;
  --stroke-thin: 1.5px;
  --stroke: 3px;
  --stroke-bold: 5px;

  --dur-instant: 100ms;
  --dur-fast: 180ms;
  --dur-pop: 240ms;
  --dur-base: 320ms;
  --dur-medium: 420ms;
  --dur-slow: 560ms;
  --dur-lightbox: 520ms;
  --dur-scene: 900ms;

  /* Semantic roles */
  --bg: var(--color-wall);
  --surface: var(--color-cream);
  --fg: var(--color-ink);
  --fg-muted: #4A433D;
  --accent: var(--color-crimson);
  --accent-text: var(--color-ruby);
  --highlight: var(--color-sunshine);
  --stroke-color: var(--color-ink);
  --focus: var(--color-cobalt);
  --metal: var(--color-gold);

  /* Room theme defaults (overridden per work) */
  --room-bg: var(--color-wall-deep);
  --room-fg: var(--color-ink);
  --room-accent: var(--color-sunshine);
  --room-pop: var(--color-crimson);
}

body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: var(--text-body--line-height);
}

:where(a, button, [role="button"], input, textarea, select, summary):focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}

/* Room themes */
[data-room="iqra"]               { --room-bg:#6BBF7A; --room-fg:#14110F; --room-accent:#A9C6E8; --room-pop:#C79A3B; }
[data-room="perfect-depression"] { --room-bg:#3B3E40; --room-fg:#F6F1E3; --room-accent:#F5E62E; --room-pop:#D61F3A; }
[data-room="union"]              { --room-bg:#2E9E87; --room-fg:#14110F; --room-accent:#F28C28; --room-pop:#D61F3A; }
[data-room="liberation"]         { --room-bg:#C77DB5; --room-fg:#14110F; --room-accent:#F5E62E; --room-pop:#4AA3D8; }
[data-room="passion"]            { --room-bg:#8E9092; --room-fg:#14110F; --room-accent:#E8731F; --room-pop:#D9992B; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 18.2 Tailwind usage examples

```tsx
// Primary button
<a className="inline-flex min-h-12 items-center justify-center rounded-full border-[length:var(--stroke)] border-ink bg-crimson px-6 font-display text-[1.0625rem] font-semibold text-cream transition-[transform,background-color] duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-ruby active:scale-95 active:shadow-[var(--shadow-press)]">
  See the works
</a>

// Canvas frame
<figure className="rounded-none bg-cream shadow-canvas transition-shadow duration-[var(--dur-base)] hover:shadow-lift">…</figure>

// Room band
<section data-room="iqra" className="bg-[var(--room-bg)] text-[var(--room-fg)] py-24 lg:py-40">…</section>
```

### 18.3 Token governance

- New colours must be sampled from a painting and named after what they depict (e.g. `leaf`, `flame`), not abstract names (`primary-2`).
- Never use raw hex in components; add a token first.
- If a token changes, update all three documents in the same commit.
