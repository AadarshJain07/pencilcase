# Interaction & Animation References

Practical motion and interaction guidance grounded in physical metaphors, **restraint**, keyboard/touch accessibility, and `prefers-reduced-motion`.

> **Core rule:** Skip decorative animation soup—put your effort into **one signature interaction tied to the subject** (for example: a ceramic mug glaze previewer, a hover-reveal exhibition index, a playable bedtime audio sample, or a live filterable tool-shed board). Everything else stays calm and fast.

---

## Interaction Reference Index

| # | Module | Focus |
| :-: | :--- | :--- |
| 1 | [scroll-interactions.md](scroll-interactions.md) | Restraint-first scroll choreography, GPU properties, reduced-motion CSS |
| 2 | [hover-interactions.md](hover-interactions.md) | Style-matched hover signatures paired with `:focus-visible` & touch guards |
| 3 | [page-transitions.md](page-transitions.md) | Fast (`180–400ms`), accessible route transitions & progressive enhancement |
| 4 | [loading-states.md](loading-states.md) | Zero-CLS placeholders, style-matched loaders, `aria-live` accessibility |

---

## Motion Timing Cheat Sheet (By Style Family)

| Style Family | Physical Metaphor | Typical Duration | Easing Curve |
| :--- | :--- | :--- | :--- |
| **Swiss / Brutalist** | Drafting switch / industrial stamp | `0ms–160ms` | `cubic-bezier(0.2, 0, 0, 1)` or `steps()` |
| **Neo-futuristic** | Servo / optical aperture | `140ms–260ms` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Retro / Vintage** | Typewriter / letterpress | `160ms–260ms` | `cubic-bezier(0.2, 0, 0, 1)` |
| **Doodle / Collage** | Pencil / physical card on desk | `180ms–300ms` | `cubic-bezier(0.22, 1, 0.36, 1)` (subtle pop on Doodle) |
| **Organic / Playful** | Soft ceramic / plump cushion | `220ms–380ms` | `cubic-bezier(0.34, 1.45, 0.64, 1)` |
| **Editorial / Storybook** | Heavy matte paper / pop-up book | `300ms–650ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Minimalist / Dark** | Daylight on plaster / projector light | `250ms–700ms` | `cubic-bezier(0.25, 0.1, 0.25, 1)` |
| **Experimental** | Gallery curtain / lens shift | `300ms–750ms` | `cubic-bezier(0.16, 1, 0.3, 1)` |
