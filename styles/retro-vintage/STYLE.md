# Retro / Vintage

## 1. Identity & Point of View

Great Retro / Vintage design picks **one specific historical era and print medium**, then executes its typography, ink palette, and layout logic with discipline. Think 1970s architectural monographs, mid-century travel posters, classic broadsheet catalogs, or vintage vinyl sleeves—never a sloppy costume party mixing four decades at once.

Visual identity pillars:
- **Era discipline:** Pick *one* cohesive period (e.g., mid-century print, 70s editorial warmth, or early broadsheet catalog) and stay faithful.
- **Tactile ink honesty:** Slightly muted, warm spot-color pigments on aged paper rather than glowing digital hex values.
- **Graphic structure:** Double rules, crisp badges, catalog grids, and structured menu/ledger rows.

---

## 2. When to Use / When to Avoid

- **Use when:** Designing heritage goods, coffee/food/craft beverages, vinyl/music stores, indie cinemas, barbershops, apparel labels, archives, or storytelling brands with real character.
- **Avoid when:** Communicating bleeding-edge futuristic software, clinical medical sterility, or ultra-sparse minimalist calm.

---

## 3. Layout, Grid & Spatial Rhythm

- Structure the page like a **printed catalog, poster, or menu sheet**:
  - Consider an outer **perimeter hairline frame** (e.g., `1px` or `3px double` inset border framing the main content band).
  - Divide sections with bold **double horizontal rules**, dotted ledger lines, or solid ink ticker banners (`EST. 1968 · EDITION IV · ARCHIVE`).
  - Use balanced **symmetric masthead headers** paired with disciplined **2- to 3-column catalog grids** separated by vertical hairlines.
- Alternate dense catalog/menu bands with bold full-bleed **spot-color poster bands** (deep forest green, burnt rust, or faded navy).
- Keep corners mostly sharp (`0px`–`4px`) or classic ticket/stamp notched corners.

---

## 4. Typography

- **Choose ONE era-faithful display family:**
  - *Mid-century / 70s warmth:* Retro soft serif (`Young Serif`, `Cooper`-style heavy serif) or geometric display (`Josefin Sans`, `Syne`).
  - *Archival / Broadsheet / Catalog:* Condensed serif or bold slab (`Playfair Display`, `Bitter`, `Arvo`, `Oswald`, `Roboto Slab`).
- **Body copy:** Highly legible text serif (`Source Serif 4`, `Libre Baskerville`, `Merriweather`) or grounded humanist sans (`Work Sans`, `IBM Plex Sans`) at `1rem–1.0625rem`, `line-height: 1.6`.
- **Stamps, dates & catalog codes:** Tracked uppercase small sans/mono (`0.75rem`, `letter-spacing: 0.12em`), tabular numerals (`tabular-nums`), and subtle dotted leader lines for prices or specs (`Item Name .......... $12`).

---

## 5. Color & Surface System

**Take colours from the subject and era first** (diner teal, maritime navy, petrol station red, botanical apothecary green). Use at most **2–3 spot inks** to mimic real offset/risograph press limits:

| Option | Ground | Primary Ink | Spot Ink 1 | Spot Ink 2 |
| :--- | :--- | :--- | :--- | :--- |
| **Maritime Poster** | `#E8F0F2` (sea-mist stock) | `#122334` (navy ink) | `#C9412A` (signal rust) | `#2F5E6B` (slate teal) |
| **Botanical Apothecary** | `#F1F3EC` (cool herb rag) | `#1A261E` (forest ink) | `#8A5A2B` (amber glass) | `#3A543E` (sage green) |
| **Mid-Century Jazz** | `#16181C` (vinyl sleeve dark) | `#ECE7DB` (matte cream) | `#D96B27` (burnt orange) | `#4F8A9C` (muted cyan) |
| **Warm Catalog** | `#F4ECDC` (aged cream) | `#241E19` (espresso ink) | `#B54B2A` (sienna) | `#D9A136` (mustard, dark ink) |

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Ultra-light matte paper grain (`≤ 4%` opacity), crisp double-rule frames, subtle halftone dots behind feature imagery, and fine diagonal hatch lines as decorative spacers.
- **Emblems & badges:** Simple typographic oval/circular seals, ribbon flags, or notched coupon borders constructed cleanly in CSS/SVG.
- **Imagery:** Warm, slightly desaturated photography with gentle contrast (`contrast(1.05) sepia(0.08)`—never heavy muddy brown filters). Frame photos with crisp thin borders and small centered italic plate captions below.

---

## 7. Component Adaptations

- **Navigation:** Classic **broadsheet header**—date/location micro-line at top, bold centered masthead/emblem, thin horizontal rule, concise single-row uppercase nav links separated by subtle middots (`·`) or vertical ticks.
- **Hero section approaches:**
  1. *Vintage poster cover:* Framed double-ruled band with huge tracked display title, crisp centered emblem/date line, rich spot-color feature block, and classic framed photo beside or below.
  2. *Catalog ledger split:* Bold typography + solid rectangular CTA on warm paper left; thick-framed archival photograph + numbered caption plate right.
- **Content presentation:** **Dotted-leader menu/list rows**, **ruled catalog cards** (`border: 1px solid #241E19`, zero blur shadow, small numbered corner header), and notched coupon/ticket highlights.
- **Buttons and controls:** Solid ink-filled rectangular or slightly rounded (`2px–4px`) buttons with crisp double-line inner inset or hard `3px 3px 0` offset shadow, tracked uppercase label, and tactile press feedback. Inputs use warm cream fills, sharp `1px`–`2px` espresso outlines, and uppercase labels.
- **Footer:** Monumental spot-color (deep forest, navy, or espresso) **archival colophon** with centered emblem repeat, catalog sitemap separated by rules, location/hours ledger, and classic copyright band.

---

## 8. Interaction & Motion

- **Physical metaphor:** A mechanical typewriter carriage, camera shutter, or weighted letterpress platen.
- **Timing & easing:** Crisp and grounded (`160ms–260ms`, `cubic-bezier(0.2, 0, 0, 1)`).
- **Signature interactions:**
  - Buttons press down onto their offset ink shadow cleanly (`translate(2px, 2px)`).
  - Catalog frames subtly shift border color or tint background to aged stock on hover.
  - Photo plates reveal slightly sharper contrast/saturation on hover (like lifting a faded sheet into light).
- **Reduced motion:** Instant crisp color and border state changes; zero movement.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Reduce outer double-rule padding on small screens (`< 640px`) so inner text keeps full comfortable width. Convert multi-column catalog grids cleanly into single-column ledger rows with shared hairline dividers.
- **Accessibility:**
  - Reserve ornate or weathered vintage display fonts strictly for large headings (`≥ 1.75rem`); keep body text, nav, and forms in clean crisp type.
  - Verify muted sepia/mustard accents keep `≥ 4.5:1` contrast against cream grounds.
  - Use semantic lists and tables for menu/ledger layouts.

---

## 10. Common Mistakes / Anti-Patterns

- **Era mashup soup:** Mixing 1950s chrome, 1980s glowing neon synthwave, and 1920s Art Deco borders on the same page.
- **Muddy readability:** Over-applying dark sepia filters, heavy grunge textures, and low-contrast brown-on-tan text.
- **Fake vintage:** Slapping a single "EST. 2025" badge onto a generic modern purple-gradient SaaS template.
- **Comic distress fonts:** Using chipped/scratched body fonts that break accessibility and look cheap.

---

## 11. Pairing Guidance

- **As primary:** Leads period mood, spot-color palette, and print framing; pairs well with **Editorial / Magazine** (long-form essays), **Collage / Scrapbook** (layered archival ephemera), or **Storybook / Illustrated** (warm nostalgic narrative).
- **As secondary:** Contributes spot-color restraint, double-rule dividers, or dotted-leader pricing rows to **Doodle / Hand-drawn** or **Editorial / Magazine** sites.
