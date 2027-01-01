# Example 03 — Children's Interactive Bedtime App ("Lantern & Oak")

**User Prompt:** *"Here's a moodboard of warm gouache picture books, rounded pebble buttons, and soft sage/butter colors. Design the site for our screen-time-friendly interactive bedtime audio story app for kids ages 4–8 and their parents."*

**Operating Mode:** User-provided visual references

---

## Step 1 — Project Brief Profile (9 Dimensions)
- **Purpose:** Help parents feel safe and delighted downloading the app; preview a gentle story chapter experience.
- **Audience:** Dual audience — parents evaluating trust/calmness *and* young kids peeking over their shoulder.
- **Industry / Context:** Family / children's digital storytelling. *Generic norm to avoid:* hyper-saturated primary rainbow chaos or sterile corporate SaaS blue.
- **Brand Personality:** Cozy, imaginative, gentle, trustworthy, warm, calming.
- **Content Type:** Illustrated world vignettes, short story chapter previews, calm audio sample player, parent reassurance notes.
- **Functional Needs:** Simple interactive audio preview button, clear App Store/parent info links, accessible readable copy for tired bedtime eyes.
- **Technical Constraints:** Mobile-first (parents browse on phones at night), crisp SVG/optimized raster scenes, zero distracting auto-play motion.
- **Existing References:** Warm gouache picture books + rounded pebble buttons + sage/butter color anchors (**hard user anchors—must be preserved**).
- **Desired UX:** Feels like opening a warm, quiet heirloom book right before lights-out.

## Step 2 — Candidate Styles Evaluated
- **`storybook-illustrated` (Hard match to references):** Directly captures gouache world-building, framed vignettes, and chapter pacing.
- **`organic-playful` (Hard match to references):** Directly captures the user's rounded pebble buttons and warm gentle tactility.
- **`doodle-hand-drawn` / `minimalist` (Filtered out):** Less faithful to the rich illustrated gouache moodboard.

## Steps 3–4 — Selected Direction & Compatibility Check
- **Primary Style:** [`storybook-illustrated`](../styles/storybook-illustrated/STYLE.md) (80%) — owns twilight/golden-hour narrative scenes, parchment plates, double-ruled frames, and literary serif headings.
- **Secondary Style:** [`organic-playful`](../styles/organic-playful/STYLE.md) (20%) — matrix rating: **`P` (Pairs well)**.
- **Explicit Seam:** `organic-playful` shapes the tactile pill/pebble buttons, soft rounded audio player controls, and arch/pebble vignette masks—while `storybook-illustrated` governs the world palette, typography, and calm chapter pacing.

## Step 5 — Reasoning
Mapping the user's moodboard anchors directly to `storybook-illustrated` + `organic-playful` respects every explicit reference without copying any copyrighted book art, while adding practical accessibility and night-time calm.

## Step 6 — Creative Thesis
> *A quiet twilight meadow painted in soft gouache—framed parchment story chapters, gentle lantern accents, and soft pebble buttons made for sleepy thumbs.*

## Step 7 — Project-Specific Design Instructions
- **Palette & Tokens:** Parchment `#FAF4E6`, sage hill `#8EA68B`, butter lantern `#F4DC82` (paired with deep ink `#26211B`—never white text!), twilight band `#1D2736` (candlelight cream text `#F5ECDA`), terracotta CTA `#B45B42` (verified contrast with cream).
- **Typography:** Display `Fraunces` (warm soft serif), body `Nunito Sans` / `DM Sans` (`1.0625rem`, `line-height: 1.65`) for effortless parent scanning.
- **Layout Blueprint:**
  1. Calm top ribbon header with tiny lantern SVG mark, 3 parent-friendly links, and soft pill `Listen` button.
  2. Opening book-cover hero: centered arched illustrated vignette inside open cream sky, serif headline, italic subtitle, tactile pill CTA.
  3. Three narrative chapter spreads alternating arched illustrations and clean parchment cards (*"Calm Voices"*, *"Gentle Pacing"*, *"No Ads, Ever"*).
  4. Embedded rounded pebble audio-sample bar with clear play/pause label.
  5. Twilight nightfall footer with parent trust details and privacy note.
- **Interaction & Motion:** Unhurried pop-up-book ease (`cubic-bezier(0.22, 1, 0.36, 1)`); gentle `scale(1.02)` hover on pebble buttons; zero flashing, zero parallax dizziness, static fallback for `prefers-reduced-motion`.
- **Responsive & Accessibility:** Comfortable `48×48px` tap targets; meaningful alt text for story scenes; all text sits on clean parchment plates or deep twilight scrims (`≥ 4.5:1`).
- **Anti-Generic Guardrails:** No hyper-saturated rainbow buttons, no flat corporate SaaS vectors mixed with gouache scenes, no confusing hidden UI puzzles.
