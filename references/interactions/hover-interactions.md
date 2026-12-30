# Hover Interactions

Hover states reward curiosity and communicate interactivity—**but they are a progressive enhancement**, never the sole home of essential information (since touch screens and keyboard users don't hover).

---

## Style-Matched Hover Signatures

| Style Family | Primary Hover Cue | Timing & Easing |
| :--- | :--- | :--- |
| **Swiss** | Instant row background inversion + arrow shifts `4px` right | `120ms`, `cubic-bezier(0.2, 0, 0, 1)` |
| **Editorial** | Headline underline draws left-to-right; photo plate zooms subtly (`1.03`) | `300ms–600ms`, `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Doodle** | Button snaps onto ink shadow; taped photo straightens to `0deg`; SVG squiggle draws | `180ms–260ms`, light bounce |
| **Brutalist** | Instant high-contrast color flip; hard offset shadow collapses on press | `0ms–120ms`, `steps()` / linear |
| **Storybook** | Warm inner-border shimmer + gentle `translateY(-2px)` lift | `300ms–400ms`, smooth ease-out |
| **Organic** | Buoyant `scale(1.03)` plump on pills; gentle sticker tilt | `220ms–320ms`, `cubic-bezier(0.34, 1.45, 0.64, 1)` |
| **Minimalist** | Calm opacity shift or crisp hairline underline appears | `200ms–300ms`, gentle ease |
| **Dark / Atmospheric** | Subtle rim-border brighten + luminance lift (no neon glow burst!) | `280ms–450ms`, silky deceleration |
| **Neo-futuristic** | Corner registration ticks & hairline border illuminate with signal accent | `150ms–220ms`, `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Collage** | Tilted Polaroid straightens (`rotate(0deg)`), lifts, raises `z-index` | `200ms–280ms`, crisp ease-out |
| **Retro** | Subtle spot-ink border shift + slightly richer photo plate contrast | `160ms–240ms`, weighted snap |
| **Experimental** | Index row reveals preview artwork softly behind/beside list | `300ms–500ms`, deliberate ease |

---

## Keyboard, Touch & Reduced-Motion Rules

- **Pair `:hover` with `:focus-visible`:** Keyboard users deserve the exact same clear visual response when tabbing through links, rows, and cards.
- **Guard pointer-only effects:** Wrap desktop hover flourishes in `@media (hover: hover) and (pointer: fine)` so touch taps never get stuck in weird sticky hover states.
- **Avoid layout shift:** Never change `font-weight` or `border-width` on hover in a way that pushes neighboring text sideways—use `box-shadow: inset`, `outline`, `text-decoration`, or `transform` instead.
- **Reduced motion:** Keep color, underline, and border-contrast shifts instantaneous; remove `scale`, `rotate`, and `translate` movement.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Guarding an interactive lineup hover-preview image with `@media (hover: hover)` and also displaying clear artist dates/stage labels visibly on mobile touch screens.
- **Inappropriate:** Hiding a product's title and price until desktop hover, or applying violent `scale(1.12) rotate(3deg)` bounces to a minimalist law/architecture archive.
