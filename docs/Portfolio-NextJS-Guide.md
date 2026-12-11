# Portfolio Next.js Guide — "Painted Rooms"

> Implements `UI-UX-Analysis.md` using the tokens in `Design-System.md`. Token names, durations and easings below are identical to the Design System.
> Written against **Next.js 16.x (App Router)**, React 19, Tailwind CSS v4. As of 10 Dec 2026 the latest stable is Next.js 16.5, and the Next.js team has announced a **security release for 15 Dec 2026**; install `next@latest` when you start and update to the patched version once it is published.

---

## 1. Technical Overview

- **Type**: content-driven, fully **static** site (no database, no auth). Five paintings at launch, designed to scale to dozens.
- **Rendering**: every route is statically generated; the only client JavaScript is for interaction (menu, lightbox, reveals, filters).
- **Content**: typed TypeScript data module (`content/works.ts`) and image folders. No CMS until the artist needs to edit without a developer.
- **Design fidelity levers**: CSS variables from the Design System, SVG patterns, real painting images, and restrained motion.
- **Budgets**: LCP ≤ 2.5 s (mobile 4G), CLS ≤ 0.05, INP ≤ 200 ms, initial JS ≤ 130 KB gzipped on `/`.

---

## 2. Recommended Technology Stack

| Technology | Purpose | Why it fits / decision |
|---|---|---|
| **Next.js 16 (App Router)** | Routing, static generation, image optimisation, metadata | Static output for free; built-in `next/image`, `next/font`, metadata API |
| **React 19** | UI | Ships with Next 16 |
| **TypeScript (strict)** | Type safety for content & components | Catches missing alt text/ratios at build time |
| **Tailwind CSS v4** | Styling with design tokens | Tokens live in CSS (`@theme`), utilities map to them; zero runtime |
| **Motion for React** (`motion` package, import from `motion/react`) | Scroll reveals, shared-layout lightbox, springs | Declarative, small with `LazyMotion` (`domAnimation` ≈ 15 KB), good a11y support via `MotionConfig` |
| **Lucide React** (`lucide-react`) | Functional UI icons (menu, close, arrow, zoom, copy) | Tree-shakable, consistent; stroke width adjustable to 2.5 |
| **`next/image`** | Responsive AVIF/WebP, blur placeholders | Core requirement for large painting files |
| **`next/font/google`** | Self-hosted Fredoka, Nunito, Baloo Bhaijaan 2, Amiri Quran | No layout shift, no external requests |
| **`sharp`** (devDependency) | Generate blur placeholders & ratios in a prepare script | Already the engine behind Next's optimiser |
| **Vitest + Testing Library** | Unit/component tests | Fast, TS-native |
| **Playwright + `@axe-core/playwright`** | E2E, visual & accessibility tests | Real-browser keyboard/a11y checks |

**Deliberately not included**

- **GSAP**: not justified. All specified animations (reveals, springs, shared layout, SVG stroke) are covered by Motion + CSS. Reconsider only if a scroll-pinned, multi-step timeline is added later.
- **Three.js / WebGL**, **Lenis smooth-scroll**, **Redux/Zustand**, **UI kits (shadcn/MUI)**, **CMS SDKs**, **form libraries**: unnecessary for this scope and they would dilute the hand-made identity or weigh down the bundle.
- **Image galleries/lightbox packages**: a native `<dialog>` plus ~150 lines of code is lighter and fully controllable.

Install:

```bash
npx create-next-app@latest portfolio --ts --tailwind --app --eslint --src-dir --import-alias "@/*"
cd portfolio
npm i motion lucide-react
npm i -D sharp vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom @playwright/test @axe-core/playwright
```

---

## 3. Project Structure

```
portfolio/
├─ public/
│  ├─ works/
│  │  ├─ iqra/            (cover.jpg, detail-1.jpg, texture.webp)
│  │  ├─ held-by-monsters/
│  │  ├─ two-halves/
│  │  ├─ rays/
│  │  └─ aura/
│  ├─ textures/canvas-noise.png      (256px tile)
│  └─ og/default.jpg
├─ scripts/
│  └─ prepare-images.mjs             (blur placeholders + ratios → content/image-meta.json)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                  (fonts, header/footer, MotionProvider)
│  │  ├─ template.tsx                (A1 page-enter animation)
│  │  ├─ globals.css                 (tokens from Design System §18)
│  │  ├─ page.tsx                    (Home)
│  │  ├─ loading.tsx · error.tsx · not-found.tsx
│  │  ├─ works/
│  │  │  ├─ page.tsx
│  │  │  └─ [slug]/
│  │  │     ├─ page.tsx · loading.tsx
│  │  │     └─ opengraph-image.tsx   (optional)
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ sitemap.ts · robots.ts
│  ├─ components/
│  │  ├─ ui/         (Button, Chip, Sticker, SquiggleLink, LoadingMark)
│  │  ├─ art/        (CanvasFrame, PatternTile, RayBurst, AuraHalo)
│  │  ├─ layout/     (SiteHeader, MobileMenu, Footer, SkipLink)
│  │  ├─ gallery/    (PatchworkGrid, WorkCard, Lightbox, PaletteStrip, WorkNav)
│  │  ├─ motion/     (MotionProvider, Reveal, Parallax, Magnetic)
│  │  └─ sections/   (Hero, TheWall, AboutTeaser, SymbolRow, ContactStrip)
│  ├─ content/
│  │  ├─ works.ts            (typed data)
│  │  ├─ symbols.ts          (symbol → works index)
│  │  └─ image-meta.json     (generated)
│  ├─ lib/
│  │  ├─ types.ts · cn.ts · metadata.ts · jsonld.ts
│  └─ styles/                (optional: patterns.css)
├─ tests/ (unit/, e2e/)
├─ next.config.ts
└─ playwright.config.ts · vitest.config.ts
```

Conventions: one component per file, PascalCase files for components, `use client` only where required, no barrel files except in `components/ui`.

---

## 4. App Router Architecture

- **Server Components by default.** Pages, `WorkCard`, `CanvasFrame`, `PatternTile`, `RayBurst`, headers/footers are server components (no JS).
- **Client Components** (marked `"use client"`): `MobileMenu`, `Lightbox`, `Reveal`, `Parallax`, `Magnetic`, `FilterChips`, `PaletteStrip` (clipboard), `MotionProvider`, `template.tsx`.
- **Data flow**: pages import `works` from `content/works.ts`; client components receive serialisable props only.
- **Static generation** for work pages:

```tsx
// src/app/works/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { works, getWork } from "@/content/works";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: work.title,
    description: work.summary,
    openGraph: { images: [{ url: work.image.src, width: work.image.width, height: work.image.height, alt: work.image.alt }] },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();
  return <WorkDetail work={work} />;
}
```

(`params` is async in current Next.js; always `await` it.)

---

## 5. Routing & Navigation

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Hero + Wall + About teaser + Contact |
| `/works` | `app/works/page.tsx` | Index + filter chips |
| `/works/[slug]` | `app/works/[slug]/page.tsx` | Static, 5 params |
| `/about` | `app/about/page.tsx` | |
| `/contact` | `app/contact/page.tsx` | mailto first; server action later |
| 404 | `app/not-found.tsx` | `?` pattern |

- Use `next/link` everywhere; active state via `usePathname()` in a small client `NavLink`.
- Prev/Next: computed from `works` order in the server page; keyboard `←/→` via a tiny client listener.
- **Page transitions**: the App Router unmounts the old page before React can animate it, so reliable *exit* animations are hard. Use **enter-only** transitions in `template.tsx` (A1). Optional progressive enhancement: React's `<ViewTransition>` (behind Next's `experimental.viewTransition` flag) for the card → detail morph in browsers that support it; check the current Next docs before enabling, and keep the Motion-based path as the default.

```tsx
// src/app/template.tsx
"use client";
import { m } from "motion/react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} // --dur-base, --ease-out
    >
      {children}
    </m.div>
  );
}
```

---

## 6. Component Architecture

```
RootLayout
├─ SkipLink
├─ SiteHeader (client: scroll state) ── MobileMenu (client)
├─ <main id="main"> {page} </main>
└─ Footer
Home:   Hero ─ RayBurst + AuraHalo + CanvasFrame + Sticker[]
        TheWall ─ PatchworkGrid ─ (WorkCard | PatternTile)[]
        AboutTeaser ─ SymbolRow
        ContactStrip
Work:   RoomBand (data-room) ─ CanvasFrame + LightboxTrigger
        InfoPanel · PaletteStrip · DetailsGrid · WorkAccent · WorkNav
```

Principles: composition over props, tokens only, decorative parts `aria-hidden`, client boundaries as low as possible.

---

## 7. Reusable UI Components (key implementations)

### 7.1 Types and content model

```ts
// src/lib/types.ts
export type RoomSlug = "iqra" | "held-by-monsters" | "two-halves" | "rays" | "aura";

export interface WorkImage { src: string; width: number; height: number; alt: string; blurDataURL?: string }

export interface Work {
  slug: RoomSlug;
  title: string;            // artist to confirm
  year?: number;
  medium: string;           // e.g. "Acrylic on canvas" (confirm)
  dimensions?: string;
  summary: string;          // one sentence, used for SEO
  story: string[];          // paragraphs
  tags: ("portrait" | "pattern" | "faith" | "emotion")[];
  image: WorkImage;
  details: WorkImage[];     // close-ups
  palette: string[];        // 5 hex values sampled from the work
  grid: { base: string; md: string; lg: string };   // tailwind col/row span classes
  symbols: string[];        // keys from symbols.ts
  featured?: boolean;
  text?: { lang: "ar"; dir: "rtl"; value: string; reference: string }; // Iqra only
}
```

```ts
// src/content/works.ts  (excerpt; ratios are approximate: replace with real pixel sizes)
import type { Work } from "@/lib/types";

export const works: Work[] = [
  {
    slug: "iqra",
    title: "Iqra",
    medium: "Acrylic on canvas",
    summary: "A girl reads beneath a beam of light while white birds sing from golden-leafed branches.",
    story: ["[Artist note]"],
    tags: ["portrait", "faith"],
    image: {
      src: "/works/iqra/cover.jpg", width: 3200, height: 2560,
      alt: "Acrylic painting of a girl with long brown hair and a white dress, eyes closed, holding a pink book. A pale-blue beam of Arabic text comes down toward her from the top edge. Four white birds sing from brown branches with gold leaves against a streaky green background.",
    },
    details: [],
    palette: ["#6BBF7A", "#A9C6E8", "#5A2418", "#C79A3B", "#F6F1E3"],
    grid: { base: "col-span-4", md: "md:col-span-5", lg: "lg:col-span-7 lg:row-span-2" },
    symbols: ["heart", "music-note"],
    featured: false,
    text: { lang: "ar", dir: "rtl", value: "[verified verse text, full, with diacritics]", reference: "Qur'an 96:1-5" },
  },
  // held-by-monsters, two-halves (featured), rays, aura …
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
```

### 7.2 `cn` helper (no dependency)

```ts
// src/lib/cn.ts
export const cn = (...v: Array<string | false | null | undefined>) => v.filter(Boolean).join(" ");
```

### 7.3 Button

```tsx
// src/components/ui/Button.tsx
import Link from "next/link";
import { cn } from "@/lib/cn";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[length:var(--stroke)] border-ink px-6 font-display text-[1.0625rem] font-semibold " +
  "transition-[transform,background-color,box-shadow] duration-[var(--dur-fast)] ease-[var(--ease-out)] " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.96] active:shadow-[var(--shadow-press)]";

const variants = {
  primary: "bg-crimson text-cream hover:bg-ruby",
  secondary: "bg-wall text-ink hover:bg-wall-deep",
  ghost: "bg-transparent text-ink hover:bg-wall-deep",
} as const;

type Props = { href: string; variant?: keyof typeof variants; className?: string; children: React.ReactNode };

export function Button({ href, variant = "primary", className, children }: Props) {
  return <Link href={href} className={cn(base, variants[variant], className)}>{children}</Link>;
}
```

### 7.4 CanvasFrame (sharp container, never crops)

```tsx
// src/components/art/CanvasFrame.tsx
import Image from "next/image";
import type { WorkImage } from "@/lib/types";
import { cn } from "@/lib/cn";

type Props = {
  image: WorkImage;
  sizes: string;
  preload?: boolean;          // Next 16 name for the former `priority`; use `priority` on older versions
  interactive?: boolean;
  className?: string;
};

export function CanvasFrame({ image, sizes, preload, interactive, className }: Props) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-none bg-cream shadow-canvas",
        interactive && "transition-shadow duration-[var(--dur-base)] ease-[var(--ease-out)] hover:shadow-lift",
        className
      )}
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={preload}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
```

### 7.5 RayBurst (server component, pure CSS)

```tsx
// src/components/art/RayBurst.tsx
export function RayBurst({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`ray-burst pointer-events-none absolute inset-x-[-20%] bottom-0 h-[130%] ${className}`} data-ray="burst" />
  );
}
```
```css
/* globals.css (additional layer) */
.ray-burst {
  background: conic-gradient(from 270deg at 50% 100%,
    var(--color-rose) 0deg 16.36deg, var(--color-orange) 16.36deg 32.73deg, var(--color-butter) 32.73deg 49.09deg,
    var(--color-mint) 49.09deg 65.45deg, var(--color-sky) 65.45deg 81.82deg, var(--color-mauve) 81.82deg 98.18deg,
    var(--color-sky) 98.18deg 114.55deg, var(--color-mint) 114.55deg 130.91deg, var(--color-butter) 130.91deg 147.27deg,
    var(--color-orange) 147.27deg 163.64deg, var(--color-rose) 163.64deg 180deg, transparent 180deg 360deg);
  transform-origin: 50% 100%;
}
```

### 7.6 PatternTile (decorative cell)

```tsx
// src/components/art/PatternTile.tsx
import { cn } from "@/lib/cn";
const variants = {
  hearts:    "pattern-hearts",
  dots:      "pattern-dots",
  lightning: "pattern-lightning",
  question:  "pattern-question",
  diamond:   "pattern-diamond",
  eyes:      "pattern-eyes",
  exclaim:   "pattern-exclaim",
  math:      "pattern-math",
} as const;

export function PatternTile({ variant, className }: { variant: keyof typeof variants; className?: string }) {
  return <div aria-hidden className={cn("rounded-none", variants[variant], className)} />;
}
```
Define each `.pattern-*` class in `styles/patterns.css` following the recipes in Design System §10 (SVG data-URI or inline `<pattern>`).

### 7.7 PatchworkGrid & WorkCard

```tsx
// src/components/gallery/PatchworkGrid.tsx
export function PatchworkGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-4 gap-4 [grid-auto-flow:dense] md:grid-cols-8 md:gap-6 lg:grid-cols-12">
      {children}
    </div>
  );
}
```

```tsx
// src/components/gallery/WorkCard.tsx
import Link from "next/link";
import Image from "next/image";
import type { Work } from "@/lib/types";
import { cn } from "@/lib/cn";

export function WorkCard({ work, sizes }: { work: Work; sizes: string }) {
  const { grid, image } = work;
  return (
    <article className={cn("group relative", grid.base, grid.md, grid.lg)} data-room={work.slug}>
      <Link
        href={`/works/${work.slug}`}
        className="block border-[length:var(--stroke)] border-ink bg-[var(--room-bg)] p-4 transition-[transform,border-color] duration-[var(--dur-base)] ease-[var(--ease-out)] active:scale-[0.98] md:p-6 [@media(hover:hover)]:group-hover:border-crimson"
      >
        <div className="relative overflow-hidden bg-cream shadow-canvas" style={{ aspectRatio: `${image.width}/${image.height}` }}>
          <Image
            src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes}
            placeholder={image.blurDataURL ? "blur" : "empty"} blurDataURL={image.blurDataURL}
            className="h-full w-full object-contain transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4 text-[var(--room-fg)]">
          <h3 className="font-display text-h3 font-semibold">{work.title}</h3>
          <p className="text-small">{[work.year, work.medium].filter(Boolean).join(" · ")}</p>
        </div>
      </Link>
      {/* A6 heart pop */}
      <span aria-hidden className="pointer-events-none absolute -right-3 -top-3 size-10 scale-0 -rotate-12 transition-transform duration-[var(--dur-pop)] ease-[var(--ease-pop)] [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:rotate-0">
        <HeartSticker />
      </span>
    </article>
  );
}

function HeartSticker() {
  return (
    <svg viewBox="0 0 48 48"><path d="M24 42C6 30 8 12 20 14c2 .4 4 2 4 4 0-2 2-3.600 4-4 12-2 14 16-4 28Z" fill="var(--color-crimson)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" /></svg>
  );
}
```

Note: Tailwind's `hover:` variant is already wrapped in `@media (hover: hover)` in v4, so explicit arbitrary media queries are only needed for custom CSS; shown here for clarity.

---

## 8. Design System Integration

1. Paste the full token block from **Design-System.md §18.1** into `src/app/globals.css`. Tailwind v4 exposes every `@theme` variable as a CSS variable and generates utilities (`bg-wall`, `text-ink`, `font-display`, `shadow-canvas`, `text-h2`, `ease-out`...).
2. Fonts register in `layout.tsx` and provide the `--font-*` variables referenced by the theme:

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { Fredoka, Nunito, Baloo_Bhaijaan_2, Amiri_Quran } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-nunito", display: "swap" });
const baloo = Baloo_Bhaijaan_2({ subsets: ["arabic", "latin"], weight: ["500", "700"], variable: "--font-baloo", display: "swap" });
const amiri = Amiri_Quran({ subsets: ["arabic"], weight: "400", variable: "--font-amiri-quran", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),   // replace
  title: { default: "[Artist Name] — Paintings", template: "%s · [Artist Name]" },
  description: "Acrylic paintings of joy, vulnerability and imagination.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} ${baloo.variable} ${amiri.variable}`}>
      <body className="min-h-dvh antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border-[length:var(--stroke)] focus:border-ink focus:bg-sunshine focus:px-4 focus:py-2">Skip to content</a>
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
```

3. **Room theming**: wrap the work page in `<div data-room={work.slug}>`; use `bg-[var(--room-bg)]`, `text-[var(--room-fg)]`.
4. **Governance**: components may only reference tokens; lint with a simple ESLint/Stylelint rule or code-review checklist ("no raw hex").

---

## 9. Styling Strategy

- **Tailwind utilities** for layout, spacing, typography and states.
- **Global CSS** only for tokens, patterns, `.ray-burst`, focus rules, reduced-motion.
- **No CSS-in-JS.** No runtime style libraries.
- **Logical properties** for RTL readiness: use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, never `ml-*`/`left-*` for layout direction.
- **Gating**: Tailwind's `hover:` already applies only on hover-capable devices; use `motion-safe:` / `motion-reduce:` variants for CSS animations.
- **Canvas noise**: `body::after { content:""; position:fixed; inset:0; pointer-events:none; background:url(/textures/canvas-noise.png); opacity:.06; mix-blend-mode:multiply; }` (static PNG, not an SVG filter; cheaper to render).

---

## 10. Animation Libraries & Implementation Strategy

**Division of labour**

| Need | Tool |
|---|---|
| Hover/press/focus, underline draw, loader | **CSS** (transitions, `@keyframes`, SVG `stroke-dashoffset`) |
| Scroll reveals, parallax, lightbox shared layout, springs | **Motion** (`LazyMotion` + `m` components) |
| Page enter | **Motion** in `template.tsx` |
| Anything timeline-heavy | Not needed now (GSAP only if introduced later) |

```tsx
// src/components/motion/MotionProvider.tsx
"use client";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
```
(`reducedMotion="user"` disables transform/layout animations for users who request reduced motion and keeps opacity changes. With `strict`, only `m.*` components are allowed, preventing accidental full-bundle imports.)

### 10.1 A4 Scroll reveal

```tsx
// src/components/motion/Reveal.tsx
"use client";
import { m } from "motion/react";

type Props = { children: React.ReactNode; delay?: number; variant?: "up" | "fade" | "scale"; className?: string };

const hidden = {
  up:    { opacity: 0, y: 24, scale: 0.98 },
  fade:  { opacity: 0 },
  scale: { opacity: 0, scale: 0.94 },
};

export function Reveal({ children, delay = 0, variant = "up", className }: Props) {
  return (
    <m.div
      className={className}
      initial={hidden[variant]}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1], delay: Math.min(delay, 0.3) }} // --dur-slow, --ease-out; stagger capped
    >
      {children}
    </m.div>
  );
}
```

Usage with stagger: `works.map((w, i) => <Reveal key={w.slug} delay={i * 0.06}>…</Reveal>)` (cap at 6 items by `Math.min`).

### 10.2 A2/A3 Hero burst and sway

```tsx
// inside Hero (client wrapper around RayBurst only)
<m.div
  initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
  animate={{ opacity: 1, scale: 1, rotate: 0 }}
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}   // --dur-scene
  className="absolute inset-0 origin-bottom"
>
  <RayBurst />
</m.div>
```
A3 sway is CSS so it can pause offscreen:

```css
@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .ray-sway { animation: sway 12s var(--ease-in-out) infinite alternate; animation-play-state: paused; }
  .in-view .ray-sway { animation-play-state: running; }   /* toggle .in-view with a tiny IntersectionObserver */
}
@keyframes sway { from { transform: rotate(-1.5deg); } to { transform: rotate(1.5deg); } }
```

### 10.3 A5 Parallax stickers (desktop only)

```tsx
"use client";
import { m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Parallax({ speed = 0.2, children, className }: { speed?: number; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40 * speed * 5, -40 * speed * 5]); // ±40px at speed .2 → tune
  return <m.div ref={ref} style={{ y }} className={className} aria-hidden>{children}</m.div>;
}
```
Render only on `lg+` (wrap with a `hidden lg:block` container so mobile does not mount it) and limit to 6 instances.

### 10.4 A8/A9/A15/A16 (CSS)

```css
@keyframes breathe { from { transform: scale(1); opacity: .92; } to { transform: scale(1.03); opacity: 1; } }
.aura-breathe { animation: breathe 6s var(--ease-in-out) infinite alternate; }

@keyframes note-drift {
  0%   { transform: translateY(0);     opacity: 0; }
  50%  { transform: translateY(-28px); opacity: 1; }
  100% { transform: translateY(-56px); opacity: 0; }
}
.note { animation: note-drift 3.2s var(--ease-in-out) infinite; }
.note:nth-child(2) { animation-delay: 1.1s; }
.note:nth-child(3) { animation-delay: 2.2s; }

@keyframes draw { 0% { stroke-dashoffset: 100; } 50% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -100; } }
.loading-mark path { stroke-dasharray: 100; animation: draw 1.4s var(--ease-in-out) infinite; }
```
Wrap these in `@media (prefers-reduced-motion: no-preference)` or rely on the global reduced-motion rule from the Design System.

### 10.5 A10-A12 Lightbox (native `<dialog>`)

```tsx
// src/components/gallery/Lightbox.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m } from "motion/react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { WorkImage } from "@/lib/types";

export function Lightbox({ images, startIndex = 0, onClose }: { images: WorkImage[]; startIndex?: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(startIndex);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const d = ref.current!;
    d.showModal();                       // focus trap, ESC, inert background are native
    const handle = () => onClose();
    d.addEventListener("close", handle);
    return () => d.removeEventListener("close", handle);
  }, [onClose]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setI((n) => Math.min(n + 1, images.length - 1));
      if (e.key === "ArrowLeft") setI((n) => Math.max(n - 1, 0));
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.5, 2.5));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.5, 1));
      if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [images.length]);

  const img = images[i];
  return (
    <dialog ref={ref} className="m-0 h-dvh max-h-none w-dvw max-w-none bg-ink/90 p-0 backdrop:bg-transparent" aria-label="Painting viewer">
      <button onClick={() => ref.current?.close()} aria-label="Close" className="absolute end-4 top-4 z-10 grid size-12 place-items-center rounded-full border-[length:var(--stroke)] border-ink bg-sunshine">
        <X strokeWidth={2.5} />
      </button>
      <m.div
        key={img.src}
        initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}   // --dur-base
        className="grid h-full w-full place-items-center overflow-auto"
      >
        <Image
          src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="100vw"
          style={{ transform: `scale(${zoom})`, transition: "transform 320ms var(--ease-out)" }}
          className="max-h-dvh w-auto object-contain"
          onDoubleClick={() => setZoom((z) => (z === 1 ? 2.5 : 1))}
        />
      </m.div>
      {/* prev/next/zoom controls: 44px+ targets, aria-labels, disabled at ends */}
    </dialog>
  );
}
```

Implementation notes:
- Open from a client `LightboxTrigger` that holds `open` state; for the shared-layout effect (A10) give the thumbnail and lightbox image the same `layoutId` using `m.div` + `LazyMotion` with the `domMax` feature set only if layout animations are needed (adds weight; fallback to the fade above is acceptable).
- Pan while zoomed: container `overflow:auto` is the simplest accessible pan; add pointer-drag only if testing shows it is needed.
- Restore focus: native `<dialog>` returns focus to the trigger on close in modern browsers; verify in tests.

---

## 11. Image Optimisation & Asset Management

1. **Source prep** (see Design System §12): crop to canvas, perspective-correct, remove wall/shadow/paint drops, sRGB, 3200 px long edge.
2. **Folder layout**: `public/works/{slug}/cover.jpg`, `detail-1.jpg`, `texture.webp`.
3. **Next config**:

```ts
// next.config.ts
import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],               // Next 16 requires listing any `quality` values you use
    deviceSizes: [360, 640, 828, 1080, 1280, 1600, 1920, 2560],
  },
  typedRoutes: true,                   // optional
};
export default config;
```

4. **Blur placeholders and ratios** (build-time script):

```js
// scripts/prepare-images.mjs
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = "public/works";
const out = {};
for (const slug of await readdir(root)) {
  for (const file of await readdir(path.join(root, slug))) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const p = path.join(root, slug, file);
    const { width, height } = await sharp(p).metadata();
    const buf = await sharp(p).resize(16).blur(1).jpeg({ quality: 40 }).toBuffer();
    out[`/${p.replace(/^public\//, "")}`] = { width, height, blurDataURL: `data:image/jpeg;base64,${buf.toString("base64")}` };
  }
}
await writeFile("src/content/image-meta.json", JSON.stringify(out, null, 2));
```
Add `"prepare": "node scripts/prepare-images.mjs"` and run before `build`.

5. **`sizes` guidance**: hero `(min-width:1024px) 50vw, 100vw`; wall cards `(min-width:1024px) 40vw, (min-width:768px) 60vw, 100vw`; work page main image `(min-width:1024px) 58vw, 100vw`; lightbox `100vw`.
6. **Preload only the hero painting** (`preload` on Next 16, `priority` on older) and the first work image on detail pages. Everything else lazy.
7. **Patterns** are SVG/CSS; **stickers** inline SVG (no network); **texture crops** ≤ 1200 px WebP.
8. **Static hosting alternative**: if you use `output: "export"`, the default image optimiser is unavailable; pre-generate sizes or use a custom loader.

---

## 12. Gallery Implementation

- **Home "Wall"**: choose 5 works and interleave pattern tiles; layout defined in code (not data) so art direction stays intentional:

```tsx
// src/components/sections/TheWall.tsx
import { works } from "@/content/works";
import { PatchworkGrid } from "@/components/gallery/PatchworkGrid";
import { WorkCard } from "@/components/gallery/WorkCard";
import { PatternTile } from "@/components/art/PatternTile";
import { Reveal } from "@/components/motion/Reveal";

export function TheWall() {
  const [iqra, monsters, halves, rays, aura] = works;
  return (
    <section aria-labelledby="wall-title" className="mx-auto max-w-[var(--container-max)] px-4 py-24 md:px-6 lg:px-10 lg:py-40 xl:px-16">
      <h2 id="wall-title" className="font-display text-h2 font-semibold">The Wall</h2>
      <div className="mt-12">
        <PatchworkGrid>
          <Reveal className={`${iqra.grid.base} ${iqra.grid.md} ${iqra.grid.lg}`}><WorkCard work={iqra} sizes="(min-width:1024px) 58vw, 100vw" /></Reveal>
          <PatternTile variant="hearts" className="col-span-2 min-h-32 md:col-span-3 lg:col-span-5" />
          <Reveal delay={0.06}><WorkCard work={monsters} sizes="(min-width:1024px) 40vw, 100vw" /></Reveal>
          <PatternTile variant="lightning" className="col-span-2 min-h-32 md:col-span-3 lg:col-span-3" />
          {/* halves, rays, aura, with question / diamond / dots tiles between */}
        </PatchworkGrid>
      </div>
    </section>
  );
}
```
(Do not put `Reveal` around an element that already owns grid-span classes twice; assign spans to the outermost element.)

- **Works index**: same grid + client `FilterChips` that filter by `tags`. Keep filtering client-side with local state; no URL state needed at five works. If you add URL state later, use `?tag=` via `useSearchParams` in a Suspense boundary.
- **Palette strip**: client component, `navigator.clipboard.writeText`, announces via `aria-live="polite"`.
- **Prev/Next**: derive neighbours by index with wrap-around.

---

## 13. Project Showcase Implementation (work detail)

```tsx
// src/components/sections/WorkDetail.tsx (server component)
import { CanvasFrame } from "@/components/art/CanvasFrame";
import { LightboxTrigger } from "@/components/gallery/LightboxTrigger"; // client
import { PaletteStrip } from "@/components/gallery/PaletteStrip";       // client
import { WorkNav } from "@/components/gallery/WorkNav";
import { WorkAccent } from "@/components/gallery/WorkAccent";
import type { Work } from "@/lib/types";

export function WorkDetail({ work }: { work: Work }) {
  return (
    <div data-room={work.slug}>
      <section className="relative bg-[var(--room-bg)] py-16 text-[var(--room-fg)] lg:py-24">
        <WorkAccent slug={work.slug} />
        <div className="mx-auto grid max-w-[var(--container-max)] gap-10 px-4 md:px-6 lg:grid-cols-12 lg:px-10 xl:px-16">
          <div className="lg:col-span-7">
            <LightboxTrigger images={[work.image, ...work.details]}>
              <CanvasFrame image={work.image} preload sizes="(min-width:1024px) 58vw, 100vw" className="mx-auto max-h-[80svh] w-auto" />
            </LightboxTrigger>
          </div>
          <div className="rounded-none bg-cream p-6 text-ink lg:col-span-5 lg:p-10">
            <h1 className="font-display text-display-lg font-semibold">{work.title}</h1>
            <p className="mt-2 text-small text-[var(--fg-muted)]">{[work.year, work.medium, work.dimensions].filter(Boolean).join(" · ")}</p>
            <div className="mt-8 space-y-4 text-body">{work.story.map((p, i) => <p key={i}>{p}</p>)}</div>
            <PaletteStrip colors={work.palette} />
          </div>
        </div>
      </section>
      {work.text && <VerseSection text={work.text} />}
      {/* DetailsGrid, then WorkNav */}
      <WorkNav currentSlug={work.slug} />
    </div>
  );
}

function VerseSection({ text }: { text: NonNullable<Work["text"]> }) {
  return (
    <section aria-labelledby="verse-title" className="bg-cream py-16">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2 id="verse-title" className="font-display text-h3 font-semibold">{text.reference}</h2>
        <p lang={text.lang} dir={text.dir} className="mt-6 font-[family-name:var(--font-quran)] text-[clamp(1.5rem,1.2rem+1.5vw,2.25rem)] leading-[2.1]">
          {text.value}
        </p>
      </div>
    </section>
  );
}
```

`WorkAccent` is a small switch component rendering the optional per-work accent (notes for `iqra`, sparkles for `rays`, aura breathing for `aura`, balloons for `held-by-monsters`, none for `two-halves`), all `aria-hidden` and gated by reduced motion. Never place accents over the verse.

**JSON-LD** (add to the work page):

```tsx
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VisualArtwork",
  name: work.title,
  creator: { "@type": "Person", name: "[Artist Name]" },
  artform: "Painting",
  artMedium: "Acrylic",
  artworkSurface: "Canvas",
  image: `https://example.com${work.image.src}`,
  dateCreated: work.year?.toString(),
};
// <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
```
(Confirm medium/surface with the artist before publishing.)

---

## 14. Responsive Implementation

| Concern | Approach |
|---|---|
| Grid | `grid-cols-4 md:grid-cols-8 lg:grid-cols-12` with per-work span classes |
| Hero | `flex-col` on mobile, `lg:grid lg:grid-cols-12`; burst height `h-[60%] lg:h-[130%]` |
| Header | Inline nav at `md+`; `MobileMenu` below. Use `hidden md:flex` / `md:hidden` |
| Typography | Fluid tokens; no per-breakpoint font sizes needed |
| Paintings | `aspect-ratio` from data; `max-h-[80svh]` on detail pages |
| Details row (mobile) | `flex snap-x snap-mandatory overflow-x-auto gap-4` |
| Hover-only effects | Tailwind `hover:` (already gated); cursor/magnetic gated with `matchMedia('(hover:hover) and (pointer:fine)')` |
| Parallax | Mounted only for `lg+` via `hidden lg:block` wrapper |
| Safe areas | `padding-inline: max(var(--gutter), env(safe-area-inset-left))` for header/footer if needed |

Test widths: 320, 375, 768, 1024, 1440, 1920.

---

## 15. Accessibility

Implement everything in UI/UX §13. Specific engineering checklist:

- `lang="en"` on `<html>`; `lang="ar" dir="rtl"` only on Arabic text nodes (or on the document if the site is localised).
- Skip link (shown in `layout.tsx`), single `h1` per route, landmarks, `aria-current="page"`.
- Lightbox: native `<dialog>` (modal), labelled, ESC closes, controls ≥ 44 px, focus restored.
- Mobile menu: dialog with `inert` on the rest of the page, ESC closes.
- Decorative nodes: `aria-hidden="true"`; paintings: meaningful `alt`.
- Reduced motion: `MotionConfig reducedMotion="user"` + CSS rule; verify with emulation.
- Focus ring from globals (3 px cobalt, offset 3 px); `sunshine` on dark surfaces.
- Don't disable zoom; no `user-scalable=no`.
- Run `@axe-core/playwright` on every route in CI; manually test with VoiceOver/NVDA and keyboard only.

---

## 16. SEO & Metadata

- `metadata` in layout (title template, description, `metadataBase`), `generateMetadata` per work.
- **Open Graph / Twitter**: each work uses its cover image (1200 × 630 crop recommended; if painting ratio doesn't fit, generate `opengraph-image.tsx` with `next/og` that centres the painting on a `--color-wall` canvas).
- **`sitemap.ts`**:

```ts
import type { MetadataRoute } from "next";
import { works } from "@/content/works";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/works` }, { url: `${base}/about` }, { url: `${base}/contact` },
    ...works.map((w) => ({ url: `${base}/works/${w.slug}` })),
  ];
}
```
- `robots.ts` allowing all; canonical URLs via `alternates.canonical`.
- Descriptive, human `alt` text doubles as image SEO.
- JSON-LD `VisualArtwork` (above) and `Person` on About.
- If the site becomes bilingual: `alternates.languages` with `hreflang`.

---

## 17. Performance Optimisation

1. **Static rendering** for all routes; no runtime data fetching.
2. **Server components** by default; keep client islands small.
3. **`LazyMotion` + `domAnimation`**; avoid `domMax` unless layout animations ship.
4. **Images**: AVIF/WebP, correct `sizes`, `preload` only for the LCP image, blur placeholders, `aspect-ratio` to avoid CLS.
5. **Fonts**: 4 families, limited weights, `display: swap`; Amiri Quran `preload: false` and only used on `/works/iqra`.
6. **Animation cost**: transform/opacity only; no `filter: blur`, no `backdrop-filter`; ≤ 1 loop per viewport; pause offscreen; cap stagger; parallax only on desktop and only on ≤ 6 elements.
7. **Patterns** as CSS/SVG (a few hundred bytes each), not rasters.
8. **Canvas noise**: single 256 px PNG (~10 KB).
9. **Bundle hygiene**: run `next build` + the bundle analyser introduced in recent Next versions; keep initial JS ≤ 130 KB gz on `/`.
10. **Measure**: Lighthouse CI on `/`, `/works`, `/works/iqra`; Web Vitals via Vercel Analytics or `useReportWebVitals`.
11. **Third-party scripts**: none at launch. If analytics are added, use a privacy-respecting, `defer`red script.

---

## 18. Loading & Error States

```tsx
// src/app/loading.tsx (shown only if navigation suspends; delay the visual to avoid flashes)
import { LoadingMark } from "@/components/ui/LoadingMark";
export default function Loading() {
  return (
    <div className="grid min-h-[60svh] place-items-center opacity-0 [animation:fade-in_200ms_300ms_forwards]" role="status" aria-live="polite">
      <LoadingMark />
      <span className="sr-only">Loading</span>
    </div>
  );
}
```
```tsx
// src/components/ui/LoadingMark.tsx (infinity symbol, A15)
export function LoadingMark() {
  return (
    <svg className="loading-mark" width="96" height="48" viewBox="0 0 96 48" fill="none" aria-hidden>
      <path d="M24 24c0-8 6-14 14-14 14 0 20 28 34 28 8 0 14-6 14-14s-6-14-14-14c-14 0-20 28-34 28-8 0-14-6-14-14Z"
            stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" pathLength="100" />
    </svg>
  );
}
```
(`@keyframes fade-in { to { opacity: 1 } }` in globals.)

```tsx
// src/app/error.tsx
"use client";
import { Button } from "@/components/ui/Button";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="font-display text-display-lg font-semibold">Something smudged</h1>
      <p className="mt-4">The page didn't load properly. Try again, or head back to the wall.</p>
      <div className="mt-8 flex justify-center gap-4">
        <button onClick={reset} className="min-h-12 rounded-full border-[length:var(--stroke)] border-ink bg-crimson px-6 font-display font-semibold text-cream">Try again</button>
        <Button href="/" variant="secondary">Home</Button>
      </div>
    </section>
  );
}
```
```tsx
// src/app/not-found.tsx: black cell with gold question-mark pattern (PatternTile variant="question"), heading "This canvas doesn't exist (yet)", Button to "/"
```

Image load failures: `onError` swaps to the blurred placeholder background and keeps layout reserved by `aspect-ratio`.

---

## 19. Deployment Recommendations

- **Host**: Vercel is the simplest for Next.js 16 (zero config, image optimisation, analytics). Netlify, Cloudflare (via adapters) or a Node/Docker host also work; Next 16.2+ ships a stable Adapter API, but confirm platform support before choosing.
- **Environment**: `NEXT_PUBLIC_SITE_URL` for canonical/OG; Node ≥ the version required by your Next release (check release notes).
- **Pipeline**: GitHub Actions → `npm ci` → `npm run prepare` (images) → lint → typecheck → Vitest → `next build` → Playwright against the built app → deploy on `main`; preview deployments on PRs.
- **Domains/HTTPS** with HSTS; security headers via `next.config.ts` `headers()` (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, a conservative CSP that allows only self + Google Fonts if not self-hosted; since `next/font` self-hosts, a strict `default-src 'self'` is feasible).
- **Security updates**: Next.js has an announced security release on 15 Dec 2026; after launch, subscribe to releases and use `next upgrade`/Dependabot to stay patched.
- **Backups**: keep original, uncompressed painting photos outside the repo (cloud storage); the repo holds web-optimised sources only.
- **Analytics**: privacy-friendly (Vercel Analytics, Plausible) and cookie-banner-free.

---

## 20. Testing Strategy

| Layer | Tool | What to test |
|---|---|---|
| Types & lint | `tsc --noEmit`, ESLint | Strict types; custom check that every `Work` has non-empty `alt`, 5 palette colours, valid slug |
| Unit | Vitest | `getWork`, neighbour logic, `cn`, JSON-LD builder, palette copy handler |
| Component | Vitest + Testing Library | `WorkCard` link/label/alt; `FilterChips` `aria-pressed`; `Lightbox` opens/closes, keyboard navigation, focus restore; `MobileMenu` focus trap |
| E2E | Playwright | Home → Works → Work → Next/Prev; lightbox keyboard flow; menu on mobile viewport; 404 page |
| Accessibility | `@axe-core/playwright` | Zero critical/serious violations on all routes, in default and `reducedMotion: 'reduce'` modes |
| Visual regression | Playwright screenshots (`toHaveScreenshot`) | Hero, Wall, Work detail at 375 / 768 / 1440; disable animations for stability |
| Performance | Lighthouse CI | Perf ≥ 90 mobile, a11y ≥ 95, best-practices ≥ 95, SEO ≥ 95; budgets from §1 |
| Manual | Real devices | iOS Safari, Android Chrome, desktop Safari/Firefox; screen reader pass; RTL pass if Arabic UI is enabled |

Example Playwright check:

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("work page is accessible and zoomable by keyboard", async ({ page }) => {
  await page.goto("/works/two-halves");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  await page.getByRole("button", { name: /zoom|view larger/i }).press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});
```

---

## Appendix A — Coding Conventions

- TypeScript `strict: true`; no `any`; props typed inline or via `type Props`.
- Named exports for components; default exports only for Next special files.
- Class order: layout → box → typography → colour → effects → state (Prettier Tailwind plugin recommended).
- Tokens only; if you need a new colour, add it to `globals.css` and `Design-System.md` first.
- Comments explain *why*, linking to the animation ID (A1-A18) or the painting that motivated a rule.
- Commit scope examples: `feat(gallery): add lightbox keyboard nav`, `design(tokens): tune ruby`.

## Appendix B — Delivery Plan (suggested order)

1. Scaffold, tokens, fonts, layout, header/footer.
2. Image preparation + `works.ts` data for all five paintings.
3. `CanvasFrame`, `WorkCard`, `PatchworkGrid`, `PatternTile`; Works index.
4. Work detail + Lightbox + PaletteStrip + Prev/Next.
5. Home: RayBurst hero, Wall, About teaser, Contact strip.
6. Motion layer: A1, A2, A4, A6, A7, A10-A16.
7. Accessibility, SEO, performance pass; tests; deploy.
8. Optional: custom cursor (A17), magnetic CTA (A18), Arabic locale, contact form server action, CMS.

## Appendix C — Cross-document consistency checklist

- [x] Colour tokens identical to `Design-System.md` §2 and §18.1.
- [x] Durations: instant 100, fast 180, pop 240, base 320, medium 420, slow 560, lightbox 520, scene 900 ms.
- [x] Easings: `--ease-out`, `--ease-in-out`, `--ease-pop` (same cubic-béziers).
- [x] Breakpoints: Tailwind defaults (640/768/1024/1280/1536), columns 4/8/12.
- [x] Animation IDs A1-A18 match `UI-UX-Analysis.md` §12.
- [x] Radius: containers 0, pills 9999 px, blobs for decoration only.
- [x] Fonts: Fredoka, Nunito, Baloo Bhaijaan 2, Amiri Quran (verse only).
