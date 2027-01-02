# Phase 7 — Real-World Testing Report

This directory tests Pencilcase end-to-end against **8 distinct website concepts**, backed by **4 standalone HTML/CSS prototypes** proving the system generates genuinely different structures—not the same template with swapped colors.

---

## Test Artifacts

- **[scenarios.md](scenarios.md)** — Full evaluation matrix across all 8 required concepts (style selection, distinctness, combinations, component guidance, responsive, accessibility, QC effectiveness, compatibility).
- **Working HTML/CSS Prototypes** (zero external dependencies, responsive down to `360px`, semantic HTML, `:focus-visible`, `prefers-reduced-motion`):
  1. [01-portfolio-swiss.html](prototypes/01-portfolio-swiss.html) — Personal portfolio (`swiss-typographic` + `minimalist`)
  2. [04-saas-dashboard-neo.html](prototypes/04-saas-dashboard-neo.html) — Operational SaaS dashboard (`neo-futuristic` + `swiss-typographic`)
  3. [07-magazine-editorial.html](prototypes/07-magazine-editorial.html) — Magazine / editorial publication (`editorial-magazine` + `doodle-hand-drawn`)
  4. [08-community-organic.html](prototypes/08-community-organic.html) — Local community platform (`organic-playful` + `collage-scrapbook`)

---

## Failures & Contradictions Found (and Fixed)

1. **Gap — Marketing-site bias against operational SaaS dashboards (Scenario 4)**
   - *Problem:* `references/components/heroes.md`, `cards-and-layouts.md`, and `SELECTION_FRAMEWORK.md` assumed scrolling marketing/content pages ("omit cards", "use an asymmetric hero"). Applying those rules literally to an ops dashboard contradicts real product UX.
   - *Fix applied:* Added explicit **App & Dashboard exception** guidance to [../../intelligence/SELECTION_FRAMEWORK.md](../../intelligence/SELECTION_FRAMEWORK.md) and an **Operational Dashboards & App UIs** section to [../../references/components/cards-and-layouts.md](../../references/components/cards-and-layouts.md). Verified directly in [04-saas-dashboard-neo.html](prototypes/04-saas-dashboard-neo.html).

2. **Contradiction — Directional asymmetry for `brutalist` ↔ `experimental-artistic` (Scenario 5)**
   - *Problem:* `experimental-artistic/style.json` listed `brutalist` as `pairs_well_with`, while `brutalist/style.json` omitted `experimental-artistic` (showing `·` instead of `P` in the matrix).
   - *Fix applied:* Added `experimental-artistic` to [../../styles/brutalist/style.json](../../styles/brutalist/style.json) `pairs_well_with` and synced [../../intelligence/COMBINATION_MATRIX.md](../../intelligence/COMBINATION_MATRIX.md) (`P` in both directions).

3. **Underspecified seam — `storybook-illustrated` + `doodle-hand-drawn` Caution pair (Scenario 2)**
   - *Problem:* Educational picture-book sites naturally want illustrated scenes *plus* playful margin callouts, but `COMBINATION_MATRIX.md` only had a generic Caution example for Swiss + Collage.
   - *Fix applied:* Added a concrete *Storybook + Doodle* boundary seam rule directly to [../../intelligence/COMBINATION_MATRIX.md](../../intelligence/COMBINATION_MATRIX.md).

---

## Remaining Honest Limitations

- **No automated rendered-browser or WCAG contrast checker.** `scripts/validate.mjs` verifies schemas, 144/144 matrix parity, adapter integrity, and Markdown links—it cannot visually inspect generated CSS/HTML in a headless browser or compute live color contrast ratios automatically.
- **All 12 styles remain `draft`.** Real-world multi-agent testing inside each third-party IDE (Claude Code, Cursor, Windsurf, Copilot, Cline) is still recommended before tagging `stable` / `v1.0.0`.
- **Manual adapter installation.** No automated CLI installer or Marketplace package is bundled.
- **Rich interactive media assets.** Prototypes use clean typographic/CSS placeholders for photographs and painted scenes; real illustration/photography art direction still depends on the project's actual assets.

---

## Verdict on Product Direction

No fundamental product-direction change is needed. Keeping Pencilcase as a **zero-dependency, platform-independent, progressive-disclosure design intelligence system** held up across all 8 concepts—including the tough operational SaaS dashboard stress test once the App/Dashboard guidance was added.
