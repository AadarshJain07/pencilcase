# QA Test Walkthrough 01 — Swiss / International Typographic

**Test Subject:** A draft architecture research archive intended to follow `swiss-typographic` (+ `minimalist` spacing).

**Summary:** The color restraint and clean neo-grotesk font choice are strong, but lingering template habits (centered hero, rounded cards, dim metadata grey) soften the crisp modernist identity.

---

### Findings

1. **`CRITICAL` — Accessibility issues** (`index.html / .meta-date`)
   - *Issue:* Project years and locations use `#9A9A95` on `#F7F7F5` paper (~`2.6:1` contrast).
   - *Why it weakens the interface:* Fails WCAG AA and makes essential index metadata hard to read on bright displays.
   - *Concrete fix:* Darken muted ink token to `#52524E` (`≥ 6.8:1` contrast) while keeping typographic hierarchy via smaller size (`0.75rem`) and uppercase tracking.

2. **`HIGH` — Predictable template layout & Excessive rounded containers** (`hero` + `projects` section)
   - *Issue:* Hero title is centered above two `rounded-full` buttons, and projects sit inside `rounded-xl shadow-md` cards.
   - *Why it weakens the interface:* Contradicts Swiss asymmetric grid tension and flat matte craft—reads like a generic SaaS template wearing Helvetica.
   - *Concrete fix:* Flush-left the hero across columns 1–8 with metadata in columns 9–12, switch radii globally to `0px`, drop shadows, and render projects as hairline-ruled index rows (`1px solid #D4D4CE`) with `tabular-nums`.

3. **`MEDIUM` — Inappropriate animations** (`main.css / .section-reveal`)
   - *Issue:* Every section animates in with `opacity: 0; translateY(24px)` over `700ms`.
   - *Why it weakens the interface:* Slow floaty entrances feel sluggish and oppose Swiss mechanical immediacy.
   - *Concrete fix:* Show sections immediately at rest; restrict motion to `120ms–160ms` row inversion and `4px` arrow shift on hover (`cubic-bezier(0.2, 0, 0, 1)`), plus static `prefers-reduced-motion` fallback.

### What to Keep (Do Not Flatten)
- Single neo-grotesk family with bold size contrast (`700` display vs. `400` body).
- Sharp full-width horizontal dividing rules and generous left-side empty grid columns.
- Un-overlaid architectural photography with crisp captions positioned *below* each frame.

### Re-Check Status
- [x] `CRITICAL` contrast issue fixed (`#52524E` verified)
- [x] `HIGH` hero/card/radius drift corrected to match `swiss-typographic`
- [x] `MEDIUM` motion tightened and `prefers-reduced-motion` respected
- [x] Swap test passes: unmistakably reads as a modernist Swiss archive
