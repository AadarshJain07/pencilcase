# Experimental / Artistic

## 1. Identity & Point of View

Experimental / Artistic treats the browser as a **contemporary art gallery and kinetic canvas**. It intentionally breaks expected landing-page habits—not to be weird for its own sake, but because **one strong conceptual idea** drives the layout, typography, pacing, and interaction.

Visual identity pillars:
- **Concept over convention:** Start from an original visual metaphor (e.g., an archive cabinet, a light beam, a folded poster, a living index).
- **Curatorial bravery:** Use dramatic scale shifts, unexpected emptiness, and surprising rhythm.
- **Usable beneath the art:** Visitors should feel intrigued, never trapped or frustrated.

---

## 2. When to Use / When to Avoid

- **Use when:** Creating art exhibitions, cultural festivals, avant-garde portfolios, music/film releases, experimental agencies, or concept monographs where memorability matters most.
- **Avoid when:** Users need frictionless high-volume utility (banking, medical intake, dense SaaS admin, government forms).

---

## 3. Layout, Grid & Spatial Rhythm

- Break free from top-to-bottom stacked SaaS bands by choosing **one signature spatial rule** per project:
  - *Corner-pinned editorial:* Primary navigation/metadata anchored lightly to the 4 viewport corners, leaving the center open as a stage for changing art/chapters.
  - *Horizontal gallery ribbon:* Scrollable wide exhibition strip paired with calm vertical essay interludes.
  - *Extreme scale interplay:* Monumental edge-bleeding display typography weaving gracefully behind or beside tight architectural photography.
  - *Interactive index stage:* Full-screen text index where hovering each title dramatically shifts the visual backdrop/preview plate.
- Maintain **intentional negative space**—weird ideas need quiet room around them to read as confident art rather than chaos.

---

## 4. Typography

- **Primary voice:** Choose an unapologetically distinctive typeface—expressive variable sans/serif (`Syne`, `Fraunces`, `Instrument Serif`, `Bricolage Grotesque`, `Space Grotesk`) with bold experimentation:
  - Ultra-dramatic size contrast (`clamp(3.5rem, 13vw, 11rem)` display vs. `0.8125rem` crisp caption).
  - Controlled mixed styles inside a single headline (e.g., bold upright noun paired with delicate italic verb).
  - Occasional vertical edge captions (`writing-mode: vertical-rl`) strictly for decorative index labels or dates—never for body paragraphs.
- **Body copy:** Anchor artist statements and essays in clean, comfortable, readable measure (`52ch–65ch`, `line-height: 1.65`) so visitors actually read the concept.

---

## 5. Color & Surface System

Reject safe beige-and-indigo defaults. Pick **one surprising, curated pigment tension**:

| Direction | Ground | Ink | Conceptual Tension Accent |
| :--- | :--- | :--- | :--- |
| **Gallery Stark** | `#F6F5F1` (bone) | `#0E0E0D` | Vermilion `#D9381E` or Ultramarine `#1638D6` |
| **Deep Salon** | `#121013` (plum-black) | `#F0ECE6` | Acid Chartreuse `#C7EA46` or Dusty Rose `#D99694` |
| **Poster Split** | `#182940` (deep slate blue) | `#F4F1EA` | Ochre `#DF9F32` + Oxblood `#7A2029` |

Limit the palette to **2–3 committed hues** per chapter—bold conceptual clarity beats rainbow clutter.

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Clean stark grounds, occasional bold full-bleed color field shifts between works, subtle monochrome/duotone photographic treatments, or clean SVG geometric/kinetic structures tied directly to the concept.
- **Imagery:** Treat artworks and photos as **curated museum plates**—varying sizes, generous margins, sharp `0px` edges, subtle hover previews, and crisp catalog metadata (`No. 07 · 2026 · Mixed Media`).
- **Avoid random gimmicks:** Don't inject gratuitous spinning 3D shapes or rainbow mouse trails unless they literally express the project's concept.

---

## 7. Component Adaptations

- **Navigation:** Inventive yet clear—try **4-corner minimal framing** (wordmark top-left, index/menu top-right, scroll/chapter indicator bottom-left, contact/info bottom-right), a **vertical side rail**, or a clean **full-screen typographic index drawer**. Always keep links clearly labeled and clickable.
- **Hero section approaches:**
  1. *Kinetic poster:* Oversized multi-line typographic composition filling the viewport with an inset crisp image plate slicing through the center, plus minimal corner cues.
  2. *Interactive list stage:* Minimal left/center stacked index of works/chapters; hovering or focusing a title reveals its full-frame visual preview softly behind or beside it.
- **Content presentation:** Favor **open-air exhibition indices**, **asymmetric floating diptychs**, **full-bleed chapter color inversions**, and **crisp ruled catalog tables** over generic boxed card grids.
- **Buttons and controls:** Stark minimal text triggers with animated underline/bracket shifts (`[ Enter ]`, `View work ↗`), sharp rectangular solid-contrast pills/blocks, or simple circular index buttons (`←` / `→`). Inputs stay stark and minimal with clear hairline bottom rules.
- **Footer:** Monumental closing **exhibition wall**—inverted color plane, oversized closing word or contact email, crisp index credits, and a clean return-to-top anchor.

---

## 8. Interaction & Motion

- **Physical metaphor:** A gallery curtain, optical lens shift, or variable poster reacting gracefully to presence.
- **Timing & easing:** Confident, bespoke choreography (`cubic-bezier(0.16, 1, 0.3, 1)`, `350ms–750ms`).
- **Signature interactions:**
  - Hovering an index row **smoothly reveals its corresponding artwork plate** (opacity/clip-path wipe) while gently dimming sibling titles.
  - Variable font weight/width shifts or subtle italic slant response on key display titles (when supported).
  - Clean `clip-path` image reveals between chapter transitions—no forced scroll-jacking.
- **Reduced motion:** Replace wipes, zooms, and font morphs with calm crisp instant swaps and clean opacity feedback.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Corner-pinned desktop navigation simplifies gracefully into a clean top bar + bottom bar (or tidy drawer toggle) on mobile so corners never crowd the viewport. Horizontal gallery strips fall back to clean vertical stacks with varied image aspect ratios.
- **Accessibility:**
  - **Never trap users:** Avoid aggressive scroll-jacking, locked viewports, or hidden un-clickable links.
  - Keep `≥ 4.5:1` contrast for all essential text, essays, and navigation controls.
  - Maintain clear keyboard focus states and logical DOM reading order.
  - Avoid strobing flashes or high-speed motion.

---

## 10. Common Mistakes / Anti-Patterns

- **Unusable ego-art:** Hiding navigation, breaking back buttons, and making text unreadable in the name of "experimentation."
- **Derivative trend soup:** Blindly cloning generic glowing WebGL blobs or cursor distortion effects without a genuine concept.
- **No quiet moments:** Cramming oversized colliding text into every single pixel so nothing stands out.
- **Missing hierarchy:** Forgetting to give visitors a clear focal entry point and obvious next action.

---

## 11. Pairing Guidance

- **As primary:** Leads bold spatial concepts and inventive navigation; blends naturally with **Editorial / Magazine** (readable long-form structure), **Brutalist** (raw graphic edge), or **Dark / Atmospheric** (nocturnal projection-room drama).
- **As secondary:** Brings a single surprising hero composition, interactive index list, or dramatic color-inversion break into **Minimalist** or **Editorial / Magazine** sites.
