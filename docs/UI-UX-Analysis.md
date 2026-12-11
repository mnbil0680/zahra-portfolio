# UI/UX Analysis — "Painted Rooms" Portfolio

> Companion documents: `Design-System.md` (tokens, components, rules) and `Portfolio-NextJS-Guide.md` (implementation).
> All three share one set of tokens. If a value here differs from `Design-System.md`, the Design System wins.

**Labelling convention used throughout**

- **[Observed]**: directly visible in the paintings.
- **[Inferred]**: a reasonable reading of the paintings, not provable from the images.
- **[Recommended]**: a web-specific decision made to translate the paintings into a site.

---

## 0. Source Material & Method

Five acrylic paintings were analysed (the first upload batch contained cropped versions of the same works; the second batch contained the complete photographs, which were used for the analysis). Painting names below are **working titles** derived from what is visible. Replace them with the artist's real titles.

| # | Working title (`slug`) | Orientation (approx.) | Ground colour | Central figure / motif |
|---|---|---|---|---|
| 1 | *Iqra* (`iqra`) | Landscape ≈ 5:4 | Streaky green | Girl reading a pink book, beam of Arabic text from above, four singing white birds |
| 2 | *Held by Monsters* (`held-by-monsters`) | Portrait ≈ 3:4 | Dark charcoal | Girl with stitched mouth and blue tears, surrounded by friendly monsters, rainbow, balloons, hearts |
| 3 | *Two Halves* (`two-halves`) | Square 1:1 | Patchwork of colour blocks | Face split yellow/blue, surrounded by symbol-filled panels |
| 4 | *Rays* (`rays`) | Tall portrait ≈ 5:8 | Multicolour ray burst | Smiling girl with a small blue figure above her, six large faces peering in, eye-pattern wall |
| 5 | *Aura* (`aura`) | Landscape ≈ 5:4 | Brushed grey with gold dabs | Girl with outstretched arms inside a layered flame-shaped aura |

Photography notes **[Observed]**: the paintings are shot flat-on against an off-white wall; some photos include a soft canvas shadow, and pink paint drops are visible on the wall/surface in several photos. These are **photo artefacts, not part of the artwork** and must be cropped out for the site (see Design System §12).

The signature bottom-left of *Iqra* is present but is not transcribed here. Confirm the artist name/handle before use.

---

## 1. Project Overview

A Next.js portfolio presenting the artist's paintings as a **curated digital gallery**. The site is a series of "painted rooms": each work is hung on a wall, and each room borrows its colour world from the painting inside it. The site must feel hand-made, warm and emotionally direct, not like a developer template.

**Scope of the first release**: Home, Works (index), Work detail ×5, About, Contact, 404. No e-commerce, no accounts, no CMS.

---

## 2. Target Experience & Design Objectives

**Target feeling [Inferred]**: tender, playful and sincere, with an undertone of vulnerability (stitches, tears, closed eyes). Joy and difficulty sit side by side. The site should feel like walking into a small gallery run by someone who paints from the heart.

| Objective | How it is measured |
|---|---|
| Paintings are always the hero | Painting occupies ≥ 55% of viewport width on desktop detail pages; never cropped |
| Identity fidelity | Every colour, pattern and shape traces back to a painting (see §3) |
| Feels alive, not busy | ≤ 1 continuously moving element on screen; all motion respects reduced-motion |
| Fast | LCP ≤ 2.5 s on mid-range mobile over 4G; CLS ≤ 0.05; INP ≤ 200 ms |
| Inclusive | WCAG 2.2 AA; full keyboard use; RTL-ready layout |
| Easy to update | Adding a painting = one data entry + an image folder |

---

## 3. Visual Identity Summary

### 3.1 Painting-by-painting observations

**1 — *Iqra*** (green)
- **[Observed]** Background is dry-brushed green: streaks from light mint-green to deeper grass-green, visible horizontal stroke direction.
- **[Observed]** Pale-blue **funnel/beam** descends from the top edge to the girl's head and contains hand-painted Arabic text (Qur'an 96:1-5, "Iqra"). Text is the same blue family as the beam, so it is intentionally low-contrast.
- **[Observed]** Girl is frontal, centred, with long dark-brown hair striped with thin gold lines, yellow face, closed lashed eyes, heart-shaped pink cheeks, a small gold heart on the chin, white dress, yellow hands holding a pink book with a gold spine.
- **[Observed]** Four white birds with closed eyes and orange beaks sit on dark-brown branches with gold leaf-shaped accents; black music notes float near them. Composition is mirrored left/right but not identical (loose symmetry).
- **[Observed]** Metallic gold is used for fine detail only (leaves, hair lines, chin heart, book spine).

**2 — *Held by Monsters*** (charcoal)
- **[Observed]** Dark charcoal ground makes every colour glow. **Thick black outlines** wrap nearly every shape, which gives a sticker/cartoon clarity.
- **[Observed]** Paint is thick and glossy (impasto); outlines are raised.
- **[Observed]** Central girl: beige face covered in small red dots, yellow round eyes with a horizontal line, blue tears, pink patched cheeks, gold stitched mouth, stitch marks on neck and legs, grey top, black skirt. Around her: ~14 distinct friendly monsters (donut, worm, carrot, devil, ghost, triangle, gourd, etc.), a four-band rainbow arc (yellow, blue, red, green), balloons on thin black strings, and red hearts.
- **[Observed]** Crowded, layered, overlapping silhouettes with almost no empty space inside the group; empty dark space frames the outside.

**3 — *Two Halves*** (patchwork)
- **[Observed]** Square canvas divided into irregular **rectangular colour blocks**, each filled with one repeated motif: math symbols (black on blue), infinity (silver on orange), hearts-in-rings with white dots (red/pink on purple), exclamation marks (dark red on teal), lightning bolts (cream on grey), question marks (gold on black), diamonds (blue on teal), a clock (gold).
- **[Observed]** A face split vertically: left half yellow with black hair, a single large brown eye, black eyebrow and moustache, gold spirals; right half blue with red hair, a closed eye with heavy lashes, red lips, a heart-balloon bundle on the cheek. Pattern in the red top: white hearts on red with purple dots.
- **[Observed]** Panels have **hard straight edges and sharp corners**; the face has curved organic edges and overlaps the panels.

**4 — *Rays*** (burst)
- **[Observed]** A fan of flat colour rays radiates from the centre: orange, butter yellow, mint, sky blue, mauve (top centre), then mirrored. Dotted with white dots, tiny red hearts, and four-point yellow sparkles.
- **[Observed]** Six oversized faces peer in from the top and side edges (eyes in blue, green, red/black), cropped by the canvas edge: an observing "chorus".
- **[Observed]** A small blue figure with an infinity symbol on its chest sits above a girl with golden curly hair, closed happy eyes, heart cheeks and a navy dress.
- **[Observed]** Lower half is split into two panels: left maroon with thin gold horizontal lines; right red with a repeated pattern of eyes inside blue circles.

**5 — *Aura*** (flame)
- **[Observed]** Grey ground with horizontal dry-brush strokes in lighter greys and ochre/gold dabs.
- **[Observed]** Girl with bright lemon-yellow face, brown bob, closed eyes, heart cheeks, white dress, teal collar/cuffs/belt, arms spread wide. Behind her is a **flame-shaped aura** built from 4-5 nested bands: deep red, orange-red, orange, amber.
- **[Observed]** Minimal detail elsewhere; the most open and calm composition of the five.

### 3.2 Recurring patterns across all five **[Observed]**

1. **A frontal, centred girl** with a simplified face: dot-and-line features, closed or smiling eyes, **heart-shaped pink cheeks** (1, 4, 5), a short nose, a gentle smile. Appears in 1, 2, 4, 5 and (as a split portrait) in 3.
2. **A radiating field behind the figure**: light beam (1), rainbow arc (2), ray burst (4), flame aura (5). Panels in 3 act as a rectangular version of the same idea.
3. **Hearts everywhere**: cheeks, balloons, patterns, panels (1-5).
4. **Pattern as emotion/idea**: whole fields filled with one repeated symbol (hearts, eyes, ?, !, ⚡, ♦, math symbols, dots).
5. **Infinity symbol** (3 and 4, twice in 4) and **sparkles/dots** as secondary marks.
6. **Metallic gold/silver** as a quiet "precious" accent (1, 3, 4, 5, plus the stitch in 2).
7. **Flat, saturated colour** with minimal blending (except the flame bands in 5 and brushy grounds in 1 and 5).
8. **Closed eyes** as a calm, inward, trusting expression (1, 3-right, 4, 5).
9. **Handmade imperfection**: wobbly edges, visible brush marks, canvas weave.
10. **Text appears only as hand-painted glyphs**: Arabic script (1), math signs, question/exclamation marks, clock numerals (3).

### 3.3 Inferred characteristics **[Inferred]**

- Themes of **inner life, identity, faith, learning, connection and care** (reading/Iqra; being "held" by monsters; two halves of one self; being watched yet celebrated; arms open in an aura).
- Style sits between **naïve/outsider art** (simplified faces, flat colour), **pop-surreal illustration** (cute monsters, thick outlines) and **Cubist-influenced portraiture** (split face in 3).
- Mood is **sincere and optimistic**, never ironic or cold.

### 3.4 Design philosophy: "Painted Rooms"

> Every page is a wall in a small gallery. The wall is calm; the painting brings the colour. Each room takes its palette from the painting hung in it, patterns are the language of feeling, and everything that frames the work is sharp-cornered like a canvas while everything that lives inside the work is soft, round and hand-made.

**Rules that must remain consistent**

1. Paintings are shown **whole, uncropped, on a neutral wall**; colour comes from the art and from room theming.
2. **Containers are rectangular with sharp corners** (canvas panels, grid cells); **content shapes are organic** (hearts, blobs, rays, flames).
3. **Thick ink outlines** (not thin hairlines, not blurry shadows) define interactive and decorative shapes.
4. **Flat colour first.** Gradients only as tonal bands (flame) or brush-streak textures (green, grey).
5. **Patterns are made from the painted symbol set only** (see Design System §10).
6. **Gold is a whisper**: fine lines, small accents, never large fills or text on light backgrounds.
7. **A central, frontal composition** with a radiating field is the default hero structure.
8. Everything feels hand-painted: slightly irregular, never glossy-tech.

**Elements that may be adapted creatively**: pattern density, which symbol fills which panel, ray counts, room colours per work, the sticker set (hearts, sparkles, notes, infinity), scale of the patchwork grid.

**Elements that must NOT be introduced** (they conflict with the references)

- Glassmorphism, frosted blur, neon glows, dark-mode "tech" gradients.
- Thin geometric line art, stock icon sets with 1 px strokes, drop-shadow-heavy cards.
- Rounded-corner "SaaS cards" around paintings; photo filters or colour grading on paintings.
- Corporate sans-serif minimalism, monochrome palettes, stock photography.
- Religious text used as texture, pattern, hover decoration or truncated for layout (see §13).

---

## 4. Information Architecture

```
Home
├─ Hero: featured painting + ray burst
├─ The Wall: selected works in patchwork
├─ About teaser + recurring symbols
└─ Contact strip
Works (index)
└─ Work detail (×5)
About
Contact
404
```

Content hierarchy: **Painting → short title/year/medium → story → details → neighbouring works.** Navigation is shallow (max depth 2).

## 5. Sitemap

| Route | Purpose | Rendering |
|---|---|---|
| `/` | Introduce artist, feature work, route to Works | Static |
| `/works` | All paintings, optional filter by theme | Static |
| `/works/[slug]` | Single painting, deep view, zoom, story | Static (`generateStaticParams`) |
| `/about` | Statement, process, recurring symbols, CV | Static |
| `/contact` | Email, socials, enquiry form (phase 2) | Static (+ server action in phase 2) |
| `/not-found` | Friendly 404 (question-mark pattern) | Static |

## 6. Navigation Structure

**Primary nav** (header, all pages): wordmark/signature (left) · Works · About · Contact · (optional language switch EN/عربي).
**Secondary nav**: on work detail, Previous / Next painting; "Back to all works".
**Footer**: email, social links, copyright, back-to-top (heart-shaped button).

- Desktop (≥ 1024 px): horizontal nav, sticky, background `--color-wall` at 92% opacity (no blur), 3 px ink bottom border appears after 24 px scroll.
- Mobile (< 768 px): "Menu" button opens a full-screen sheet (colour = `--color-sunshine`) with large Fredoka links; focus is trapped; ESC closes.
- Current page marked with a hand-drawn underline (SVG squiggle, 3 px ink) and `aria-current="page"`.

---

## 7. Page & Section Breakdown

### 7.1 Home `/`

**A. Hero "Rays"** (min-height `100svh`, max 960 px)
- **Background**: `RayBurst` component, the 11-band fan from *Rays* in palette colours, anchored at the bottom centre of the hero and extending off-screen. Sits behind everything; `aria-hidden`.
- **Foreground, desktop (12-col grid)**: columns 1-6 hold eyebrow ("Paintings by [Artist Name]"), H1 in Fredoka `display-xl`, 1-2 sentence statement (Nunito, `body-lg`), two buttons ("See the works" primary, "About me" secondary). Columns 7-12 hold the **featured painting in a `CanvasFrame`**, rotated −2°, with the `AuraHalo` (4 nested flame bands in red/orange/amber at 40% scale offset) behind it.
- **Mobile**: stacked: H1 → featured painting (full width, rotation 0°) → statement → buttons. Ray burst height reduced to 60% of hero.
- **Sticker layer**: 4-6 `Sticker`s (heart, sparkle, dot) positioned absolutely at fixed percentages; parallax on desktop only.

**B. The Wall** (selected works)
- A `PatchworkGrid` (see §8) that mixes **artwork cells** with **pattern filler cells** (heart rings, dots, question marks, lightning, diamonds taken from *Two Halves*). Filler cells are decorative (`aria-hidden`) and never contain text.
- 5 artwork cells at varied sizes (large 7-col for one, 5-col, 4-col, 4-col, 4-col). Each cell links to its work page.
- Section heading: "The Wall", underlined by a squiggle. Link "All works →".

**C. About teaser**
- Left: small portrait or the artist's chosen image in a `CanvasFrame` (placeholder until supplied). Right: 60-80 word statement + "Read more".
- Below: **Symbol Row**: 8 recurring symbols (heart, infinity, eye, question mark, lightning, diamond, sparkle, music note) as `Sticker`s; hover/focus shows a tooltip "Appears in: *Two Halves*, *Rays*" with links.

**D. Contact strip**
- Full-width band in `--color-crimson`, cream text (≥ 4.5:1 verified; use `--color-cream`), a huge hand-painted ∞ SVG at left, email link at centre, social links at right.

### 7.2 Works `/works`

- Page heading + one-sentence intro.
- Optional **filter chips** (phase 1.5): All · Portraits · Pattern · Faith · Emotion. Chip = pill with 3 px ink outline; selected = filled with the current room colour. Chips filter client-side without route change (`aria-pressed`).
- `PatchworkGrid` with all works. Each `WorkCard`: painting shown whole inside a frame on a cell coloured by the work's `theme.bg`; caption strip below (title in Fredoka 600, year · medium in Nunito small).
- Aspect ratios differ (1:1, 5:4, 3:4, 5:8), so the grid uses **row-span variants** rather than cropping.

### 7.3 Work detail `/works/[slug]`

Top to bottom:
1. **Room band** (full-bleed, `theme.bg`), with the painting at centre in `CanvasFrame`, `max-height: 80svh`, never cropped. Zoom button (magnifier, 44 px) at its bottom-right opens the lightbox.
2. **Info panel** (on `--color-wall`): title (H1), year, medium ("Acrylic on canvas", [Inferred], confirm), dimensions (placeholder), 1-3 paragraph artist note.
3. **Palette strip**: 5 swatches extracted from the work (hex shown on focus/hover, copy on click).
4. **Details**: 2-4 close-up crops (1:1 or 4:5), each opening the lightbox at that image.
5. **Work-specific accent** (optional, subtle): *Iqra*: three drifting music notes; *Rays*: sparkle twinkle; *Aura*: aura "breathing" behind the frame; *Held by Monsters*: balloons rising 8 px; *Two Halves*: no accent (the painting already carries the pattern).
6. **Prev / Next** (large links, the other painting's thumbnail + title).

*Iqra* additionally gets a **Text section**: the verse set as live text in a respectful typographic treatment (see §13).

### 7.4 About `/about`

Artist statement (long form), process notes (acrylic on stretched canvas [Inferred]: confirm), timeline/exhibitions (if any), recurring-symbols atlas (larger version of the Symbol Row, each symbol with a sentence the artist writes and the works it appears in).

### 7.5 Contact `/contact`

Large heading "Say hello", email (mailto), socials, location line (city only, if desired). Phase 2: form (name, email, message, honeypot) via server action.

### 7.6 404

Cream wall with a field of gold question marks (from *Two Halves*) on black; message "This canvas doesn't exist (yet)." and a button home.

---

## 8. Detailed Component Descriptions

| Component | Description | States / variants |
|---|---|---|
| **SiteHeader** | Sticky bar, 72 px tall (desktop) / 64 px (mobile). Wordmark left, nav right. | default · scrolled (ink bottom border 3 px) · menu-open (mobile) |
| **NavLink** | Fredoka 500 18 px; hover: squiggle underline draws in (180 ms); focus: 3 px cobalt ring, 2 px offset | default · hover · focus-visible · current |
| **Button** | Pill, 3 px ink outline, min-height 48 px, Fredoka 600. *Primary*: crimson fill + cream text. *Secondary*: wall fill + ink text. *Ghost*: transparent. Hover: fill shifts to `--color-ruby`; press: scale 0.96. | default · hover · active · focus-visible · disabled (50% opacity, no pointer) |
| **CanvasFrame** | Sharp-cornered wrapper that displays a painting at its natural ratio with the canvas shadow. No border radius. | static · interactive (hover raises 4 px) |
| **PatchworkGrid** | 12-col CSS grid, `grid-auto-flow: dense`, explicit row/col spans per cell (from data). Gap 0 for filler-to-filler seams, 8-16 px gutters when cells contain paintings. | desktop 12 · tablet 8 · mobile 4 |
| **PatternTile** | Decorative cell filled with one painted symbol repeated on a grid, drawn from SVG `<pattern>`. Variants: `hearts`, `dots`, `question`, `exclaim`, `lightning`, `diamond`, `eyes`, `math`. | each has a fixed palette pair |
| **WorkCard** | `CanvasFrame` + caption + whole-card link. Hover: image scale 1.04, outline turns crimson, heart sticker pops at top-right. | default · hover · focus-visible · pressed |
| **RayBurst** | Conic-gradient fan (11 bands over 180°), anchored bottom centre. Optional sparkles and dots. | `full` (hero) · `mini` (work header, 4 bands) |
| **AuraHalo** | 4 nested flame-shaped SVG paths in ruby/flame/orange/amber. | static · breathing (loop) |
| **Sticker** | Small ink-outlined hearts, sparkles, infinity, notes, dots; decorative, `aria-hidden`. | rest · pop (on trigger) |
| **Lightbox** | Native `<dialog>`; full-screen on `--color-ink` at 92%; image centred; close, prev, next, zoom controls (44 px targets); caption. | closed · open · zoomed |
| **Reveal** | Wrapper that fades/raises its child on scroll-in, once. | `up` · `fade` · `scale` |
| **PaletteStrip** | 5 square swatches with 3 px ink outline; click copies hex; announces "Copied" via `aria-live`. | default · copied |
| **SymbolRow** | Row of sticker buttons that reveal "Appears in" popovers. | default · active |
| **FilterChips** | Pill toggles. | default · pressed · focus-visible |
| **MobileMenu** | Full-screen dialog sheet. | closed · open |
| **Footer** | Crimson contact band + ink bottom bar. | — |
| **LoadingMark** | Infinity symbol drawing itself (SVG stroke). | loop |

---

## 9. Layout & Composition Rules

1. **Grid**: 12 columns (desktop), 8 (tablet), 4 (mobile). Max content width 1440 px; page gutters 16 / 24 / 40 / 64 px at base / md / lg / xl.
2. **Frontal axis**: primary content (hero title, featured painting) aligns to a central axis or a two-column split. Secondary stickers break the axis asymmetrically, echoing the loose symmetry of *Iqra*'s birds.
3. **Patchwork rule** [Observed in 3, 4]: sections are built from adjacent rectangles of different colours/patterns, with straight seams.
4. **Overlap rule** [Observed in 2, 3, 4]: organic shapes may overlap rectangles (e.g. a sticker straddling a cell edge, the aura behind a frame).
5. **Density rule** [Observed]: dense zones (patchwork, monsters) must be balanced by an open "breathing" zone (wall colour). Never fill two adjacent sections with pattern.
6. **Vertical rhythm**: section padding `py-24` mobile, `py-32` tablet, `py-40` desktop. Between heading and content: 48 px.
7. **Edge treatment** [Observed in 4]: large decorative elements may bleed off the viewport edge; text never does.
8. **Alignment of text**: left-aligned (start-aligned) by default; centred only for short statements (≤ 2 lines).

---

## 10. Responsive Behaviour

| Breakpoint | Grid | Header | Home hero | Patchwork | Work detail |
|---|---|---|---|---|---|
| `< 640` (base) | 4-col, 16 px gutters | Menu sheet | Stacked, burst at 60% height | 2 artwork columns max; fillers reduced to every 3rd row; single-column for portrait works if ratio < 0.7 | Painting full-bleed within 16 px padding; info below; details in horizontal scroll-snap |
| `640-767` (sm) | 4-col | Menu sheet | Stacked | 2-col | As above |
| `768-1023` (md) | 8-col, 24 px | Inline nav | Two columns, painting 5/8 | 8-col patchwork | Painting + info side by side (5/3) |
| `1024-1279` (lg) | 12-col, 40 px | Inline nav, sticky | Full spec | 12-col patchwork | Painting 7 col, info 5 col |
| `≥ 1280` (xl) | 12-col, 64 px | Same | Same, larger display type | Same | Same |
| `≥ 1536` (2xl) | Content capped 1440 | Same | Same | Same | Painting max-height 78svh |

Rules: paintings keep their ratio at every size. Pointer-only effects (hover, cursor, magnetic) are gated by `@media (hover: hover) and (pointer: fine)`. Decorative parallax is gated by `min-width: 1024px`.

---

## 11. Interaction Patterns

- **Open a work**: whole `WorkCard` is one link (single tab stop). Click → route change with enter animation.
- **Zoom**: click zoom button or painting → lightbox. Inside: wheel/pinch/double-click to zoom to 2.5×, drag to pan, `+`/`-`/`0` keys, arrow keys navigate details, ESC closes. Focus returns to the trigger.
- **Filter**: chips toggle; cards reflow (layout animation 320 ms, opacity only when reduced motion).
- **Copy swatch**: click swatch → copies hex, label changes to "Copied" for 1.5 s.
- **Symbol popovers**: focus or hover reveals; ESC dismisses; popover is a non-modal `role="tooltip"`-style disclosure.
- **Prev/Next**: keyboard `←`/`→` on work detail pages (only when focus isn't in an input).
- **Language switch** (optional): toggles `lang`/`dir`; layout uses logical properties so no re-design is needed.

---

## 12. Animation & Transition Specifications

Global rules: animate **only `transform` and `opacity`**; no animating width/height/top/left/filter-blur. All motion is disabled or reduced to opacity-only under `prefers-reduced-motion: reduce`. Tokens (durations/easings) are defined in `Design-System.md` §15.

| ID | Animation | Purpose | Trigger | Duration | Easing | Initial → Final | Performance notes |
|---|---|---|---|---|---|---|---|
| A1 | **Page enter** | Soft arrival; signals navigation | Route change (`template.tsx`) | 320 ms | `--ease-out` | opacity 0, y 16 → opacity 1, y 0 | Transform/opacity; no exit animation (App Router limitation) |
| A2 | **Burst reveal** (hero rays) | Makes the hero feel like light arriving | First paint of `/` | 900 ms | `--ease-out` | scale 0.85, rotate −6°, opacity 0 → scale 1, rotate 0, opacity 1 | One layer, `will-change: transform` removed after finish |
| A3 | **Ray sway** | Gentle life in hero | After A2, while hero in view | 12 s loop, alternate | `--ease-in-out` | rotate −1.5° ↔ +1.5° | Paused offscreen (IntersectionObserver); off for reduced motion and < 768 px |
| A4 | **Scroll reveal** | Progressive appearance of the wall | Element enters viewport (20% visible), once | 560 ms, stagger 60 ms (max 6) | `--ease-out` | opacity 0, y 24, scale 0.98 → opacity 1, y 0, scale 1 | Observer-based; cap stagger to avoid delays |
| A5 | **Parallax stickers** | Depth between layers | Scroll, desktop ≥ 1024 px | Scroll-linked | linear (scroll) | y offsets ±40 px at speeds 0.2 / 0.4 | `useScroll` + `useTransform`; max 6 elements; disabled for reduced motion |
| A6 | **Card hover** | Invites a click | Pointer hover / keyboard focus | 320 ms (image), 240 ms (sticker pop) | `--ease-out`; pop uses `--ease-pop` | image scale 1, outline ink → scale 1.04, outline crimson; heart scale 0 rotate −12° → scale 1 rotate 0 | Image scales inside `overflow: hidden` wrapper; only transform |
| A7 | **Press feedback** | Tactile response | `:active` / pointer down | 100 ms | `--ease-out` | scale 1 → 0.96 (buttons), 0.98 (cards) | Pure CSS |
| A8 | **Aura breathing** | Evokes calm warmth (*Aura*, hero halo) | In view | 6 s loop, alternate | `--ease-in-out` | scale 1, opacity .92 → scale 1.03, opacity 1 | Single SVG group; paused offscreen |
| A9 | **Music-note drift** (*Iqra* only) | Echoes the painted notes | In view, loop | 3.2 s each, offsets 0 / 1.1 / 2.2 s | `--ease-in-out` | y 0, opacity 0 → y −28, opacity 1 (at 50%) → y −56, opacity 0 | 3 elements max |
| A10 | **Lightbox open** | Maintains context from thumbnail to full image | Click zoom/painting | 520 ms (image), 320 ms (backdrop) | `--ease-out` | thumbnail rect → viewport-fit rect (shared layout); backdrop opacity 0 → .92 | Shared-layout transform; fallback to fade if layout animation unsupported |
| A11 | **Lightbox zoom** | Examine brushwork | Double-click / wheel / pinch / `+` | 320 ms for discrete zoom | `--ease-out` | scale 1 → 2.5 | Transform on one `<img>`; pan via pointer events with `touch-action: none` |
| A12 | **Detail swap** | Move between close-ups | Arrow keys/buttons | 320 ms | `--ease-out` | x ±24, opacity 0 → x 0, opacity 1 | Only incoming image animates |
| A13 | **Menu sheet** (mobile) | Clear entry/exit of nav | Menu button | 420 ms; links stagger 40 ms | `--ease-in-out` | y −100% → 0; links y 12, opacity 0 → 0, 1 | Transform only; `inert` background |
| A14 | **Room theme crossfade** | Each work "changes the room" | Arrival on work detail | 560 ms | `--ease-in-out` | previous colour overlay opacity 1 → 0 | Overlay fade, not background-color animation |
| A15 | **Infinity loader** | Brand-consistent wait indicator | Route suspense > 300 ms delay | 1.4 s loop | `--ease-in-out` | stroke-dashoffset 100% → 0 → −100% | SVG stroke only; skipped if load < 300 ms |
| A16 | **Squiggle underline** | Link feedback | Hover / focus | 180 ms | `--ease-out` | stroke-dashoffset 100% → 0 | SVG path; no layout shift |
| A17 | **Custom cursor** *(optional)* | Playful, gallery-like pointer | Fine pointer only | Spring (stiffness 300, damping 28) | spring | 20 px heart outline → 44 px "View" label over cards | Native cursor stays visible; disabled on touch/reduced motion |
| A18 | **Magnetic CTA** *(optional)* | Subtle delight | Pointer within 80 px of primary hero button | Spring (stiffness 200, damping 20) | spring | translate 0 → up to 6 px toward pointer | Desktop fine pointer only |

---

## 13. Accessibility Considerations

- **Standard**: WCAG 2.2 AA.
- **Contrast**: ink on wall ≈ 15:1; cream on charcoal ≈ 9.7:1; cream on crimson ≥ 4.5:1 (verify with final hex); text on room colours uses ink (checked for all five room colours: ≥ 5:1). Gold and light-blue are **decorative only**. The pale-blue-on-pale-blue Arabic text in *Iqra* is low contrast in the painting; on the site the verse is **re-set as live text in ink** for readability.
- **Alt text** (draft, edit to the artist's voice):
  1. *Iqra*: "Acrylic painting of a girl with long brown hair and a white dress, eyes closed, holding a pink book. A pale-blue beam of Arabic text comes down toward her from the top edge. Four white birds sing from brown branches with gold leaves against a streaky green background."
  2. *Held by Monsters*: "Acrylic painting on a dark grey canvas. A girl with auburn hair, a face covered in small red dots, golden stitches across her mouth and blue tears stands among colourful smiling monsters, balloons and red hearts, beneath a thick-outlined rainbow."
  3. *Two Halves*: "Square painting of a face split down the middle: the left half yellow with black hair, one large brown eye and a moustache; the right half blue with red hair, a closed lashed eye and red lips. Around it are rectangular panels of math symbols, an infinity sign, hearts and dots, exclamation marks, lightning bolts, a clock, question marks and diamonds."
  4. *Rays*: "Tall painting of a smiling girl with curly golden hair and a navy dress, with a small blue figure marked with an infinity sign above her head. Pastel rays burst upward past six large faces looking in from the edges. A brown striped wall is at left and a red panel of blue-ringed eyes at right."
  5. *Aura*: "Painting of a smiling girl with closed eyes and heart-shaped cheeks, arms stretched wide in a white dress with a teal collar and belt, surrounded by a layered red, orange and amber flame-shaped glow against a grey background with gold brush marks."
- **Sacred text**: *Iqra* contains Qur'an 96:1-5. Present it **in full, never truncated, never as pattern/background, never under hover effects or animation**, with `lang="ar"` and `dir="rtl"`, correct diacritics (artist to verify the transcription), and a font designed for Qur'anic text. Keep decoration away from the text block.
- **Keyboard**: logical tab order; visible focus ring (3 px `--color-cobalt`, 2 px offset) on all interactive elements; skip link as first tab stop; lightbox traps focus and restores it; menu sheet traps focus.
- **Screen readers**: decorative patterns/stickers `aria-hidden="true"`; one `h1` per page; landmark roles (`header`, `nav`, `main`, `footer`); copy-swatch uses `aria-live="polite"`.
- **Touch**: all targets ≥ 44 × 44 px (24 px minimum per WCAG 2.2, but 44 is the design rule).
- **Motion**: honour `prefers-reduced-motion`; provide no auto-playing motion longer than 5 s without pause (loops A3/A8/A9 pause when the tab is hidden and are off for reduced motion).
- **Zoom/text scaling**: layout works at 200% zoom and 320 px width; never disable pinch-zoom.
- **Colour independence**: state is never colour-only (selected chip also gets a check icon and `aria-pressed`).
- **RTL readiness**: use CSS logical properties (`ms-*`, `ps-*`, `start-*`) from day one.

---

## 14. User Journey

1. **Arrive (Home)**: rays burst in; the visitor sees the artist's name, one vivid painting and a clear "See the works" button. *Goal: curiosity within 3 seconds.*
2. **Explore (The Wall)**: scrolling reveals the patchwork; visitor spots a painting that attracts them. *Goal: first click.*
3. **Look closely (Work detail)**: the room changes colour; the painting is large; zoom reveals brushwork; the artist's note adds meaning. *Goal: emotional connection.*
4. **Keep wandering**: Next/Prev links and the Symbol Row cross-link works by shared motifs.
5. **Learn who made it (About)**: statement and process.
6. **Reach out (Contact)**: email/socials, one obvious action.

Return-visitor shortcut: `/works` is one click from anywhere, with the newest work first.

---

## 15. UI/UX Implementation Recommendations

1. Build the **PatchworkGrid** and **WorkCard** first; they define the site's character. Test them with real photos.
2. **Prepare the images before coding** (crop to canvas edge, perspective-correct, remove wall/shadow/paint drops, export at 3200 px long edge, sRGB). The look depends on clean edges.
3. Keep patterns as **SVG `<pattern>` or CSS gradients**, not raster images, for sharpness and weight.
4. Use **the actual brush textures** (crop a 1200 px swatch from the green and grey paintings) as optional background textures for the *Iqra* and *Aura* rooms.
5. Limit continuous animations to **one per viewport**.
6. Ship the **optional features** (custom cursor, magnetic CTA, filters, form, Arabic locale) **after** the core is stable.
7. Use real content early: titles, years, dimensions, artist notes. Placeholders hide layout problems.

**Content the artist must supply**: real titles, years, dimensions, medium confirmation, short note per work, artist statement, portrait (optional), email/socials, verified Arabic text transcription, 2-4 close-up photos per work.

**Open questions**: Is the site bilingual (English/Arabic) at launch? Should works be for sale or enquiry-only? Is there a series/collection grouping?
