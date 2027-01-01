# Doodle / Hand-drawn

## 1. Identity & Point of View

This style feels like opening a **brilliant creator's open sketchbook**: honest ink lines, spontaneous margin notes, circled ideas, hand-drawn arrows pointing to what matters, and tactile paper warmth. It celebrates human imperfection as the direct antidote to sterile, machine-polished SaaS templates.

Visual identity pillars:
- **Intentional imperfection:** Slight wobble, organic line weight variation, and subtle tilt replace rigid sterile rectangles.
- **Annotations as storytelling:** Sketched arrows, underlines, stars, and sticky callouts guide the eye *and* carry voice.
- **Readable backbone:** Playful outside, effortlessly clear inside.

---

## 2. When to Use / When to Avoid

- **Use when:** Building creative education platforms, indie apps, journaling/notes tools, artisan shops, workshops, personal gardens, or approachable community projects.
- **Avoid when:** Users demand cold institutional authority (enterprise finance, legal, medical diagnostics) or sleek dark cyber-precision.

---

## 3. Layout, Grid & Spatial Rhythm

- Compose sections like **annotated sketchbook pages** rather than sterile stacked rectangles.
- Use generous outer paper margins (`clamp(20px, 5vw, 64px)`) so margin notes, side doodles, and curved pointer arrows have room to breathe.
- Break rectangular monotony with:
  - Asymmetric **organic border-radius** (`border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px` or clean hand-drawn SVG frames).
  - Subtle **tilted notes** (`transform: rotate(-1.5deg)` or `rotate(1deg)`), always alternating angles naturally.
  - **Freehand horizontal dividers** (custom inline SVG wavy/inked lines) instead of sterile `1px solid #e5e5e5`.
- Keep one clear focal point per band so playful elements guide attention rather than competing with it.

---

## 4. Typography

- **Display / headings:** Expressive marker, brush, or hand-lettered display font (`Caveat Brush`, `Patrick Hand`, `Fredoka`, `Architects Daughter`, or `Shantell Sans`) paired with confident sizing (`clamp(2.25rem, 6vw, 4.75rem)`).
- **Body copy:** Always use a **clean, readable sans or serif** (`Atkinson Hyperlegible`, `Karla`, `Cabin`, or `Lora`) at `1.0625rem` with `line-height: 1.65`. Never set paragraphs in messy handwriting!
- **Margin notes & annotations:** Small handwritten font (`Caveat`, `Kalam`, `Reenie Beanie`) at `1rem–1.15rem`, angled slightly (`-3deg` to `3deg`) beside photos, prices, or headlines with a tiny curved SVG arrow linking to the target.

---

## 5. Color & Surface System

**Take colours from the subject first** (e.g., chalkboard green for a classroom, blueprint cyan for an engineering notebook, kraft brown for a workshop). The four options below are starting directions—not defaults:

| Option | Ground | Ink / Stroke | Primary Accent | Wash / Highlight |
| :--- | :--- | :--- | :--- | :--- |
| **Chalkboard** | `#20332C` (deep slate green) | `#F4F2EA` (chalk white) | `#F2C94C` (chalk yellow) | `#3A5449` |
| **Blueprint** | `#163A5F` (drafting blue) | `#F2F6FA` (white ink) | `#FF9F43` (amber pencil) | `#23507E` |
| **Graph Sheet** | `#F7FAFC` (cool crisp white) | `#1B2430` (ballpoint ink) | `#2B5CD9` (blue bic) | `#D8ECFF` |
| **Warm Sketchbook** | `#FFFDF6` (paper cream) | `#1E1E1C` (graphite) | `#D94E3B` (red pen) | `#FFF185` (verify dark ink) |

Use highlighter colors as **offset swipes under key words** (via `background: linear-gradient(transparent 55%, ... 55%)` or SVG brush highlight) rather than heavy full-page color blocks.

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Warm matte paper with optional **faint dot-grid** (`radial-gradient(#d5d0c3 1px, transparent 1px)` at `20px–24px` spacing) or subtle ruled notebook lines. Keep contrast ultra-gentle (`≤ 12%`) so text pops effortlessly.
- **Hand-drawn SVG primitives:** Build reusable lightweight inline SVGs for:
  - Wobbly rounded frames & underlined emphasis swashes.
  - Circled keywords and scribbled stars/sparks.
  - Curved arrows pointing from margin captions to key UI moments.
  - Custom hand-inked icons matching a uniform stroke weight (`2px–2.5px`, `stroke-linecap: round`, `stroke-linejoin: round`).
- **Imagery:** Crop photos inside slightly imperfect **taped Polaroid or sketchbook-corner frames** with tiny translucent masking-tape strips at top corners and handwritten captions underneath.

---

## 7. Component Adaptations

- **Navigation:** Relaxed sketchbook header—hand-inked wordmark/doodle logo left, friendly concise links with a **hand-drawn SVG squiggle underline** on the active/hovered link, and a tactile ink-outlined CTA button on the right.
- **Hero section approaches:**
  1. *Annotated idea board:* Expressive headline with one circled or highlighter-swiped keyword, clean short pitch, inked CTA button with a sketched arrow pointing at it (*"start here!"*), paired beside a taped photo/illustration cluster.
  2. *Open sketchbook spread:* Two-page layout divided by a subtle center crease shadow—story text on left, custom doodle diagram/visual notes on right.
- **Content presentation:** Alternate **index-card stacks**, **sticky-note callouts**, **taped photo strips**, and **hand-checked bullet lists** (custom SVG ink checkmarks). Avoid uniform corporate SaaS card grids.
- **Buttons and controls:** Ink-bordered buttons (`border: 2.5px solid #1E1E1C`) using organic uneven `border-radius`, **solid offset ink shadow** (`box-shadow: 3px 3px 0 #1E1E1C`), and tactile press-down behavior. Inputs look like clean ruled notebook boxes or underlined fill-in-the-blank lines.
- **Footer:** Hand-drawn wavy top divider, playful sign-off doodle (*"thanks for flipping by!"*), clean readable links, and subtle sketchbook colophon.

---

## 8. Interaction & Motion

- **Physical metaphor:** Pencils sketching on paper, flipping sticky notes, gentle stop-motion flipbook charm.
- **Timing & easing:** Crisp and lightly buoyant (`160ms–300ms`, `cubic-bezier(0.34, 1.56, 0.64, 1)` for subtle playful pops; linear/ease-out for SVG stroke draws).
- **Signature interactions:**
  - SVG underline/circle *draws itself* (`stroke-dashoffset`) on hover or initial section entrance.
  - Ink buttons shift down-right slightly (`translate(2px, 2px)`) snapping onto their solid ink shadow on press.
  - Taped photos straighten gently (`rotate(0deg)`) when hovered.
- **Reduced motion:** Disable wobble/rotation transitions and show drawn SVG strokes instantly in their completed state.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Margin annotations and floating arrows that sit in wide desktop margins must tuck neatly inline above or below their element on mobile (`< 768px`)—never clip off the viewport or overlap body copy.
- **Accessibility:**
  - Add `aria-hidden="true"` and `focusable="false"` to all decorative doodle SVGs.
  - Keep every paragraph and form label in crisp, legible non-script typography.
  - Ensure red/blue pen annotation inks meet `≥ 4.5:1` contrast against warm cream paper.

---

## 10. Common Mistakes / Anti-Patterns

- **Unreadable handwriting overload:** Setting paragraphs, buttons, nav links, and form errors in thin cursive or sloppy marker fonts.
- **Fake "doodle":** Using a generic sterile layout and slapping 3 stock clip-art squiggles in the background.
- **Over-decoration clutter:** Letting arrows, sparkles, and sticky notes shout over the actual message and CTA.
- **Harsh neon markers:** Using `#FFFF00` pure digital yellow or vibrating bright reds instead of warm, grounded stationery hues.

---

## 11. Pairing Guidance

- **As primary:** Pairs naturally with **Editorial / Magazine** (for refined long-form essays with margin doodles), **Organic / Playful** (for soft joyful warmth), or **Collage / Scrapbook** (for layered taped ephemera).
- **As secondary:** Adds memorable human warmth via circled words, sketched underlines, and subtle margin notes inside **Editorial / Magazine**, **Minimalist**, or **Brutalist** zine layouts.
