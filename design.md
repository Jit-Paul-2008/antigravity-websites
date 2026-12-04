# Editorial Alabaster & Crimson Utility — Portable Design System (`design.md`)

> **Inspiration Source:** [`https://krasnaok.com/`](https://krasnaok.com/) (inspected live at desktop `1440×900` and mobile `390×844`)  
> **Methodology:** Evidence-tagged design extraction & CSS tokenization inspired by [`cth9191/site-clone`](https://github.com/cth9191/site-clone)  
> **Purpose:** Drop-in visual, typographic, layout, and motion blueprint that can be applied to **any** website (agency, studio, portfolio, SaaS, local service, editorial commerce, or product landing page) without copying source brand assets or copy.

---

## 1. Visual Thesis & Aesthetic DNA

```text
Vibe:        Warm editorial print meets Swiss utilitarian precision.
Palette:     Alabaster paper (#FBF4EB) + Warm Stone (#D8D5D1) alternating with Rounded Charcoal (#151515),
             anchored by a single Crimson action accent (#B00034).
Typography:  3-voice contrast — heavy condensed uppercase display (Roboto Condensed) +
             clean humanist sans body (Inter) + technical monospace UI/CTAs (Roboto Mono).
Elevation:   Flat, zero drop-shadow cards. Depth comes from tonal band shifts, 1px hairline borders,
             image scrims, and overlapping rounded dark showcase containers (35px radius).
Motion:      Continuous ambient media marquees (pause on hover) + crisp, tactile hover choreography
             (diagonal ↗ arrow nudges, 1.06x photo zooms, and inset frame reveals).
```

### Core Design Principles
1. **No pure `#FFFFFF` page canvas & no sterile `#000000` voids:** Ground sections in warm alabaster (`#FBF4EB`) and warm greige stone (`#D8D5D1`), using soft obsidian/charcoal (`#151515` / `#191919`) for high-contrast showcase bands and the footer.
2. **Monospace owns interactive chrome:** All navigation links, pill CTAs, badges, step counters, and utility labels use `Roboto Mono` (`uppercase` + `0.04em–0.06em` tracking), creating an unmistakable editorial-technical contrast against the heavy `Roboto Condensed` headings.
3. **One sharp chromatic accent:** Reserve Crimson (`#B00034`) strictly for primary CTAs, rating stars, and active focus/hover highlights. Do not dilute it with gradients or rainbow badges.
4. **Hairline discipline over box-shadows:** Cards sit flush on the canvas with `1px solid rgba(0, 0, 0, 0.35)` outlines or full-bleed photography with dark gradient scrims. Only the fixed header carries a subtle scroll shadow (`0 4px 12px rgba(0, 0, 0, 0.06)`).
5. **Tucked dark showcase geometry:** Dark feature sections use large outer corner rounding (`35px` desktop / `22px` mobile), and the following warm-stone section uses a negative top margin (`-35px`) so it tucks seamlessly behind the dark section's rounded corners.

---

## 2. Design Tokens (`:root` CSS Custom Properties)

> Evidence key: `[CONFIRMED]` = measured directly from live computed styles on `krasnaok.com`; `[TOKENIZED]` = semantic variable mapping derived from measured values for portable reuse.

```css
:root {
  /* =========================================================
     1. COLOR TOKENS (Surfaces, Ink, Borders, Accents)
     ========================================================= */
  /* [CONFIRMED] Primary Canvas & Alternating Editorial Surfaces */
  --bg-canvas: #fbf4eb;            /* Warm Alabaster — primary page & form band ground */
  --bg-surface-alt: #d8d5d1;       /* Warm Stone / Greige — alternating feature & about bands */
  --bg-surface-pill: #f3f0eb;      /* Soft Cream — active segmented tab pill */
  --bg-surface-card: #ffffff;      /* Pure White — embedded forms & dropdown menus */
  --bg-ticker: #7c7976;            /* Muted Taupe — pre-footer service/keyword marquee band */

  /* [CONFIRMED] Dark Showcase & Footer Surfaces */
  --bg-dark-showcase: #151515;     /* Charcoal Black — rounded portfolio/showcase band & step circles */
  --bg-dark-footer: #191919;       /* Deep Charcoal — footer surface */
  --bg-dark-ui: #1d1d1d;           /* Graphite — pill switcher border, badge fill, dark H1 */
  --bg-dark-cta: #181818;          /* Utility Black — header CTA pill & icon buttons */

  /* [CONFIRMED] Text / Ink Hierarchy */
  --ink-primary: #191919;          /* Primary dark headings */
  --ink-heading: #1d1d1d;          /* Hero display heading */
  --ink-body: #151515;             /* Primary body copy */
  --ink-ui: #181818;               /* Navigation links & phone/utility text */
  --ink-muted: #84807f;            /* Footer column headings & subtle metadata */
  --ink-subtle: rgba(0, 0, 0, 0.42); /* Timestamps & low-emphasis captions */
  --ink-ticker: rgba(20, 20, 20, 0.48); /* Ticker text over --bg-ticker */
  --ink-on-dark: #ffffff;          /* Primary text on dark showcase / photo scrims */
  --ink-on-dark-muted: rgba(255, 255, 255, 0.72);

  /* [CONFIRMED] Brand Accent Tokens (Swap these in Remix Mode) */
  --accent-primary: #b00034;       /* Crimson Berry — primary CTAs, 5-star glyphs, active accents */
  --accent-primary-hover: #95002c; /* Deep Crimson — hover/active press state */
  --accent-secondary: #1c5fd4;     /* Cobalt Link — optional secondary action accent */
  --accent-secondary-hover: #0f43a0;

  /* [CONFIRMED] Hairline Borders & Dividers */
  --border-header: #bdb9b8;
  --border-subtle: rgba(0, 0, 0, 0.08);
  --border-btn-outline: rgba(0, 0, 0, 0.28);
  --border-card: rgba(0, 0, 0, 0.35);
  --border-timeline: rgba(0, 0, 0, 0.62);
  --border-timeline-spine: rgba(0, 0, 0, 0.72);
  --border-on-dark: rgba(255, 255, 255, 0.75);

  /* [CONFIRMED] Image Scrims & Shadows */
  --scrim-card: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.18) 0%,
    rgba(0, 0, 0, 0.28) 45%,
    rgba(0, 0, 0, 0.62) 100%
  );
  --scrim-path: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.08) 0%,
    rgba(0, 0, 0, 0.24) 48%,
    rgba(0, 0, 0, 0.72) 100%
  );
  --shadow-header: 0 4px 12px rgba(0, 0, 0, 0.06);
  --shadow-text-sm: 0 1px 8px rgba(0, 0, 0, 0.35);
  --shadow-text-md: 0 2px 12px rgba(0, 0, 0, 0.4);

  /* =========================================================
     2. TYPOGRAPHY TOKENS
     ========================================================= */
  --font-display: 'Roboto Condensed', 'RobotoCondensed', Arial, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'Roboto Mono', 'RobotoMono', ui-monospace, SFMono-Regular, monospace;

  /* [CONFIRMED] Fluid Type Scale */
  --text-h1: clamp(38px, 4.15vw, 73px);
  --text-h2: clamp(34px, 4vw, 60px);
  --text-h2-lg: clamp(38px, 4.4vw, 66px);
  --text-h3-overlay: 30px;
  --text-h3-card: 25px;
  --text-h3-step: 22px;
  --text-lead: 18px;
  --text-sublead: 17px;
  --text-body: 15px;
  --text-cta-lg: 16px;
  --text-nav: 14px;
  --text-cta-sm: 12px;
  --text-badge: 11px;

  /* =========================================================
     3. SPACING, CONTAINER & RADII TOKENS
     ========================================================= */
  --container-max: 1550px;
  --gutter-desktop: 80px;
  --gutter-tablet: 32px;
  --gutter-mobile: 16px;

  --section-pad-lg: 140px;
  --section-pad-md: 92px;
  --section-pad-sm: 54px;

  --radius-badge: 2px;
  --radius-sm: 4px;                /* Hero marquee media tiles */
  --radius-md: 6px;                /* Dense poster grid cards */
  --radius-card: 7px;              /* Review cards & showcase strip cards */
  --radius-panel: 8px;             /* Editorial image frames & form cards */
  --radius-feature: 12px;          /* Interactive path/category cards */
  --radius-inset: 9px;             /* Hover inner border inside 12px cards */
  --radius-cta-sm: 20px;           /* Header compact CTA */
  --radius-section-lg: 35px;       /* Dark showcase section wrapper (desktop) */
  --radius-section-md: 28px;       /* Tablet dark showcase wrapper */
  --radius-section-sm: 22px;       /* Mobile dark showcase wrapper */
  --radius-pill: 999px;            /* Standard pill buttons & segmented tabs */

  /* =========================================================
     4. MOTION & TRANSITION TOKENS
     ========================================================= */
  --ease-ui: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --dur-fast: 0.25s;               /* Buttons, arrows, links */
  --dur-card: 0.45s;               /* Standard card image scale */
  --dur-card-slow: 0.55s;          /* Feature card + inset border choreography */
  --dur-marquee-hero: 40s;         /* Hero dual vertical columns */
  --dur-marquee-strip: 46s;        /* Dark showcase horizontal strip */
  --dur-marquee-ticker: 30s;       /* Pre-footer keyword ticker */
}
```

### Remix Slots (How to Adapt This System to Any Brand)
If you want to keep the **exact architectural feel** of `krasnaok.com` while re-skinning it for a different industry:
| Target Domain | Swap `--accent-primary` | Swap `--bg-canvas` / `--bg-surface-alt` | Keep Locked |
|---|---|---|---|
| **Original Editorial Studio** | `#b00034` (Crimson) | `#fbf4eb` / `#d8d5d1` | 3-font triad, `35px` dark showcase, hairline cards |
| **Architecture / Design Agency** | `#c84b28` (Burnt Sienna) | `#f6f1ea` / `#dcd7cf` | Condensed uppercase H1/H2 + Mono CTAs + `01–04` steps |
| **Developer Tool / B2B SaaS** | `#1c5fd4` (Cobalt) or `#0f766e` (Teal) | `#f7f5f0` / `#e3e0da` | Segmented `#1d1d1d` tab switcher + dark `#151515` feature block |
| **Hospitality / Culinary** | `#7c2d12` (Espresso Clay) | `#faf3e8` / `#e4ddd3` | Hero dual photo marquee + pre-footer ticker band |

---

## 3. Typography System

### Font Loading
Load three distinct families (Google Fonts or self-hosted `.woff2`):
- **Display:** `Roboto Condensed` (`700`, `800`)
- **Body & Editorial:** `Inter` (`400`, `500`, `700`, plus `500 italic` for pull-quotes/testimonials)
- **UI & Utility:** `Roboto Mono` (`400`, `500`, `600`, `700`)

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,700;1,500&family=Roboto+Condensed:wght@700;800&family=Roboto+Mono:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

### Type Role Specifications `[CONFIRMED]`

| Role | Font Family | Size | Weight | Line Height | Tracking / Case | Color |
|---|---|---|---|---|---|---|
| **Hero H1** | `Roboto Condensed` | `clamp(38px, 4.15vw, 73px)` (Mobile: `34px`) | `800` | `0.98` | `0.055em` mobile, `uppercase` | `#1d1d1d` |
| **Section H2** | `Roboto Condensed` | `clamp(34px, 4vw, 60px)` (up to `66px` on contact/CTA) | `800` | `0.95–0.98` | `0.065em–0.075em`, `uppercase` | `#191919` / `#fff` |
| **Path Card H3** | `Roboto Condensed` | `30px` | `800` | `0.95` | `-0.01em`, natural/title case | `#ffffff` + text-shadow |
| **Poster Grid H3** | `Roboto Condensed` | `25px` | `800` | `0.95` | `-0.02em`, natural/title case | `#ffffff` + text-shadow |
| **Step / Feature H3** | `Roboto Condensed` | `22px` (`17px` subheads) | `800` | `1.0` | `0.055em`, `uppercase` | `#191919` |
| **Footer Column Title** | `Roboto Condensed` | `20px` | `700` | `1.1` | `uppercase` | `#84807f` |
| **Hero Lead** | `Inter` | `18px` | `400` | `1.45` | normal, `max-width: 520px` | `#151515` |
| **Section Intro** | `Inter` | `17px` | `400`–`500` | `1.35` | normal | `#151515` |
| **Body & Step Copy** | `Inter` | `15px` | `400` | `1.35–1.38` | normal | `#181818` |
| **Testimonial Quote** | `Inter` | `15px` | `500` *italic* | `1.36` | normal | `#1f1f1f` |
| **Primary Pill CTA** | `Roboto Mono` | `16px` (hero) / `11–12px` (section) | `500`–`700` | `1.0` | `0.04em–0.06em`, `uppercase` | `#ffffff` / `#181818` |
| **Header Nav Links** | `Roboto Mono` | `14px` | `400` | `1.3` | normal, `underline` on top links | `#181818` |
| **Utility / Ticker / Badge** | `Roboto Mono` | `11px–12px` | `400`–`500` | `1.4–1.6` | `-0.02em` ticker / `uppercase` | `#181818` / `#ffffff` |

> **Typographic Guardrail:** Never let display headings loosen to `line-height: 1.3` or drop uppercase on H1/H2. The tight `0.95–0.98` leading on `Roboto Condensed 800` is what gives the layout its punchy editorial poster density.

---

## 4. Surface Rhythm & Section Cadence

Never stack two identical backgrounds back-to-back across major sections. Follow this alternating tonal cadence `[CONFIRMED]`:

1. **Header (`fixed`, `~135px` desktop / `86px` mobile):** Warm Alabaster `#fbf4eb` + subtle bottom shadow.
2. **Band 1 — Hero:** `#fbf4eb` + `1px solid rgba(0,0,0,0.08)` bottom hairline.
3. **Band 2 — Social Proof / Reviews:** `#fbf4eb` (separated from Hero by generous `140px` top padding).
4. **Band 3 — Dense Poster / Category Grid:** `#fbf4eb` (`54px 0 64px` padding).
5. **Band 4 — Rounded Dark Showcase:** `#151515` full-width wrapper with `border-radius: 35px` (`padding: 140px 0`).
6. **Band 5 — Interactive Path / Tier Explorer:** `#d8d5d1` Warm Stone with `margin-top: -35px` and `padding-top: 175px` so the stone canvas tucks seamlessly behind the rounded bottom corners of Band 4.
7. **Band 6 — Process / How It Works Timeline:** Returns to `#fbf4eb` (`padding: 92px 0 88px`).
8. **Band 7 — Editorial Story / Founder / Deep-Dive Split:** Returns to `#d8d5d1` (`padding: 140px 0`), optionally pairing a grayscale portrait (`filter: grayscale(1)`) against structured prose.
9. **Band 8 — Conversion / Contact Split:** Returns to `#fbf4eb` (`padding: 50px 0 100px`) with a `1fr 1fr` photo + `#ffffff` form card.
10. **Band 9 — Keyword / Coverage Ticker:** `#7c7976` full-bleed horizontal marquee (`1px` top/bottom subtle hairline borders).
11. **Band 10 — Architectural Footer:** `#191919` 4-column grid + copyright bar.

---

## 5. Layout Grid & Container System

```css
.container {
  width: 100%;
  max-width: var(--container-max); /* 1550px */
  margin-inline: auto;
  padding-inline: var(--gutter-desktop); /* 80px */
}

@media (max-width: 991px) {
  .container {
    padding-inline: var(--gutter-tablet); /* 32px */
  }
}

@media (max-width: 575px) {
  .container {
    padding-inline: var(--gutter-mobile); /* 16px */
  }
}
```

### Section Grid Proportions `[CONFIRMED]`
- **Hero Split:** `grid-template-columns: 0.95fr 1.05fr; gap: 52px; min-height: 640px; align-items: center;`
- **Testimonials / Reviews:** `grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px;`
- **Dense Poster Grid:** `grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px;` (cards `min-height: 360px`)
- **Interactive Category Cards:** `grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px;` (cards `height: 420px`)
- **Process / Timeline Split:** `grid-template-columns: 0.88fr 1.12fr; gap: 80px; align-items: center;`
- **Editorial Story / About Split:** `grid-template-columns: minmax(0, 710px) minmax(0, 1fr); gap: 60px;`
- **Contact / Conversion Split:** `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px;` (`min-height: 680px`)
- **Footer:** `4` structured columns (`Private`, `Business`, `Specialty` or Product/Solutions/Resources/Contact).

---

## 6. Component Blueprints

### A. Pill Buttons & Diagonal Arrow Micro-Interaction (`↗`)
All buttons are `border-radius: 999px` with `Roboto Mono`, uppercase tracking, and a crisp inline `12×12px` north-east arrow SVG (`↗`) that nudges `translate(2px, -2px)` on hover.

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-weight: 500;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.btn--lg {
  padding: 16px 28px;
  font-size: 16px;
  letter-spacing: 0.06em;
  line-height: 1;
}

.btn--sm {
  padding: 11px 20px;
  font-size: 12px;
  letter-spacing: 0.05em;
  line-height: 1;
}

.btn--primary {
  background: var(--accent-primary);
  color: #ffffff;
  border: 1px solid var(--accent-primary);
}
.btn--primary:hover {
  background: var(--accent-primary-hover);
  border-color: var(--accent-primary-hover);
}

.btn--outline {
  background: transparent;
  color: var(--ink-body);
  border: 1px solid var(--border-btn-outline);
}
.btn--outline:hover {
  border-color: var(--ink-body);
}

.btn--outline-dark {
  background: transparent;
  color: #ffffff;
  border: 1px solid var(--border-on-dark);
}
.btn--outline-dark:hover {
  background: #ffffff;
  color: var(--bg-dark-showcase);
  border-color: #ffffff;
}

.btn__arrow {
  transition: transform 0.25s ease;
}
.btn:hover .btn__arrow {
  transform: translate(2px, -2px);
}
```

### B. Two-Row Sticky Utility + Navigation Header
- **Top Utility Row** (bordered below by `1px solid #bdb9b8`):
  - Left: Compact wordmark/monogram (`~68×40px`) + pin icon & mono region/status label (`12px`).
  - Right: Dark `#181818` compact pill CTA (`BOOK NOW ↗`, `border-radius: 20px`, `11px` mono), underlined phone/contact link (`16px` mono), and `30×30px` circular social/email icon buttons.
- **Bottom Nav Row:**
  - Evenly distributed `14px` `Roboto Mono` links (`underline` resting state), optional `320px`-wide `#ffffff` hover dropdown panel (`padding: 18px`).
- **Mobile (`<= 991px`):**
  - Collapses to a single `86px` bar with Logo, compact status label, primary CTA pill, and a `35×40px` 3-line burger button that toggles a full-height navigation drawer.

### C. Hero Dual-Column Counter-Scrolling Media Marquee
Instead of a static hero image, the right `1.05fr` column displays **two side-by-side vertical infinite streams** (`height: 640px`, `gap: 20px`, `overflow: hidden`) moving in opposite directions (`40s linear infinite`), pausing on hover. Cards are `365px` tall (`border-radius: 4px`, `object-fit: cover`).

```css
.hero-marquee {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  height: 640px;
  overflow: hidden;
}

.hero-marquee__col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  will-change: transform;
}

.hero-marquee__col--up   { animation: heroMoveUp   var(--dur-marquee-hero) linear infinite; }
.hero-marquee__col--down { animation: heroMoveDown var(--dur-marquee-hero) linear infinite; }
.hero-marquee:hover .hero-marquee__col { animation-play-state: paused; }

.hero-marquee__tile {
  height: 365px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  flex-shrink: 0;
}

@keyframes heroMoveUp {
  0%   { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}
@keyframes heroMoveDown {
  0%   { transform: translateY(-50%); }
  100% { transform: translateY(0); }
}
```
*(Duplicate each column's item list once inside the DOM so `-50%` loops seamlessly.)*

### D. Hairline Testimonial / Social Proof Cards
- Section eyebrow: Platform name + `#1d1d1d` compact rating pill (`22px` height, `2px` radius) with crimson `#b00034` stars.
- Card surface: `background: transparent; border: 1px solid rgba(0, 0, 0, 0.35); border-radius: 7px; padding: 24px 20px 20px; min-height: 210px; display: flex; flex-direction: column;`.
- Header: `Inter 700 16px` author name + right-aligned `12px rgba(0,0,0,0.42)` date.
- Stars: Crimson `#b00034` (`17px`).
- Quote: `Inter 500 italic 15px`, `line-height: 1.36`.
- Bottom-pinned action link (`margin-top: auto`): turns `#b00034` on hover.

### E. Segmented Pill Switcher + Inset-Framed Hover Cards (`#d8d5d1` Band)
```css
/* Segmented Pill Container */
.segmented-tabs {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border: 3px solid var(--bg-dark-ui);
  background: var(--bg-dark-ui);
  border-radius: var(--radius-pill);
  gap: 4px;
}

.segmented-tabs__btn {
  padding: 12px 24px;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  color: #ffffff;
  background: transparent;
  border: 0;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.segmented-tabs__btn.is-active {
  background: var(--bg-surface-pill); /* #f3f0eb */
  color: var(--bg-dark-ui);
}
```

**Feature Card Hover Choreography:**
- Resting: `height: 420px; border-radius: 12px; overflow: hidden;` with `var(--scrim-path)` gradient, bottom-left `30px Roboto Condensed` label, and hidden corner arrow circle (`42×42px`).
- Hover: Image scales `1.07` + `filter: saturate(1.08) contrast(1.04)` over `0.55s ease`; a `::after` `1px solid rgba(255,255,255,0.65)` inset frame (`inset: 12px; border-radius: 9px;`) scales `0.97 -> 1` and fades in; title lifts `translateY(-6px)`; bottom-right arrow slides `translate(8px, 8px) -> (0, 0)`.

### F. Numbered Vertical Step Timeline (`01`–`04`)
- Right column of an asymmetric `0.88fr 1.12fr` split.
- Vertical spine (`::before`): `1px solid rgba(0, 0, 0, 0.72)` running vertically behind the centers of `48×48px` `#151515` circular badges (`Roboto Mono` white `01`–`04`).
- Each row ends with a `1px solid rgba(0, 0, 0, 0.62)` divider rule (`last-child` omits rule).
- Mobile (`<= 575px`): Circles tighten to `40×40px`.

### G. Rounded Dark Showcase + Horizontal Marquee Strip
- Wrapper: `background: #151515; border-radius: 35px; padding: 140px 0;` (tablet `28px`, mobile `22px`).
- Track: Full-bleed `100vw` horizontal marquee (`gap: 20px`, `46s linear infinite`, pause on hover).
- Tiles: `300px–360px` wide × `480px` tall (`220×220px` square on mobile), `border-radius: 7px`. On hover, tile scales `1.045`, dark overlay shifts `0.05 -> 0.18`, and a `42×42px` circular zoom/inspect pill fades in at top-right.

### H. Pre-Footer Service/Keyword Ticker Band
- Full-width `#7c7976` strip with `1px solid rgba(0,0,0,0.08)` top and bottom borders.
- Single-line `Roboto Mono` `12px` uppercase (`letter-spacing: -0.02em`, `rgba(20, 20, 20, 0.48)`), items separated by `/`, scrolling continuously (`30s linear infinite`).

---

## 7. Motion, Reduced-Motion & Accessibility Guardrails

1. **Always respect `prefers-reduced-motion: reduce`:**
   ```css
   @media (prefers-reduced-motion: reduce) {
     .hero-marquee__col,
     .showcase-track,
     .ticker-track {
       animation: none !important;
     }
     *, *::before, *::after {
       transition-duration: 0.01ms !important;
     }
   }
   ```
   When animations are paused under reduced motion, keep the hero grid and horizontal strip cleanly framed (`overflow-x: auto` fallback on horizontal strips so users can still browse items manually).
2. **Focus visibility:** Add `:focus-visible { outline: 2px solid var(--accent-primary); outline-offset: 3px; }` on all pill buttons, segmented tabs, nav links, and interactive cards.
3. **Contrast verification:**
   - `#191919` on `#fbf4eb`: **> 15:1** (AAA).
   - `#191919` on `#d8d5d1`: **> 11:1** (AAA).
   - `#ffffff` on `#b00034`: **~6.8:1** (AA Large & Normal).
   - White text over photography (`25px`–`30px` `Roboto Condensed 800`): **always** pair with `--scrim-card` / `--scrim-path` dark bottom gradient + subtle `text-shadow` so legibility never breaks on bright photos.

---

## 8. Responsive Breakpoints `[CONFIRMED]`

| Breakpoint | Behavior |
|---|---|
| `<= 1199px` | Tighter hero gaps (`32px`), poster grid drops from `5` cols to `4` cols. |
| `<= 1150px` | Contact split stacks or tightens horizontal padding. |
| `<= 991px` | Container gutter `32px`; header collapses to `86px` mobile bar + drawer toggle; hero stacks `1fr` with marquee below CTAs; poster grid `3` cols; timeline & about grids stack `1fr`; dark showcase radius `28px`. |
| `<= 767px` | Poster grid `2` cols; interactive feature grid `2 -> 1` col; section padding compresses (`140px -> 72px–88px`). |
| `<= 575px` | Container gutter `16px`; Hero H1 `34px`; hero buttons `width: 100%`; segmented tabs become `width: 100%` horizontally scrollable pill; dark showcase radius `22px`, tiles `220×220px`; timeline circles `40×40px`; contact image `360px` tall. |
| `<= 480px` | Dense poster grid becomes single column (`1fr`) tall editorial cards. |

---

## 9. How to Apply This `design.md` to Any Website

1. **Drop in the `:root` tokens** from Section 2 into `globals.css` / `tokens.css` (and map them into Tailwind `@theme` if using Tailwind v4).
2. **Load the 3-font triad** (`Roboto Condensed 700/800`, `Inter 400/500/700`, `Roboto Mono 400/500/700`) and enforce the role rules (Display = Condensed Uppercase, Body = Inter, Chrome/CTAs/Nav = Mono Uppercase).
3. **Structure your page using the 10-band tonal rhythm** (Alabaster `#fbf4eb` -> Rounded Charcoal `#151515` -> Tucked Warm Stone `#d8d5d1` -> Alabaster -> Stone -> Ticker `#7c7976` -> Footer `#191919`). You don't need all 10 sections on every project—pick 5–8 bands while preserving the alternation rule.
4. **Enforce Anti-Slop Rules:**
   - Zero purple/neon SaaS gradients.
   - Zero floating card drop-shadows (use `1px` borders, scrims, or tonal shifts).
   - Zero generic icon-in-a-box 3-column feature grids — use either the **numbered `01–04` vertical timeline** or the **dense scrimmed poster grid** or the **segmented pill tab explorer**.
   - Every CTA pill keeps its `Roboto Mono` uppercase label + subtle `↗` nudge.

### Quick Prompt for Reusing This File
> *"Build `<project>` following `/home/jitpaul/antigravity-websites/design.md`. Use the exact `:root` palette (`#fbf4eb`, `#d8d5d1`, `#151515`, `#b00034`), the 3-font triad (`Roboto Condensed`, `Inter`, `Roboto Mono`), the tucked `35px` dark showcase geometry, hairline cards, and `↗` pill buttons—adapted 100% to `<project>`'s real content and domain."*
