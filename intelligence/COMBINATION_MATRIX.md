# Style Combination Matrix & Blending Rules

Combining two visual styles is a powerful way to create an original identity—**when one style leads and the other plays a bounded, purposeful role**. Mixing styles purely for decoration produces incoherent "style soup."

---

## Core Coherence Rules

1. **Hierarchy First (70–85% / 15–30%):** Never split a site 50/50. The **Primary** style owns layout, grid logic, core typography, and base surface/ink palette. The **Secondary** style owns clearly scoped accents, textures, callouts, annotations, or micro-interactions.
2. **State the Seam Explicitly:** Write one sentence naming *where* the secondary style lives (e.g., *"Secondary `doodle-hand-drawn` appears only as margin notes, circled headline words, and hand-drawn SVG dividers"*).
3. **One Voice for Readability:** Body copy, primary navigation labels, and form controls always follow the cleaner, higher-legibility partner.
4. **Never Stack Heavy Textures:** Pick at most one tactile surface layer (paper grain OR dot grid OR halftone OR subtle scanline).
5. **No Decoration for Its Own Sake:** If removing the secondary style doesn't weaken the project's concept or emotional fit, keep the site pure single-style.

---

## 12×12 Directional Compatibility Matrix

Read **Row (Primary Style)** → **Column (Secondary Style)**. Values are derived directly from each module's `styles/<slug>/style.json` manifest:

- **`P`** = **Pairs well** (`pairs_well_with`) — natural synergy with minimal friction
- **`C`** = **Caution** (`use_caution_with`) — workable only with tight seam boundaries
- **`A`** = **Avoid** (`avoid_with`) — conflicting visual/structural principles
- **`—`** = Same style (pure single-style)
- **`·`** = Unlisted / neutral pair (apply coherence rules carefully)

| Primary ↓ / Secondary → | doo | edi | ret | bru | sto | org | swi | exp | min | dar | neo | col |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **`doodle-hand-drawn` (doo)** | — | P | C | P | C | P | C | · | C | A | A | P |
| **`editorial-magazine` (edi)** | P | — | P | C | · | C | P | · | P | C | A | C |
| **`retro-vintage` (ret)** | C | P | — | C | P | C | C | · | A | · | A | P |
| **`brutalist` (bru)** | P | C | C | — | A | A | P | P | A | C | C | P |
| **`storybook-illustrated` (sto)** | C | P | P | A | — | P | A | · | A | C | A | C |
| **`organic-playful` (org)** | P | C | C | A | P | — | A | · | C | A | A | P |
| **`swiss-typographic` (swi)** | C | P | C | P | A | A | — | · | P | C | C | A |
| **`experimental-artistic` (exp)** | A | P | A | P | A | A | C | — | C | P | C | C |
| **`minimalist` (min)** | C | P | C | A | A | C | P | · | — | P | C | A |
| **`dark-atmospheric` (dar)** | A | P | · | C | C | A | C | · | P | — | P | A |
| **`neo-futuristic` (neo)** | A | A | A | C | A | A | P | C | P | P | — | A |
| **`collage-scrapbook` (col)** | P | C | P | P | C | P | A | C | A | · | A | — |

> **Note on directional pairs:** A pair marked **`P`** in one direction and **`·`** in the reverse (e.g., `experimental-artistic` → `brutalist` is `P`, while `brutalist` → `experimental-artistic` is `·`) means the combination is proven when the **`P`**-listed style leads.

---

## Illustrative Combination Examples *(Examples, Not Fixed Presets)*

These examples demonstrate how to define **clean seams** between compatible styles. Adapt them freely to any project—or invent entirely new pairings that respect the coherence rules.

### 1. Editorial + Doodle
- **Primary:** `editorial-magazine` (masthead, serif/sans hierarchy, long-form reading columns, pacing)
- **Secondary:** `doodle-hand-drawn` (circled display keywords, margin annotations with curved SVG arrows, hand-inked section dividers)
- **Why it works:** Both share a warm paper-and-ink world; the doodles humanize refined essays without breaking reading flow.

### 2. Retro + Collage
- **Primary:** `retro-vintage` (era-grounded ink palette, double-rule frames, catalog/menu typography)
- **Secondary:** `collage-scrapbook` (taped Polaroid clusters, notched ticket stubs, rubber-stamp badges)
- **Why it works:** Shared archival print metaphor; collage adds kinetic physical layering on top of disciplined vintage structure.

### 3. Storybook + Organic
- **Primary:** `storybook-illustrated` (layered narrative scenes, warm parchment plates, literary chapter headings)
- **Secondary:** `organic-playful` (pill controls, sculptural arch/pebble masks, warm buoyant hover states)
- **Why it works:** Shared warmth, rounded tactility, and earth-grounded pigment palettes feel unified and inviting.

### 4. Swiss + Minimalist
- **Primary:** `swiss-typographic` (12-column mathematical grid, flush-left grotesk clarity, tabular numerals, hairline rules)
- **Secondary:** `minimalist` (expansive vertical whitespace, quiet monochrome restraint, single-focal-point pacing)
- **Why it works:** Minimalism dials back Swiss poster loudness into calm architectural authority.

### 5. Brutalist + Experimental
- **Primary:** `brutalist` (thick exposed borders, raw high contrast, unapologetic scale, zero-radius blocks)
- **Secondary:** `experimental-artistic` (interactive text-index stage, corner-pinned navigation anchors, bold chapter color inversions)
- **Why it works:** Experimental framing elevates raw brutalist honesty into memorable contemporary exhibition energy—always keeping controls clearly operable.

---

## When a User Requests a "Caution" or "Avoid" Pairing

Never silently ignore the user's request. Follow the [User Control policy](USER_MODES.md):
1. Honor the user's intent to explore the pairing.
2. Briefly note the specific visual tension (e.g., *"Swiss rigor and Collage overlap pull in opposite directions"*).
3. Propose a **strict boundary seam** that keeps it coherent and readable:
   - *Swiss + Collage:* Keep navigation, specs, and typography strictly Swiss; confine Collage cutouts to the hero gallery band.
   - *Storybook + Doodle:* Keep painted scenes uninterrupted inside framed vignettes; confine Doodle arrows, checkmarks, and quiz annotations to clean cream/parchment margins or sidebars outside the artwork.
