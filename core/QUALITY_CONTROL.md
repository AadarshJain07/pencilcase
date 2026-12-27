# Design Quality Control Framework

Quality control in Pencilcase exists to **sharpen creative intent and catch generic shortcuts**—not to force every website into one house style. A brutalist festival poster, a Swiss archive, and a warm storybook app should all pass quality control while looking completely different.

---

## Core Judgment Principles

1. **Context beats dogma.** Never flag a pattern simply because it is common. Rounded cards, centered heroes, gradients, or simple navbars are valid *when they serve the chosen style and user task*. Flag them only when they are **unmotivated defaults** or contradict the creative direction.
2. **Preserve distinctiveness.** Do not sand down a bold style (e.g., Brutalist thick borders, Doodle tilt, Collage overlap) into safe minimalist blandness. Fix execution defects—contrast, clipping, focus, hierarchy—without erasing personality.
3. **Evidence over vibes.** Every finding must point to a concrete element or CSS/layout pattern, explain *why* it weakens this specific interface, and propose a practical fix.
4. **Authorize before sweeping redesigns.** During a review, report findings clearly first. Apply code edits only when asked or already authorized by the task.

---

## The 13 Diagnostic Checks

| # | Check | What to Look For | When It's Actually Fine |
| :-: | :--- | :--- | :--- |
| 1 | **Predictable template layouts** | Centered eyebrow + headline + subtitle + 2 pill buttons + generic feature row pasted regardless of brand | A simple, centered cover genuinely serves the content (e.g., a quiet literary cover or single-purpose utility) |
| 2 | **Repeated card grids without purpose** | Wrapping every list, metric, or paragraph in identical bordered/shadowed boxes | Contiguous grid walls (`brutalist`, `neo-futuristic`) or genuine collections of visually distinct items |
| 3 | **Unnecessary gradients** | Default purple/indigo/cyan glowing blobs or rainbow buttons slapped onto flat or print-inspired styles | Atmospheric sky horizons (`storybook-illustrated`), subtle directional photo scrims for contrast, or gentle vignette depth (`dark-atmospheric`) |
| 4 | **Excessive rounded containers** | Everything set to `24px–999px` radius on sharp styles (`swiss`, `editorial`, `brutalist`, `retro`, `neo-futuristic`) | Intentional sculptural softness in `organic-playful` or soft pill buttons paired with grounded ink |
| 5 | **Inconsistent typography** | Unclear display/body hierarchy, 3+ unrelated fonts, messy handwriting used for long body copy, missing `tabular-nums` in tables | Intentional mixed-media zine pairing (`collage-scrapbook`) where long reading blocks still stay clean |
| 6 | **Poor spacing hierarchy** | Cramped sections, identical gaps inside and outside groups (breaking proximity), tiny margins on desktop | Deliberate high-density poster/schedule blocks (`brutalist`) that still preserve clear internal rhythm |
| 7 | **Decorative elements without purpose** | Random floating squiggles, glowing orbs, fake telemetry numbers, or unanchored icons competing with text | Cohesive world-building cues (margin arrows in `doodle`, registration ticks in `neo-futuristic`, masking tape in `collage`) |
| 8 | **Inappropriate animations** | Bouncy springs on serene `minimalist` sites, `fade-in + translateY` on every paragraph, slow splash preloaders, missing `prefers-reduced-motion` | Subtle motion matched to the style's physical metaphor (e.g., crisp snap in `brutalist`, gentle lift in `organic-playful`) |
| 9 | **Weak visual identity** | Swap test fails: replacing the logo makes the site indistinguishable from any random competitor | Never fine—every site needs committed structural, typographic, or tonal specificity |
| 10 | **Repetitive section structures** | Three or more consecutive bands sharing the exact same layout silhouette and alignment | Deliberate repeating archive/catalog entries inside a single index section |
| 11 | **Inconsistent style application** | Mixing incompatible radii, shadows, borders, or colors mid-page (e.g., flat Swiss hero followed by frosted-glass SaaS cards) | Intentional Primary/Secondary combination with a clearly bounded seam (see [../intelligence/COMBINATION_MATRIX.md](../intelligence/COMBINATION_MATRIX.md)) |
| 12 | **Poor mobile layouts** | Horizontal overflow, clipped headlines, floating margin notes overlapping text, tiny `< 44px` tap targets, squeezed multi-column grids | Compact vertical rhythm that keeps desktop character while reflowing cleanly at `~360px` |
| 13 | **Accessibility issues** | `< 4.5:1` body/muted text contrast, placeholder-only labels, missing `:focus-visible`, non-semantic clickable `<div>`, missing `aria-hidden` on decorative SVGs, missing `prefers-reduced-motion` | Never fine—accessibility is always mandatory |

---

## Severity Levels

- **`CRITICAL`** — Blocks usability, accessibility, or mobile readability (contrast failure, horizontal overflow, broken keyboard focus, click-blocking overlays). Fix first.
- **`HIGH`** — Breaks the chosen visual style or screams generic template (wrong hero/card system, clashing style mid-page, unreadable body font).
- **`MEDIUM`** — Weakens polish or pacing (flat spacing rhythm, repetitive section silhouettes, uncalibrated motion timing).
- **`LOW`** — Optional refinement (micro-alignment, caption tone, tighter copy measure).

---

## The 7-Step Validation Process

1. **Review the visual direction** — Re-read the project brief, active operating mode, and chosen Primary (+ optional Secondary) `styles/<slug>/STYLE.md`. Never audit blindly without knowing what the site *wants* to be.
2. **Inspect the implementation** — Examine markup, CSS tokens, typography, layout structure, responsive rules, interactive states, media/SVG hygiene, and motion rules.
3. **Identify weak design decisions** — Scan systematically across the 13 diagnostic checks and [QA_CHECKLIST.md](QA_CHECKLIST.md).
4. **Explain why they weaken the interface** — For each issue, state its severity, exact location, and *why* it hurts clarity, craft, or coherence *for this specific style*.
5. **Suggest concrete improvements** — Give actionable, style-faithful fixes (exact token/layout/CSS changes), not vague advice like *"make it pop."*
6. **Apply corrections when authorised** — Make targeted edits preserving working functionality and user preferences.
7. **Review the result again** — Re-check the modified areas for regressions (contrast, mobile collapse, keyboard focus, style coherence) before signing off.

---

## Audit Report Template

```markdown
## Design QA Review — [Project Name]
**Style Direction:** `[primary]` (+ `[secondary]`, seam: ...)
**Summary:** [1–2 lines: what already works well + top priority]

### Findings
1. **[SEVERITY] [Check Name]** — `file / section`
   - *Issue:* ...
   - *Why it weakens the interface:* ...
   - *Concrete fix:* ...

### What to Keep
- [Note 1–3 strong style-faithful decisions that must NOT be flattened]

### Re-Check Status
- [ ] Critical & High findings resolved
- [ ] Contrast, mobile (~360px), keyboard focus, and `prefers-reduced-motion` verified
- [ ] Swap test passes (site still feels distinct to its brief)
```

For worked examples across contrasting styles, see [../examples/qa-reviews/](../examples/qa-reviews/01-swiss-typographic-audit.md).
