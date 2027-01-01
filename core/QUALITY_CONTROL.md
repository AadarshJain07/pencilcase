# Quality Control & Anti-Generic Review

One file combining Pencilcase's **generic-pattern smell test**, **13 diagnostic checks**, **review flow**, and **final checklist**.

> **Core rule:** Apply judgment, not dogma. Common patterns (rounded cards, centered heroes, gradients) are fine when they serve the chosen style and user task. Flag them only when they are unmotivated defaults or hurt clarity—and never flatten bold personality into safe minimalism.

---

## Quick Smell Test (AI Defaults to Question)

| Default Habit | Why It Reads Generic | Intentional Alternative |
| :--- | :--- | :--- |
| Centered eyebrow + headline + 2 pill buttons | Default landing template | Asymmetric split, poster lead, broadsheet cover, app shell |
| Purple/cyan glow blobs on `#0F172A` | Overused "AI startup" look | Subject-driven palette (mineral, chalkboard, crisp white, slate, matte obsidian) |
| Warm cream `#FAF7F2` + `Fraunces` / `DM Sans` on *everything* | Becoming the new AI default | Pick colours and type from the subject—not habit |
| Uniform 3-col identical rounded cards + icon circles | Flattens different content into boxes | Hairline index rows, varied column spans, tables, open prose |
| `fade-in + translateY(20px)` on every block | Feels scripted and slow | Confident stillness or 1–3 style-matched focal cues |
| Stock copy (*"Unlock"*, *"Seamless"*, *"Next-gen"*) | Signals template filler | Concrete, domain-authentic copy |

---

## 13 Diagnostic Checks

| # | Check | Flag When | Fine When |
| :-: | :--- | :--- | :--- |
| 1 | **Predictable layout** | Default template pasted regardless of brand | Quiet centered cover genuinely fits the brief |
| 2 | **Purposeless card grids** | Every list or metric wrapped in identical shadowed boxes | Contiguous grid walls (`brutalist`, `neo-futuristic`) or operational dashboard KPIs |
| 3 | **Unnecessary gradients** | Decorative neon blobs or rainbow buttons | Sky horizons (`storybook`), contrast scrims, subtle vignette |
| 4 | **Excessive rounding** | `rounded-2xl` everywhere on sharp styles (`swiss`, `brutalist`, `editorial`) | Sculptural softness in `organic-playful` |
| 5 | **Inconsistent typography** | Weak scale, 3+ random fonts, handwriting for body copy, missing `tabular-nums` | Mixed zine headings (`collage`) with clean readable prose |
| 6 | **Poor spacing hierarchy** | Identical gaps inside and outside groups, cramped edges | Deliberate dense schedules (`brutalist`, dashboards) with clear rhythm |
| 7 | **Purposeless decoration** | Floating corner squiggles, fake telemetry, unanchored icons | Cohesive world cues (margin arrows, registration ticks, tape) |
| 8 | **Inappropriate motion** | Bouncy springs on serene sites, blocking splash preloaders, missing reduced-motion | Subtle cues matched to the style's physical world |
| 9 | **Weak visual identity** | Swap test fails (changing the logo fits any random brand) | Never fine |
| 10 | **Repetitive sections** | 3+ consecutive bands with the exact same silhouette | Single uniform archive/catalog list |
| 11 | **Inconsistent style** | Flat Swiss hero followed by frosted-glass SaaS cards | Bounded Primary/Secondary blend with explicit seam |
| 12 | **Poor mobile layout** | Horizontal overflow, clipped titles, overlapping notes, `< 44px` tap targets | Clean reflow down to `~360px` |
| 13 | **Accessibility defects** | `< 4.5:1` contrast, placeholder-only labels, missing `:focus-visible`, clickable `<div>`, missing `aria-hidden` on decorative SVGs | Never fine |

---

## Review Flow (7 Steps)

1. Re-read the brief and chosen `styles/<slug>/STYLE.md`.
2. **Look at the rendered page, not just code.** If browser tools are available, capture and inspect **`360px` (mobile)** and **`1280px` (desktop)** screenshots before finishing. Pair visual review with `node scripts/check-page.mjs <file.html>`.
3. Identify defects using the 13 checks (`CRITICAL` = blocks a11y/mobile, `HIGH` = breaks style/template drift, `MEDIUM` = polish/pacing, `LOW` = optional tweak).
4. Explain *why* each finding weakens *this* site.
5. Suggest concrete fixes (exact CSS/layout changes, not *"make it pop"*).
6. Apply fixes when authorized—always noting 1–3 strong traits to **keep**.
7. Re-check contrast, `~360px` mobile width, keyboard focus, and `prefers-reduced-motion`.

---

## Quick Sign-Off Checklist

- [ ] **Swap test:** Replacing the logo would make the site feel wrong for another brand.
- [ ] Primary style (and optional bounded Secondary seam) stays consistent top to bottom.
- [ ] Section silhouettes vary; cards are used only where grouping helps.
- [ ] Body copy uses a readable font (`52–68ch` measure) with `tabular-nums` for data/prices.
- [ ] Contrast `≥ 4.5:1` for body and muted text (`≥ 3:1` large text/UI).
- [ ] Semantic HTML, visible form `<label>`s, clear `:focus-visible`, `≥ 44×44px` tap targets.
- [ ] Decorative SVGs have `aria-hidden="true"`; meaningful illustrations have `alt` / `<title>`.
- [ ] Zero horizontal overflow at `~360px`; `prefers-reduced-motion` respected.

Worked audits across contrasting styles: [../examples/qa-reviews/](../examples/qa-reviews/01-swiss-typographic-audit.md).
