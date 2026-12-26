# Collage / Scrapbook

## 1. Identity & Point of View

Rooted in **DIY punk zines, travel scrapbooks, art-school moodboards, and cut-paper editorial posters**, Collage / Scrapbook celebrates physical juxtaposition. Photos look taped onto cardstock, headlines feel cut from newspapers, tickets and stamps mark key moments, and depth comes from *real layered paper*—not digital glow.

Visual identity pillars:
- **Curated chaos:** Overlapping elements follow deliberate composition and focal hierarchy.
- **Physical ephemera:** Masking tape, torn edges, paperclips, halftone clippings, rubber stamps, and Polaroids.
- **Mixed-media contrast:** Raw monochrome cutouts collide joyfully with warm color photos and typewriter notes.

---

## 2. When to Use / When to Avoid

- **Use when:** Designing music/film promos, cultural magazines, travel/community journals, creative portfolios, art collectives, or playful indie brands with rich photography and personality.
- **Avoid when:** Users expect calm distraction-free reading, ultra-strict enterprise authority, or mathematical Swiss precision.

---

## 3. Layout, Grid & Spatial Rhythm

- Anchor the page on an **underlying structural grid** (so it stays usable and intentional), then break edges selectively using **overlapping `z-index` layers** and subtle rotations (`-4deg` to `+4deg`).
- Build clusters like **physical pinboards**:
  - A large crisp-edged photo base layer (`z-index: 1`).
  - A tilted cream index card overlapping one corner with masking tape (`z-index: 2`).
  - A tiny circular stamp or sticker accent clipping the opposite edge (`z-index: 3`).
- Alternate dense scrapbook clusters with **quiet open paper breathing bands** so the eye can rest and reset between chapters.
- Ensure horizontal clipping is cleanly bounded (`overflow-x: clip` on section containers) so rotated cutouts never trigger broken page scrollbars.

---

## 4. Typography

- **Headline / cutout voice:** Punchy condensed sans, blocky slab, or playful editorial serif (`Anton`, `Syne`, `Fraunces`, `Archivo Black`) styled occasionally like **pasted paper label strips** (tight background highlight box behind individual lines or words).
- **Notes, labels & timestamps:** Classic typewriter/monospace (`Special Elite`, `Courier Prime`, `IBM Plex Mono`) for dates, catalog tags, and captions.
- **Primary readable text:** Keep any paragraph longer than 2–3 lines in a crisp, legible sans or serif (`Work Sans`, `DM Sans`, `Source Serif 4`) on an uncluttered flat paper scrap.

---

## 5. Color & Surface System

Build from **physical stationery, newsprint, and printed scraps**:

| Role | Default Palette | Notes |
| :--- | :--- | :--- |
| Background desk/board | `#EDE8DC` (warm kraft/paper) or `#1E1D1B` (dark cutting mat) | Provides contrast behind pasted white scraps |
| Pasted white scrap | `#FDFBF6` | Main readable content cards |
| Tinted scrap / note | `#F6E59A` (sticky yellow), `#DCE8E0` (sage slip), `#F2D5CF` (blush slip) | Always dark ink on top |
| Primary ink | `#171614` | Rich matte print black |
| Masking tape | `rgba(242, 234, 210, 0.78)` with subtle jagged edges | Decorative `pointer-events: none` |
| Cutout accents | Stamp Red `#C83228`, Sticker Cobalt `#1B4FD6`, Marker Yellow `#F2C900` | Sparing high-impact punctuation |

---

## 6. Surface Craft & Signature Details

- **Shadows:** Real paper sits very close to the desk—use **tight, crisp, low-spread shadows** (`0 2px 6px rgba(0,0,0,0.14)` or crisp offset `3px 3px 0 rgba(0,0,0,0.18)`), never huge cloudy `40px` blur shadows.
- **Paper edges:** Use subtle `clip-path: polygon(...)` for **torn paper strips** or notched **ticket-stub corners**, and thick white borders (`8px–12px` padding bottom `36px`) for Polaroid cutouts.
- **Backgrounds & textures:** Light matte paper grain, faint cutting-mat grid lines (`rgba(0,0,0,0.05)`), or subtle halftone dots behind feature clippings.
- **Imagery:** Mix color photography with high-contrast monochrome/halftone cutouts (`filter: grayscale(100%) contrast(1.25)`), thick white cutout outlines, and authentic captions written beneath.

---

## 7. Component Adaptations

- **Navigation:** Top bar styled like **clipped folder tabs or taped label strips** across a clean desk strip, keeping link count short (4–5 items) so usability stays rock-solid.
- **Hero section approaches:**
  1. *Pinboard cover:* Layered hero composition combining a bold paper-strip headline, one hero taped photograph, a rotated typewriter summary card, and a stamped circular CTA sticker.
  2. *Zine fold-out:* Asymmetric split—left side holds clean cutout headline + pitch + button on warm paper; right side displays a curated 3-piece overlapping photo/ticket stack.
- **Content presentation:** Alternate **Polaroid galleries**, **taped index cards**, **notched ticket-stub rows** (ideal for events/dates/pricing), and **clean ruled notebook lists** for dense information.
- **Buttons and controls:** Tactile **stamped rectangular labels**, **notched ticket buttons**, or **bold bordered stickers** (`border: 2px solid #171614`, crisp offset shadow) with unmistakable contrast and hover lift. Inputs look like clean blank index-card fields with typewriter placeholder text.
- **Footer:** Closing **back-of-album / stamped colophon**—kraft or dark cutting-mat surface, crisp pasted contact card, circular "handmade" SVG stamp, and cleanly aligned links.

---

## 8. Interaction & Motion

- **Physical metaphor:** Lifting, sliding, and flipping physical photos and cards on a wooden studio desk.
- **Timing & easing:** Crisp, tactile (`180ms–280ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
- **Signature interactions:**
  - Hovering a rotated Polaroid or card gently **straightens it** (`rotate(0deg)`), lifts it slightly (`translateY(-4px) scale(1.02)`), and raises its `z-index` so it comes to the front.
  - Stamp badges subtly press down (`scale(0.95)`) on click.
  - Tape strips remain static and translucent—never jittering.
- **Reduced motion:** Keep clean `z-index` highlight and color inversion on hover without rotation or scale movement.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** On narrow mobile viewports (`< 768px`), **reduce rotation angles** (`±1deg` max) and collapse overlapping stacks into a lightly staggered vertical sequence with generous spacing so text and buttons are never clipped or covered.
- **Accessibility:**
  - Give all decorative tape, torn edges, staples, and stamps `aria-hidden="true"` and `pointer-events: none` so they never hijack clicks.
  - Ensure core body copy sits on solid uncluttered paper scraps with `≥ 4.5:1` contrast.
  - Maintain clear logical DOM reading order regardless of visual overlap.

---

## 10. Common Mistakes / Anti-Patterns

- **Unreadable mess:** Stacking 5 tilted images, 4 fonts, and 3 bright patterns on top of body paragraphs.
- **Click-blocking layers:** Decorative SVG stickers or rotated pseudo-elements sitting over buttons or links (`pointer-events: none` forgotten).
- **Horizontal scrollbar chaos:** Unbounded rotated cutouts pushing the mobile viewport wider than `100vw`.
- **Generic digital shadows:** Heavy blurred `box-shadow` clouds that ruin the flat crisp cut-paper illusion.

---

## 11. Pairing Guidance

- **As primary:** Leads layered zine depth and mixed media; pairs smoothly with **Doodle / Hand-drawn** (handwritten notes and arrows), **Brutalist** (raw punk poster typography), **Retro / Vintage** (archival halftone prints), or **Organic / Playful** (cheerful tactile warmth).
- **As secondary:** Brings selective taped Polaroids or cutout stamp accents into **Editorial / Magazine** portfolios.
