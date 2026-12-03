# Hotel Lake Shilloi — Design & Architecture Specification

- **Kind:** Place (`page-type: place`, `site-kind: other`, `page-kind: place`)
- **Subject:** Hotel Lake Shilloi — 3-star hotel in Dimapur, Nagaland
- **Stack:** Next.js (App Router, TypeScript) + CSS Design Tokens + GSAP + Lenis + React Bits-inspired kinetic typography & interactive primitives

## Concept Card
- **Idea:** An understated, warm editorial sanctuary at the centre of Dimapur — pairing the quiet stillness of Nagaland's namesake Lake Shilloi with a rooftop pool, Wild Orchid dining, and Aram Spa.
- **Metaphor:** *Still water above the city* — warm limestone and teak rising above Dimapur's central City Tower to a twilight rooftop terrace.
- **Signature:** *Elevation & Stillness* — choreographed hero entrance (`data-enter`) + interactive multi-venue showcase (Rooftop Pool & Bar, Wild Orchid Restaurant, Aram Spa & Beauty, Event Spaces) with smooth `ease-out` transitions.
- **Emotion:** Grounded, unhurried, welcoming, and unmistakably local to Dimapur.
- **Motion verb:** *Settle like still water* (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `transform` & `opacity` only, `scale(0.96)` -> `1`, never `scale(0)`, reduced-motion & hover-gated).

## Art Direction System
- **Palette:**
  - `--ground: #F7F4EE` (Warm Limestone)
  - `--surface: #EFEAE0` (Sandstone)
  - `--ink: #181613` (Charcoal Teak)
  - `--muted: #635C52` (Weathered Slate)
  - `--line: rgba(24, 22, 19, 0.12)` (Hairline Rule)
  - `--accent: #8C4A2F` (Terracotta Clay)
  - `--accent-ink: #FDFBF7` (Warm Cream)
  - `--dark-ground: #171916` (Twilight Slate for evening rooftop band)
  - `--dark-ink: #F4EFE6` (Soft Ivory)
- **Typography:**
  - Display: `Cormorant Garamond` (400, 500, 600, italic)
  - Body / UI: `Plus Jakarta Sans` (400, 500, 600)
- **House Rules (from `taste-skill`, `awwwards`, `animate`):**
  - No captions under photographs.
  - One section per screen rhythm, equal left/right edges (`max-width: 1320px`, `clamp(20px, 4vw, 56px)`).
  - Real content from Google Business Profile & Stayflexi booking link (`https://bookingengine.stayflexi.com/wk5rznn1/`).
  - No WebGL/shaders on a local hotel (`place`), keeping craft in typography, photography, layout variety, and `transform`/`opacity` motion.
