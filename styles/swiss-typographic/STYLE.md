# Swiss / International Typographic

## 1. Identity & Point of View

Rooted in mid-20th-century International Typographic Style, this aesthetic treats the webpage as an **objective, engineered poster-and-index system**. Meaning emerges from alignment, mathematical proportion, sharp contrast, and ruthless elimination of ornament.

Visual identity pillars:
- **Truth to grid:** Empty space is treated as an active structural column, not leftover margin.
- **Clarity as expression:** Authority comes from precise hierarchy, not decoration.
- **Zero fluff:** No rounded bubbles, drop shadows, or atmospheric gradients.

---

## 2. When to Use / When to Avoid

- **Use when:** Designing architecture/design portfolios, technical documentation, cultural institutions, transit-like tools, schedules, research archives, or B2B software that wants intellectual credibility.
- **Avoid when:** The brand requires storybook warmth, organic friendliness, nostalgic patina, or chaotic subcultural expression.

---

## 3. Layout, Grid & Spatial Rhythm

- Use a **strict 12-column desktop grid** (6 columns tablet, 4 columns mobile) with a crisp consistent gutter (`16px`–`24px`) and generous outer margins (`clamp(16px, 4vw, 48px)`).
- **Expose the structure** with `1px solid` horizontal rules spanning the full width (and selective vertical dividers on desktop).
- Align *everything*—logos, timestamps, navigation labels, section indices, captions, and CTAs—to shared column edges. Use **flush-left, rag-right** alignment almost exclusively.
- Vary column occupancy deliberately: pair a 3-column metadata rail (`01 / Index`, date, category) with a 9-column content zone, or leave columns 1–4 completely blank to push a headline right.
- Keep `border-radius: 0px` globally (rarely `9999px` only for functional status dots).

---

## 4. Typography

- **Primary family:** A clean neo-grotesk or geometric-grotesk sans (`Inter`, `Helvetica Neue`, `IBM Plex Sans`, `Space Grotesk`, or `Neue Haas`-like system fallbacks). You can achieve rich voice using **one family** across weights (`400`, `500`, `600`, `700`).
- **Secondary accent (optional):** A disciplined monospace (`IBM Plex Mono`, `JetBrains Mono`) strictly for index numbers, dates, coordinates, or tabular specs.
- **Scale & hierarchy:** Dramatic jumps—e.g., `display: clamp(2.75rem, 8vw, 7rem)` with `line-height: 0.92` and `letter-spacing: -0.035em`; `body: 1rem`–`1.0625rem` with `line-height: 1.5` and `max-width: 60ch`; `micro/index: 0.75rem` uppercase with `letter-spacing: 0.06em`.
- Always enable `font-variant-numeric: tabular-nums` on lists, prices, years, and tables.

---

## 5. Color & Surface System

Commit to a **tight, flat, matte palette**—zero gradients:

| Role | Direction (Light — Default) | Direction (Inverted Band) |
| :--- | :--- | :--- |
| Surface | `#F7F7F5` (paper white) or `#FFFFFF` | `#111111` (carbon black) |
| Subtle surface | `#ECECE8` | `#1D1D1D` |
| Primary ink | `#0F0F0F` | `#F7F7F5` |
| Muted ink | `#52524E` (verified ≥ 4.5:1) | `#B5B5B0` |
| Hairline rule | `#D4D4CE` or `#0F0F0F` | `#3A3A36` |
| Signal accent (pick ONE) | Vermilion `#D62828`, Cobalt `#0B4F9C`, or Signal Yellow `#F2C900` (with `#0F0F0F` ink) | Same single accent |

Never stack more than one primary accent hue. Use color in decisive blocks (a full-bleed band, a square marker, a hovered row) rather than soft tinted badges.

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Flat solid color planes. No blur, no noise overlays, no blobs, no drop shadows. Depth is communicated solely through scale, rule weight (`1px` vs `2px` vs `4px`), and inverted black/white bands.
- **Illustrations & imagery:** Sharp-edged (`0px` radius) photography cropped tightly to grid cell ratios (`4:3`, `16:10`, `1:1`). Consider duotone/high-contrast monochrome treatments with crisp captions positioned *outside* the image edge, never overlaid with messy dark gradients unless necessary for a poster block.
- **Geometric motifs:** Oversized cropped numerals (`01`, `02`), simple arrows (`→`, `↗`), solid squares, or strict circle/bar diagrams constructed cleanly in CSS/SVG.

---

## 7. Component Adaptations

- **Navigation:** Slim top strip divided by a `1px` bottom rule. Wordmark locked to column 1; navigation links flush-left to specific grid columns (e.g., columns 5, 7, 9) and a single CTA/action pinned to column 12. Optional sticky index rail on long docs.
- **Hero section approaches:**
  1. *Poster split:* Oversized flush-left title occupying columns 1–8 over a crisp horizontal rule, paired with a dense metadata/summary block in columns 9–12 and a sharp full-bleed band of photography beneath.
  2. *Index-led:* Huge numeral + title band alternating with a clean tabular navigation directory of key sections.
- **Content presentation:** Favor **horizontal ruled rows / editorial tables** over boxed cards. Each row aligns index number, title, description, and action link on shared vertical columns. Use cards only as strict rectangular cells separated by `1px` collapsed gridlines (`gap: 1px` on a rule-colored parent).
- **Buttons and controls:** Sharp rectangular buttons (`border-radius: 0`), `1px` solid outline or solid ink fill. Hover inverts foreground/background cleanly (`#0F0F0F` ↔ `#F7F7F5` or accent). Underlined text links with directional arrow (`Read index →`). Inputs use bottom-border-only or crisp `1px` rectangular outlines with bold uppercase labels above.
- **Footer:** Monumental full-width grid footer with a heavy `2px` top rule, structured sitemap columns, tabular timestamp/location line, and oversized closing wordmark or copyright bar.

---

## 8. Interaction & Motion

- **Physical metaphor:** A drafting machine, railway flip-board, or letterpress lockup—decisive, linear, zero wobble.
- **Easing & timing:** Short durations (`120ms–220ms`) with crisp deceleration (`cubic-bezier(0.2, 0, 0, 1)`).
- **Signature interactions:**
  - Table/index rows invert background color instantaneously on hover and slide the trailing arrow `4px` right.
  - Navigation active states use a crisp `2px` rule snapping beneath or beside the label.
  - Avoid slow floating parallax or repetitive fade-up reveals on every paragraph; prefer confident stillness.
- **Reduced motion:** Instant color inversion and focus shifts with zero transforms.

---

## 9. Responsive & Accessibility Notes

- **Responsive collapse:** Multi-column index rows transform cleanly into stacked blocks separated by `1px` rules—keep the index number and title paired on the top row, metadata directly beneath.
- **Fluid scale:** Clamp oversized poster headlines so they never clip horizontally on `360px` screens.
- **Accessibility:**
  - Focus indicators: sharp `2px solid` offset outline matching the accent or ink color (`outline-offset: 2px`).
  - Verify muted metadata ink stays ≥ `4.5:1` on light paper grounds.
  - Use semantic `<table>` or `<dl>`/`<ol>` structures for tabular indexes.

---

## 10. Common Mistakes / Anti-Patterns

- **Shallow imitation:** Putting `Helvetica` on a centered hero with three rounded shadowed cards and calling it "Swiss."
- **Unreadable micro-text:** Making uppercase labels `9px` low-contrast grey just to feel "minimal."
- **Centering everything:** Destroys the dynamic asymmetric balance that defines International Typographic Style.
- **Decoration creep:** Adding soft pills, glowing borders, or multi-color gradients.

---

## 11. Pairing Guidance

- **As primary:** Leads grid discipline, typography, and flat surfaces; accepts bounded **Editorial / Magazine** photography/pull-quotes or **Brutalist** oversized scale blocks.
- **As secondary:** Supplies clean navigation rails, metadata tables, or footer grids inside more expressive styles like **Editorial / Magazine**.
