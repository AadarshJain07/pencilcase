# Loading States

A thoughtful loading state respects the user's time and maintains the visual world—never slapping a generic bright-blue spinning circle on a warm literary journal or handcrafted sketchbook.

---

## Core Loading Hierarchy

1. **Fastest is best:** Render static/SSR content immediately whenever possible—no loader needed at all.
2. **Inline over full-screen:** Prefer localized skeletons or subtle inline button indicators over blocking the entire viewport with a splash screen.
3. **Zero layout shift:** Reserve exact image/card dimensions (`aspect-ratio`, `width`/`height`) before media arrives so the page never jumps.

---

## Style-Matched Loading Patterns

| Style Family | Authentic Loading Treatment |
| :--- | :--- |
| **Swiss / Minimalist** | Hairline horizontal progress bar (`1px–2px`) or quiet muted `"Loading…"` text |
| **Editorial / Retro** | Subtle flat warm-paper placeholder blocks (static or ultra-gentle pulse) + italicized `"Setting type…"` / `"Loading archive…"` |
| **Doodle** | Tiny hand-inked SVG pencil/dot trio stepping calmly (never jarring spin) |
| **Brutalist** | Blunt monospace text indicator (`[LOADING 40%]` or solid square block stepping) |
| **Storybook** | Warm muted parchment plate with tiny lantern/star fade pulse |
| **Organic** | Soft rounded cream/sage skeleton pills matching final layout rhythm |
| **Dark / Atmospheric** | Subtle charcoal-to-slate tonal shimmer (`≤ 8%` luminance delta, slow calm sweep) |
| **Neo-futuristic** | Crisp segmented hairline bar or monospace status (`SYNCING...`) |
| **Collage** | Flat taped blank paper frame reserving exact Polaroid ratio |

---

## Accessibility, Touch & Reduced-Motion Rules

- **Announce state changes:** Wrap dynamic loading statuses in `role="status"` / `aria-live="polite"` so screen readers know content is arriving, and update `aria-busy="true"` on the loading container.
- **Keep buttons disabled cleanly while submitting:** Prevent double submits, keep button width stable so layout doesn't jitter, and swap label clearly (`"Send"` → `"Sending…"`).
- **Avoid jarring infinite loops:** Keep pulse/shimmer slow (`1.6s–2.2s`) and subtle.
- **Reduced motion:** Stop shimmering gradients and spinning icons—show a crisp static placeholder tone + readable `"Loading…"` label.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Reserving exact `4:5` portrait aspect ratios on warm cream placeholders while editorial photography loads progressively, with zero full-screen splash overlay.
- **Inappropriate:** Forcing every first-time visitor to stare at a `3-second` fake `0% → 100%` preloader curtain on a static text-and-image website.
