# Example 05 — Underground Independent Music Festival ("NOISEFIELD 26")

**User Prompt:** *"Combine Brutalist and Experimental styles for our 3-day underground electronic and punk festival. It should feel like a raw poster taped to a concrete wall, but still let people easily check lineups and buy tickets."*

**Operating Mode:** Multiple style combinations (user-requested)

---

## Step 1 — Project Brief Profile (9 Dimensions)
- **Purpose:** Build hype, publish the 3-day artist lineup and stage times, and sell festival passes cleanly.
- **Audience:** Indie/electronic/punk music fans, local artists, festival-goers on mobile.
- **Industry / Context:** Live independent music & culture. *Generic norm to avoid:* glossy EDM gradient flyers with unreadable glowing 3D text.
- **Brand Personality:** Raw, confrontational, energetic, inventive, proudly DIY.
- **Content Type:** Monumental lineup names, stage schedule table, venue coordinates/info, ticket tiers.
- **Functional Needs:** Frictionless lineup browsing, unmistakable ticket-purchase button, readable mobile schedule (must work outdoors at night!).
- **Technical Constraints:** Fast mobile load, zero heavy WebGL blockers, clear contrast in bright daylight and dim clubs.
- **Existing References:** User explicitly requested **Brutalist + Experimental** combination.
- **Desired UX:** Electric first impression that immediately hands you a dead-simple lineup and ticket button.

## Step 2 — User Control & Compatibility Check
- User explicitly requested both `brutalist` and `experimental-artistic`.
- Per [COMBINATION_MATRIX.md](../intelligence/COMBINATION_MATRIX.md), `experimental-artistic` → `brutalist` is rated **`P` (Pairs well)**, while `brutalist` → `experimental-artistic` is unlisted/neutral—so we honor the user's request fully while assigning **Brutalist** as Primary for rock-solid usable grid/ticket clarity and **Experimental** as the bounded kinetic/exhibition layer.

## Steps 3–4 — Selected Direction
- **Primary Style:** [`brutalist`](../styles/brutalist/STYLE.md) (75%) — owns thick exposed `3px` black borders, sharp `0px` corners, hard offset ticket buttons, stark high-contrast palette, and raw schedule table.
- **Secondary Style:** [`experimental-artistic`](../styles/experimental-artistic/STYLE.md) (25%) — owns the interactive full-bleed lineup index preview and bold full-viewport day-by-day color inversions.
- **Explicit Seam:** `experimental-artistic` drives the **interactive artist-lineup hover stage** and **day-chapter color flips**; all navigation, schedule tables, and ticket checkout controls remain strictly blunt, ultra-clear `brutalist` blocks.

## Step 5 — Reasoning
This keeps the festival electric and gallery-memorable without sabotaging ticket sales or mobile schedule readability—directly preventing the common "artsy site that breaks usability" trap.

## Step 6 — Creative Thesis
> *A xeroxed concrete-wall poster electrified into a living stage index: razor-black borders, acid-lime highlights, monumental headliners, and an unmissable ticket stamp.*

## Step 7 — Project-Specific Design Instructions
- **Palette & Tokens:** Concrete `#EAE8E1`, ink `#000000`, stark white `#FFFFFF`, Day 1/CTA accent Acid Lime `#C2FF00` (strictly `#000000` ink!), Day 2 Signal Red `#FF2E00` (with `#000` or high-contrast `#FFF` verified).
- **Typography:** Display `Archivo Black` / `Syne` (`clamp(2.75rem, 11vw, 8.5rem)`, `line-height: 0.88`), schedule/body `Space Mono` / `JetBrains Mono` (`0.9375rem`–`1rem`, `tabular-nums`).
- **Layout Blueprint:**
  1. Thick-bordered top cell nav (`NOISEFIELD 26 | LINEUP | SCHEDULE | VENUE | [GET PASSES]`).
  2. Manifesto poster hero: edge-to-edge title, blunt dates/city line, giant hard-shadow `BUY 3-DAY PASS` block, static/pausable marquee strip.
  3. **Experimental lineup index:** Stacked giant artist list; hovering/focusing an artist reveals a monochrome duotone press photo beside the row (gracefully skipped on touch).
  4. **Brutalist schedule table:** Contiguous `2px`-ruled table split by Day 1 / Day 2 / Day 3 color-inverted bands.
  5. Inverted solid-black footer with venue map link and blunt FAQ.
- **Interaction & Motion:** Snappy `0ms–120ms` color inversions; tactile button shadow collapse (`translate(4px, 4px)`); ticker stops cleanly under `prefers-reduced-motion`.
- **Responsive & Accessibility:** Heavy grids stack cleanly with shared `2px` rules; zero horizontal scroll; strong `3px` cobalt focus outline; zero flashing/strobing animations.
- **Anti-Generic Guardrails:** Zero glossy purple EDM gradients, zero unreadable overlapping text, zero click-blocking decorative layers over ticket buttons.
