# Style guide

How herteoh.com looks and moves, and why. The tokens live in `app/globals.css` and
`tailwind.config.ts`; this page explains them. When you change one, update it here too.

**The idea:** a printed object, not a template. Real paper grain under everything,
ink-like forest green for type, one sharp safety-orange mark where attention is due.
On the home page, each section is a sheet of paper laid on top of the last.

---

## 1. Colour

Three colours, each with one job. Everything else is a shade of one of them.

| Role | Token | Hex | Used for |
|---|---|---|---|
| Neutral | `--background` | `#F1ECE2` paper | Page and card grounds |
| Colour | `--foreground` | `#1F3A2E` forest green | Text, the dark card, solid buttons |
| Accent | `--accent` | `#E2672A` safety orange | Marks only: caret, dots, rules, underlines, map routes |

The accent's hue (20°) is 133° round the colour wheel from forest (153°). Keep any new
accent at least 120° from forest.

### Supporting shades

| Token / use | Hex | Contrast | Notes |
|---|---|---|---|
| `--muted-foreground` | `#4C5A52` | 6.2:1 on paper | Secondary text, captions |
| `--accent-strong` | `#8E3C17` | 6.4:1 on paper | Accent **text** (links, chapter numbers) and the link hover fill |
| `--accent-foreground` | `#F1ECE2` | 6.4:1 on accent-strong | Text on an accent-strong fill |
| `--muted` | `#E6DFD1` | | Deeper paper |
| `--card` | `#E9E3D6` | | Raised surfaces, hovers, `<kbd>` |
| `--border` | `#D6CEBE` | | Hairlines and edges |
| Chapter labels | `#3E5248` | 5.6:1 on the darkest card | Mono meta lines in chapters |
| Chapter body | `#2F4339` | 7.1:1 on the darkest card | Chapter paragraphs |
| On dark: text | `#C9D3C8` | 8.0:1 on forest | Body text on the forest card |
| On dark: accent | `#F59A66` | 5.7:1 on forest | Accent marks and text on the forest card |
| Figure ground | `#F6F2EA` | | Diagram backgrounds (lighter than paper) |

### Rules

- Text meets WCAG AA (4.5:1) everywhere. **Never set small text in `--accent`** (only
  2.9:1 on paper); use `--accent-strong` on light grounds and `#F59A66` on forest.
- One accent moment per view. If two things are orange, one of them shouldn't be.
- Shadows and dims are tinted forest (`rgba(11,22,17,…)`), never pure black or brown.

### Home page card sequence

The paper deepens a step per chapter, then turns to forest:

| Card | Background |
|---|---|
| Hero | `#F1ECE2` |
| 01 Foundation | `#ECE6DA` |
| 02 Data | `#E7E0D2` |
| 03 Operations | `#E1D9CA` |
| 04 Entrepreneurship | `#DCD3C2` |
| 05 Markets | `#1F3A2E` (dark) |
| Where next | `#F1ECE2` |

---

## 2. Texture

- **Source:** a photographed sheet of paper, [ambientCG Paper001](https://ambientcg.com/view?id=Paper001),
  CC0 (public domain, no credit required). Never a generated noise filter: the point is
  a material a person made.
- **File:** `public/textures/paper.jpg`, a seamless 1024 px tile, converted to grey around
  50 % so it adds only light and shade, never its own colour. Broad lighting was removed
  and the darkest specks clipped so the repeat doesn't show.
- **Size:** `background-size: 512px`.
- **How to apply:** set the surface's `background-color`, then add a class:
  - `.paper`: light grounds, blended with `overlay`.
  - `.paper-dark`: the forest card, blended with `soft-light`.
  - `body` has it by default. Any wrapper with its own `bg-background` must also carry
    `.paper`, or it paints flat colour over the grain.
- Translucent bars (header, status bar) show the grain through their blur. Leave them.

---

## 3. Typography

| Family | Variable | Source | Role |
|---|---|---|---|
| Playfair Display 400 | `--font-playfair` → `font-serif` | Google Fonts via `next/font` | Names, headings, the "where next" sentence |
| Inter | `--font-inter` → `font-sans` | Google Fonts via `next/font` | Body and UI |
| JetBrains Mono 400/500 | `--font-mono` → `font-mono` | Self-hosted in `app/fonts` (OFL-1.1) | Terminal voice: prompts, meta lines, status bar, numbers |

Headings use the serif at weight 400, never bold. Emphasis inside body text is a
colour change (`text-foreground`), not bold or italic.

### Type scale

| Use | Size | Line height | Family |
|---|---|---|---|
| Hero name | `clamp(3.5rem, 11vw, 9rem)` | 1 | Serif |
| Where-next sentence | `clamp(2.25rem, 5.5vw, 4.5rem)` | 1.2 | Serif |
| Chapter title | `clamp(2.25rem, 9vw, 3.5rem)` | tight (1.25) | Serif |
| Inner page title | `text-4xl` / `md:text-5xl` / `lg:text-6xl` | tight | Serif |
| Footer name | 32 px | tight | Serif |
| Hero terminal line | 16 px / `md:` 19 px | normal | Mono |
| Chapter body | 17 px | 1.7 | Sans |
| Body (inner pages) | 16 px (`text-base`) | relaxed (1.625) | Sans |
| UI, nav | 13–14 px | normal | Sans |
| Meta lines, prompts | 13 px | normal | Mono |
| Eyebrow labels, captions | 12 px (`text-xs`), uppercase, `tracking-widest` | normal | Sans |

- Nothing below 11 px; 11 px only for diagram labels.
- Measure: body text max 520 px in chapters, `max-w-xl` (576 px) on inner pages.
- Headlines get `text-balance`, paragraphs `text-pretty`.

---

## 4. Layout and spacing

Tailwind's 4 px scale throughout. The common steps:

| Context | Value |
|---|---|
| Site edge (every page) | `.gutter`: 24 px, 48 px from `md`, then the edge of a centred 1200 px column. Header, page content, footer and status bar all share it |
| Home content width | `max-w-[1200px]`, centred (`px-6 md:px-12` inside), the same edge as `.gutter` |
| Inner page column | `max-w-3xl` (768 px), left-aligned on the site edge |
| Chapter padding | `pt-28` (112 px) top, `pb-32` (128 px) bottom |
| Inner page main | `py-20` / `md:py-28` |
| Chapter columns | two `flex-[1_1_420px]` columns, `gap-16` (64 px); they stack when narrow |
| Eyebrow → title | `mb-12` |
| Title → intro | `mb-6` |
| Section end note | `mt-20` |

### Radii and edges

| Thing | Radius |
|---|---|
| Stack cards | `rounded-t-[32px]` (top corners only) |
| Panels, palette, figures | `rounded-2xl` (16 px) / `rounded-xl` (12 px) |
| Buttons | `rounded-[10px]` |
| Chips, pills | `rounded-full` |
| `<kbd>` | `rounded-md` |

---

## 5. Page skeletons

### Every page

```
┌ Header (sticky, ~69 px): [← Back on inner pages] herteoh.com:~$ · [section nav on inner pages] · Sound · Jump to… ⌘K
│   bg-background/90 + backdrop blur, hairline bottom border
├ Page content
└ Footer (.paper, border-top): name, "Still building.", sitemap columns, small print
```

### Home page: the card stack

```
Hero card            sticky, full screen minus header
  01 Foundation card   slides over the hero
    02 Data card
      03 Operations card
        04 Entrepreneurship card
          05 Markets card (forest, .paper-dark) + coverage ticker
            Where next card
Status bar (fixed bottom): ● current chapter · ⌘K jump · sound
```

- Each card is a `<section data-stack>`: sticky, top corners 32 px, a soft shadow
  above it (`0 -24px 50px rgba(11,22,17,0.14)`), and `overflow-hidden`.
- **Sticking:** `components/home/stack-effect.tsx` sets each card's `top` to
  `min(header height, screen height − card height)`. A card that fits sticks under the
  header; a taller card (most chapters on a phone) scrolls fully into view first and
  sticks once its bottom meets the bottom of the screen. Nothing is ever hidden.
- **Being covered:** as the next card slides up, the card below shrinks to 95 % (from its
  top edge) and dims by up to 18 % with a forest-black veil. Only `transform` and
  `opacity` change, so it stays smooth.
- All stack cards must be direct siblings in `<main>` (a wrapper ends their stickiness early).
- Each card keeps `data-chapter` so the status bar knows where you are.
- **Jump targets:** a chapter's `#chapter-…` id sits on a zero-height `<span>` just before
  its card, not on the card. Next.js won't scroll to a sticky element, and a card that is
  already stuck can't be scrolled back to, so ⌘K, the 1–5 keys and footer links would do nothing.

### Chapter card

```
[ 01 · Role · Organisation ]          ┌──────────────┐
  Chapter title                       │   diagram    │
  Body text (17 px, max 520 px)       └──────────────┘
```
Left column text, right column a custom diagram on `#F6F2EA` with its own small labels.
Both fade up on first view.

### Inner page (notes, now, reading, principles, questions, credits)

```
── EYEBROW        (8 px orange rule + uppercase xs label)
Page title        (serif, 4xl → 6xl)
Intro paragraph   (muted, max-w-xl)
Filters / meta
List or content
Small print       (xs, muted)
```

---

## 6. Components

- **Press buttons** (`.press`): a 3 px border-coloured shadow that sinks on click. Min
  44 × 44 px, `rounded-[10px]`, `border-border`, `bg-background`, `hover:bg-card`.
- **Solid buttons:** `bg-foreground text-background rounded-full`, hover to
  `bg-accent-strong`.
- **Filter chips:** `rounded-full border px-4 py-2 text-xs`; selected is solid forest.
- **Inline links** (`.inline-link`): accent-strong text and a 2 px accent-strong underline (one orange, never mixed with `--accent`); on hover
  the fill becomes accent-strong with paper text.
- **Eyebrow:** `w-8 h-px bg-accent` rule + `text-xs uppercase tracking-widest` label.
- **Caret:** an orange block that blinks (`.caret`) after a terminal line.
- **Emoji lists in notes:** a Markdown list whose every item starts with an emoji gets
  `class="emoji-list"` (`lib/notes.ts`) and no bullets; the emoji is the marker.
- **Diagrams:** flat SVG, forest lines, orange for the one moving or important thing,
  labels in mono or sans at 11–13 px.

---

## 7. Motion

| Motion | Where | Details |
|---|---|---|
| Fade up | `FadeIn` | 24 px rise + fade, 0.8 s, ease `[0.22, 1, 0.36, 1]`, once, stagger 0.1–0.15 s. Starts when the block's top passes 90 % of the screen height (never a share of the block: long ones would never reach it) |
| Card stack | Home | Scroll-linked; shrink 5 %, dim 18 % |
| Caret blink | Hero | 1.1 s steps |
| Ticker | Markets | 46 s loop, pauses on hover |
| Diagram reveals | Chapters | Lines draw / items tick when in view |
| Press | Buttons | 0.12 s sink |

**Reduced motion:** with the system setting on, fades lose their slide, loops stop, the
cards still stack (that's just scrolling) but don't shrink or dim, and smooth scrolling is off.
Every new animation needs a reduced-motion fallback.

---

## 8. Accessibility checklist

- Text contrast ≥ 4.5:1 (see the tables above); large display text ≥ 3:1.
- Touch targets ≥ 44 px, measured on a phone. Grow the tap area, not the look: an invisible
  `::after` pad (header nav, Credits) or a 44 px row (footer sitemap). Links inside a sentence
  are exempt.
- Visible focus: 2 px `--accent-strong` outline, 3 px offset.
- Decorative graphics `aria-hidden`; meaningful diagrams get `role="img"` and a label.
- Never rely on orange alone to carry meaning.
- Every link with `target="_blank"` ends with `<span className="sr-only"> (opens in a new tab)</span>`.
  Standalone links (Credits) also show a muted `↗`; links inside a sentence don't.
