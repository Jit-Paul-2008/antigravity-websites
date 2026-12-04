# M.C. Photography & Video — Design & Architecture Specification

- **Client:** Mario Castro Photography & Video (`mcphotographyny.com`)
- **Location:** Queens / Flushing, New York City (serving NYC, Long Island & Westchester)
- **Stack:** Next.js 15 (App Router, TypeScript, static `output: 'export'`) + CSS Design Tokens + GSAP (ScrollTrigger + SplitText) + Lenis + OGL WebGL
- **Why Next.js:** Supports multi-page exhibition architecture (`/`, `/collections/[slug]/`, `/services/`, `/about/`, `/contact/`, `/404`), native bilingual (`EN / ES`) switching without third-party flag popups, interactive event inquiry & scope builder, and static export portability.

---

## Concept Card

```
Idea:        Silver-halide celebrations emerge from obsidian darkroom shadow into luminous champagne light as the evening unfolds.
Metaphor:    A darkroom viewing table and evening cue sheet: frames develop on scroll and warm under the optical prime lens on hover.
Signature:   Luminous Darkroom Plates (`data-gl` exposure-to-color shader with subtle optical lens refraction and idle studio-light caustic background) paired with an NYC Ballroom Venue Index (`data-index` cursor-following photo preview).
Emotion:     Reverent, intimate, and unmistakably luxury New York evening energy.
Motion verb: Develop & lock like an exposure (`expo.out` 1.1–1.4s reveals, `expo.inOut` 0.85s aperture curtain transitions).
Screenshot:  Full-bleed Central Park twilight wedding frame intersecting "M.C. Photography & Video" set in Boska at 10vw with four-corner navigation and live studio light drift.
```

---

## Art Direction System

### Palette
Derived directly from Mario Castro's chandelier-lit ballrooms, twilight skyline portraits, and brushed champagne-gold monogram heritage:

| Role | Token | Hex / Value | Usage |
|---|---|---|---|
| Ground | `--c-bg` | `#09090B` | Obsidian darkroom primary canvas |
| Surface | `--c-surface` | `#131215` | Elevated editorial cards, spec panels, form inputs |
| Surface Alt | `--c-surface-2` | `#1B191E` | Interactive hover/active surface states |
| Ink | `--c-fg` | `#F5F1EA` | Warm silver gelatin primary text (> 16:1 contrast on ground) |
| Muted | `--c-muted` | `#A79F93` | Warm pewter captions, venue neighborhoods, metadata (~7.2:1 contrast) |
| Line | `--c-line` | `rgba(245, 241, 234, 0.14)` | Fine museum-frame rules and row dividers |
| Accent | `--c-accent` | `#D4AF63` | Burnished champagne gold (sparingly: CTAs, focus rings, active markers; ~9.2:1 on ground) |
| Accent Ink | `--c-accent-ink` | `#09090B` | Dark ink over solid champagne-gold action fills |
| Curtain | `--c-curtain` | `#121114` | Full-viewport shutter curtain for route transitions |

### Typography
Self-hosted via `next/font/local` (`src/fonts/*.woff2`) for zero external requests and instant preload:
- **Display (`--f-display`):** `Boska` (400, 500, 700 + italic) — high-contrast editorial serif with architectural serifs and expressive italic voice. Tracking `-0.035em` at `--t-mega` / `--t-xl`, `-0.02em` at `--t-l`, leading `0.88`–`0.96`.
- **Body & UI (`--f-body`):** `Switzer` (400, 500, 600) — clean Swiss neo-grotesk for navigation, service copy, testimonials, and forms. Body `16–18px` (`--t-body`), leading `1.55`.
- **Mono Metadata (`--f-mono`):** `Azeret Mono` (400, 500) — tabular numerals for frame counters (`000–100`), years (`2016–2026`), review counts (`512`), and lens/timecode metadata (`tabular-nums`).

### Grid & Rhythm
- 12-column CSS Grid (`repeat(12, minmax(0, 1fr))`) on desktop (`>= 900px`), 4-column editorial stack on mobile (`390px`), fluid outer `--gutter: clamp(1.125rem, 0.7rem + 2vw, 3rem)`.
- Consistent vertical anchor lines: Column 1 (left margin), Column 5 (editorial copy start), Column 8 (featured media offset).
- Varied section rhythm across the homepage (never uniform card blocks):
  1. **Hero Poster (`100svh`)**: Four-corner studio bar + full-bleed twilight wedding plate + Boska display headline + primary consultation CTA + WhatsApp quick link.
  2. **Selected Collections (`Weddings` & `Quinceañeras & Sweet 16`)**: Asymmetric diptych spreads with large `data-gl` plates linking directly to full exhibition pages (`/collections/weddings/`, `/collections/quinceaneras/`).
  3. **Production Atelier (`The Evening Suite`)**: Split sticky editorial layout unifying all 12 fragmented offerings into 4 disciplined pillars (*01 Still & 4K Cinema*, *02 M.C. Music Records & Bilingual MC*, *03 Atmospheric FX & Monograms*, *04 Booths, Entertainment & Limousines*) with interactive spec selection.
  4. **NYC Ballroom Index (`Signature Venues`)**: Full-width hairline venue rows (`Crest Hollow Country Club`, `Terrace on the Park`, `Jericho Terrace`, `Antun's`, `Marina del Rey`, `Douglaston Manor`, `Surf Club on the Sound`, `The Crescent Beach Club`, `Leonard's Palazzo`, `Da Mikelle Palazzo`) with floating cursor-velocity photo preview on desktop (`data-index`) and inline location badges on touch.
  5. **512 Five-Star Voices**: Un-truncated curated English & Spanish client reviews with 5.0 Google rating anchor and studio verification link.
  6. **Closing Invitation & Finale Footer**: High-contrast editorial invitation band leading into the architectural footer (`M.C. Photography & Video`, studio address/hours context, WhatsApp `+1 (646) 403-6906`, Instagram/Facebook/YouTube, `EN | ES` bilingual toggle, colophon).

- **Shape & Motion System:**
- **Radius:** Sharp print standard `--radius: 2px` on photographic frames and cards; `999px` strictly for compact pill controls and status tags.
- **One Clock:** All Lenis scroll, GSAP `ScrollTrigger`, `SplitText`, and desktop OGL WebGL planes run exclusively on `gsap.ticker`.
- **First Paint & Quiet Idle Decision:** No blocking fullscreen loader (keeps throttled 4G mobile LCP < 2.5s and shows Mario Castro's twilight Central Park photograph immediately at first paint); ambient studio key-light drifts subtly on a GPU-composited layer while desktop `[data-gl]` image planes and the NYC Venue Index carry interactive life. Mobile (`< 768px`) runs pure GPU CSS transitions without WebGL shader overhead to preserve 55+ FPS on mid-range phones.
- **Micro-interactions (1 treatment per role):**
  - **Primary buttons (`.btn`)**: Pointer-side circular curtain fill (`.btn__fill`) + subtle arrow nudge.
  - **Nav links (`.nav-roll`)**: Vertical text roll inside clipped bounds (`aria-hidden` duplicate span; underline fallback under reduced motion).
  - **Exhibition plates (`[data-gl]`)**: Custom OGL exposure lift + prime-lens subtle zoom & warm edge highlight toward `uMouse` (DOM fallback `scale(1.025)` under no-GL).
  - **Inline body links (`.inline-link`)**: Persistent bottom hairline that expands upward on hover/focus.
  - **Utility/social links**: Smooth color + underline transition.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables WebGL, Lenis smooth scroll, loader theatrics, scrub/parallax, and letter rolls — keeping all text and photography immediately visible at full contrast.

### Genericness Check & Changes Made
- **Rejected generic tropes:** Removed the Divi template's cream-box 2-column bullet lists (17 bullets next to 7 bullets), generic gold-gradient app icons, floating flag language popup, overlapping bottom `Contact Us` pill, `"Featured Venue"` placeholder, typos (`"Artun's"`, `"Villa Varone"`), and non-clickable photo carousels.
- **What makes it unmistakably Mario Castro:** Real Central Park sunset & crystal chandelier photography, dedicated Quinceañeras/Sweet 16 exhibition alongside Weddings, M.C. Music Records custom songwriting integrated directly into the event production flow, authentic English & Spanish bilingual support (`¡Hablamos Español!`), and an NYC-specific catering hall index.
