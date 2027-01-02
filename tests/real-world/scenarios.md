# Real-World Test Scenarios (8 Website Concepts)

Each scenario evaluates Pencilcase against all Phase 7 test objectives. Four scenarios include standalone HTML/CSS prototypes under [prototypes/](prototypes/).

---

## Summary Matrix

| # | Website Concept | Selected Direction | Matrix | Prototype | Key Finding |
| :-: | :--- | :--- | :-: | :--- | :--- |
| 1 | Personal portfolio | `swiss-typographic` + `minimalist` | `P` | [01-portfolio-swiss.html](prototypes/01-portfolio-swiss.html) | Pass — sharp index rows, `0px` radius, zero card bloat |
| 2 | Illustrated educational site | `storybook-illustrated` + `doodle-hand-drawn` | `C` | — | **Fixed:** Added explicit *Storybook + Doodle* seam rule |
| 3 | Vintage-inspired brand | `retro-vintage` (pure) | `—` | — | Pass — strong single-era discipline & dotted-leader specs |
| 4 | SaaS dashboard | `neo-futuristic` + `swiss-typographic` | `P` | [04-saas-dashboard-neo.html](prototypes/04-saas-dashboard-neo.html) | **Fixed:** Added App/Dashboard shell exception |
| 5 | Experimental creative studio | `experimental-artistic` + `brutalist` | `P` | — | **Fixed:** Synced bidirectional `P` in `brutalist/style.json` |
| 6 | Storytelling experience | `dark-atmospheric` + `editorial-magazine` | `P` | — | Pass — anti-halation ivory on obsidian, zero neon blobs |
| 7 | Magazine / editorial publication | `editorial-magazine` + `doodle-hand-drawn` | `P` | [07-magazine-editorial.html](prototypes/07-magazine-editorial.html) | Pass — drop cap, 4:5 plate, angled margin note |
| 8 | Local community platform | `organic-playful` + `collage-scrapbook` | `P` | [08-community-organic.html](prototypes/08-community-organic.html) | Pass — pill nav, arch card, taped bulletin stubs |

---

## Detailed Checks

### 1. Personal Portfolio — Maren Lind (`swiss-typographic` + `minimalist`)
- **Selection & identity:** Fits objective systems-design positioning; avoids generic dark hero + floating 3D shapes.
- **Implementation:** [01-portfolio-swiss.html](prototypes/01-portfolio-swiss.html) uses a 12-col CSS Grid, `1px` rules, `tabular-nums`, and crisp `120ms` row inversion.
- **Responsive / A11y / QC:** Collapses cleanly below `768px`, hides tertiary metadata column on mobile instead of squeezing, keeps `≥ 44px` tap targets, cobalt `:focus-visible`, and `prefers-reduced-motion`.

### 2. Illustrated Educational Website — "Pocket Botany" (`storybook-illustrated` + `doodle-hand-drawn`)
- **Selection & seam:** Painted chapter vignettes belong to `storybook-illustrated`; quiz arrows, checkmarks, and kid-friendly annotations belong to `doodle-hand-drawn`.
- **Gap surfaced:** Caution (`C`) pairing lacked a concrete seam recipe in `COMBINATION_MATRIX.md`—now documented explicitly.
- **A11y / QC:** Decorative SVGs marked `aria-hidden="true"`, prose kept in clean readable sans rather than handwriting.

### 3. Vintage-Inspired Brand — "Harbor Soapworks" (`retro-vintage`, pure single-style)
- **Selection & identity:** Deliberately uses *no* secondary style—proves Pencilcase does not force combinations when pure focus is stronger.
- **Component & QC fit:** Broadsheet masthead, double-rule frame, warm cream + olive + sienna palette, dotted-leader ingredient ledger. QC catches multi-era mashups and muddy sepia filters.

### 4. SaaS Dashboard — "RelayOps" (`neo-futuristic` + `swiss-typographic`)
- **Stress test result:** Exposed a real contradiction—landing-page rules ("avoid cards", "hero archetype") don't fit operational consoles.
- **Fix verified in code:** [04-saas-dashboard-neo.html](prototypes/04-saas-dashboard-neo.html) uses a real workspace shell (sidebar nav, topbar action, 4-cell hairline-divided KPI strip via `gap: 1px`, horizontally scrollable semantic data table with `tabular-nums`, and crisp `#93a3b3` muted contrast on `#13181e`).
- **Responsive / A11y:** Sidebar turns into a horizontally scrollable tab bar below `720px`; table wrapper scrolls safely without breaking page width.

### 5. Experimental Creative Studio — "SUB/FORM" (`experimental-artistic` + `brutalist`)
- **Stress test result:** Caught missing reverse link in `styles/brutalist/style.json`—now fixed to symmetric `P` in both directions.
- **Component & QC fit:** Interactive work-index stage paired with thick-bordered usable contact/nav blocks. QC guards against mystery-meat hidden navigation and strobing motion.

### 6. Storytelling Experience — "Night Train to Narvik" (`dark-atmospheric` + `editorial-magazine`)
- **Selection & identity:** Slow scroll chapters, full-bleed moody imagery with directional edge scrims, soft ivory `#ECE8E0` on obsidian `#0E0D0C`, refined serif pull quotes.
- **A11y / QC:** Zero `#0F172A` purple-blob clichés; muted captions verified above `4.5:1`; calm reduced-motion fallback.

### 7. Magazine / Editorial Publication — "Marginalia Quarterly" (`editorial-magazine` + `doodle-hand-drawn`)
- **Selection & identity:** Classic centered masthead, asymmetric 7/5 cover, highlighter swipe on one keyword, drop cap, angled oxblood editor note.
- **Implementation:** [07-magazine-editorial.html](prototypes/07-magazine-editorial.html) uses real CSS `::first-letter`, `aspect-ratio: 4 / 5` figure plate with external `figcaption`, and `aria-hidden="true"` wavy SVG divider.
- **Responsive / A11y:** Margin note straightens and drops cleanly below prose below `768px`.

### 8. Local Community Platform — "Greenblock" (`organic-playful` + `collage-scrapbook`)
- **Selection & identity:** Friendly floating pill nav, warm oat cream + sage arch + butter tag (dark ink!), taped bulletin-board stubs that straighten gently on hover.
- **Implementation:** [08-community-organic.html](prototypes/08-community-organic.html) keeps decorative tape `pointer-events: none` + `aria-hidden="true"`, bounds rotation with `overflow-x: clip`, and relaxes tilt to `-0.8deg` on mobile.
- **Distinctness check:** Visually unmistakable from Prototypes 01, 04, and 07 despite sharing zero external libraries.

---

## Compatibility Instructions Check

- Every prototype and scenario relies strictly on canonical `core/`, `intelligence/`, `styles/`, and `references/` files—zero IDE-specific syntax leaks into the core system.
- Adapter routing paths verified automatically by `node scripts/validate.mjs`.
