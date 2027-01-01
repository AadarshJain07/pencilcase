# Storybook / Illustrated

## 1. Identity & Point of View

Storybook / Illustrated invites visitors **inside a cohesive world**, not a brochure. Every scroll feels like turning the thick matte pages of an heirloom picture book—complete with chapters, framed vignettes, atmospheric horizons, warm literary typography, and a unified visual medium (gouache, woodcut, watercolor, or flat risograph-like illustration).

Visual identity pillars:
- **World coherence:** Every surface, button, border, and sky belongs to the *same* illustrated universe.
- **Narrative pacing:** Chapters unfold sequentially—setting the scene, introducing characters/ideas, and concluding gently.
- **Warm tactile richness:** Subtle paper texture, storybook borders, and painterly layered color harmonies.

---

## 2. When to Use / When to Avoid

- **Use when:** Creating interactive fiction, children's learning experiences, publishers/bookshops, cozy indie games, museum tours, cultural festivals, or craft brands anchored by a vivid story.
- **Avoid when:** Building fast utilitarian admin consoles, corporate compliance tools, or stark technical API docs.

---

## 3. Layout, Grid & Spatial Rhythm

- Organize pages into **narrative chapters** separated by illustrated horizon curves, botanical dividers, or subtle ornate medallions (`Chapter I`, `Chapter II`, `Epilogue`).
- Alternate between:
  - **Full-bleed scenic stages:** Layered foreground/midground/background composition spanning 100% width with a quiet narrative caption card resting cleanly in open sky or foreground space.
  - **Vignette spreads:** Warm parchment content column paired with an **arch-top, oval, or double-ruled framed illustration** (`border-radius: 999px 999px 12px 12px` for window arches).
  - **Illustrated map / timeline paths:** Curving SVG trails connecting story milestones vertically down the page.
- Maintain generous margins and comfortable text measure (`52ch–64ch`) so reading feels serene and magical.

---

## 4. Typography

- **Story & display headings:** Warm, timeless literary serif (`Libre Baskerville`, `Lora`, `EB Garamond`, `Cormorant`, or `Crimson Pro`) with expressive optical sizing and soft italic subheadings.
- **Body narrative:** Legible book serif (`Source Serif 4`, `Literata`, `Lora`) at `1.0625rem–1.1875rem`, `line-height: 1.7`.
- **UI controls / metadata:** Friendly humanist sans (`Cabin`, `Nunito Sans`, `Figtree`) in small caps or gentle tracking (`0.05em`) so buttons and menus remain instantly clear.
- Use **decorated drop caps**, small centered **chapter glyphs** (`✦`, `❦`, custom leaf/star SVG), and balanced centered epigraphs where appropriate.

---

## 5. Color & Surface System

**Take colours from the story's setting and time of day first** (ocean depths, snowy pine forest, desert dusk, sunlit orchard). Keep hues slightly **desaturated and earth-grounded** like gouache on paper:

| Option | World Surface | Primary Ink | Accent 1 | Accent 2 |
| :--- | :--- | :--- | :--- | :--- |
| **Twilight Lantern** | `#1B2430` (midnight indigo) | `#F6ECDA` (candlelight) | `#E6A94B` (amber) | `#6C91B8` (slate blue) |
| **Winter Pines** | `#EEF3F5` (frost white) | `#1B2B2E` (pine slate) | `#B84A39` (mitten red) | `#5A7D7C` (spruce) |
| **Deep Sea** | `#0F2A36` (abyss teal) | `#EBF3F5` (sea foam) | `#E59866` (coral) | `#6FA8B5` (shallows) |
| **Sunlit Meadow** | `#FAF4E6` (linen cream) | `#2A231E` (sepia ink) | `#4E6E58` (sage) | `#D4932A` (marigold) |

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Subtle watercolor/paper fiber grain overlay (≤ `4%` opacity), smooth layered landscape silhouettes (hills, arches, clouds, water ripples), and soft atmospheric gradients mimicking dusk or morning sky.
- **Frames & ornaments:** Double-hairline bookplate borders (`border: 1px solid #C9B89A; outline: 1px solid #C9B89A; outline-offset: 4px`), scalloped or arched photo/art frames, and tiny botanical corner flourishes used sparingly.
- **Illustrations & imagery:** Commit to **one unified art direction**—either painterly layered vector scenes, warm cut-paper illustrations, or softly graded photography. Never mix glossy 3D renders with ink sketches.

---

## 7. Component Adaptations

- **Navigation:** Ribbon-style or quiet top book-header with brand crest/emblem centered or left, concise chapter links, and minimal framing so it floats gently above the opening sky without blocking the scene.
- **Hero section approaches:**
  1. *Opening book cover:* Centered arched/ornate vignette frame holding the hero scene, delicate serif title above, italic subtitle below, and a single inviting bookmark CTA.
  2. *Layered panoramic stage:* Full-viewport painted landscape with atmospheric sky gradient, midground/foreground silhouettes, and clear serif headline positioned cleanly in the upper open sky.
- **Content presentation:** **Story cards styled like bookplates** (double-ruled warm plates, tiny chapter numeral at top, serif title, short vignette art), alternating **split image-and-story spreads**, and centered epigraph dividers.
- **Buttons and controls:** Warm rounded or subtle scalloped/pill buttons (`border-radius: 999px` or `6px`) styled like cloth ribbons or brass stamps—solid rich ink/sage/terracotta fills with crisp cream text, delicate inner inset border (`box-shadow: inset 0 0 0 1px rgba(255,255,255,0.28)`). Inputs use soft parchment fills with gentle sepia outlines.
- **Footer:** Closing **back-cover / nightfall band**—deep twilight or forest surface, small emblem/colophon, quiet chapter links, and a warm farewell line (*"The end — or the next beginning."*).

---

## 8. Interaction & Motion

- **Physical metaphor:** A paper pop-up book, lantern glow, and breeze through tall grass.
- **Timing & easing:** Warm, unhurried ease (`cubic-bezier(0.22, 1, 0.36, 1)`, `450ms–800ms`).
- **Signature interactions:**
  - Gentle multi-plane parallax between background sky, hills, and foreground illustration on scroll (subtle `translateY`, capped tightly so it never feels dizzying).
  - Soft warm lift and subtle inner-border shimmer on bookplate cards on hover.
  - Delicate slow drift on clouds or fireflies only when motion is allowed.
- **Reduced motion:** Lock all parallax/ambient layers cleanly in place; keep calm fade/color hover states.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Layered panoramic scenes should crop gracefully (`object-position: center bottom`) so foreground subjects stay visible on mobile. Arch frames widen slightly with balanced padding so text never squeezes into tiny strips.
- **Accessibility:**
  - Place readable text *only* on clean solid parchment plates or well-scrimmed sky zones (`≥ 4.5:1`).
  - Give meaningful narrative illustrations descriptive `alt` text; hide decorative clouds, vines, and corner ornaments with `aria-hidden="true"`.
  - Keep navigation landmarks, buttons, and focus outlines crisp and obvious.

---

## 10. Common Mistakes / Anti-Patterns

- **Mixed art-style soup:** Pairing random stock photos, flat SaaS corporate vectors, and glossy 3D emojis in the same "storybook."
- **Text over busy scenery:** Putting poetic light-serif body copy directly across detailed trees or characters.
- **Cloying clutter:** Covering every corner with vines, sparkles, and ribbons until readability collapses.
- **Mystery-meat UI:** Hiding essential nav/actions inside cryptic floating objects with no labels.

---

## 11. Pairing Guidance

- **As primary:** Leads world-building, color harmony, and narrative structure; blends harmoniously with **Editorial / Magazine** (for longer readable chapters), **Organic / Playful** (for cozy rounded warmth), or **Retro / Vintage** (for antique bookplate patina).
- **As secondary:** Adds subtle framed vignettes or chapter medallions to **Editorial / Magazine** features or indie creator pages.
