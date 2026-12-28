# Buttons and Controls

A button carries the tactile signature of the site's physical world. A button in a **Doodle** sketchbook should feel like an inked sticky label; a button in a **Swiss** index should feel like a sharp drafting switch.

---

## Style Adaptations

| Style | Shape & Border | Shadow / Depth | Hover / Active Feel |
| :--- | :--- | :--- | :--- |
| **Swiss** | `0px` radius, `1px` solid or flat ink fill | None | Crisp instant color inversion (`120ms`); arrow slides `4px` right |
| **Editorial** | `0px–2px` rect or bare underlined text link | None | Delicate underline sweep or subtle fill inversion |
| **Doodle** | Uneven organic radius, `2.5px` ink border | Hard `3px 3px 0` ink | Presses down-right onto shadow (`translate(2px, 2px)`) |
| **Brutalist** | `0px` sharp rect, `3px` black border | Hard `4px 4px 0 #000` | Instant snap press (`translate(4px, 4px)`) + high-contrast flip |
| **Storybook** | Soft pill / `6px` ribbon, subtle inset border | Minimal warm shadow | Gentle lift + warm inner highlight shimmer |
| **Organic** | Plump pill (`999px`), generous padding | Soft warm or flat | Buoyant `scale(1.03)` hover / `scale(0.97)` press |
| **Minimalist** | Plain underlined link or razor-thin `1px` rect | None | Calm opacity or underline presence shift |
| **Dark / Atmospheric** | `1px` subtle light rim or solid soft-ivory primary | None (edge contrast) | Subtle luminance brighten (`rgba(255,255,255,0.08)` tint) |
| **Neo-futuristic** | `2px` crisp rect or 45° chamfered corner | None | Signal border illuminate + quick arrow detent |
| **Collage** | Stamped rect or notched ticket stub, `2px` border | Tight crisp `2px 3px 0` | Subtle stamp press (`scale(0.96)`) |
| **Retro** | `2px–4px` rect, tracked uppercase, optional inset rule | Flat or crisp `3px 3px 0` | Press snap / muted ink shift |
| **Experimental** | Bracketed text (`[ Enter ]`) or stark geometric block | None | Crisp inversion or bracket spread |

---

## Interaction, Keyboard, Touch & Accessibility Rules

- **Semantic elements:** Use `<button type="button">` for actions and `<a href="...">` for navigation—never clickable `<div>` elements.
- **Hit target:** Minimum `44×44px` effective tap target on touch viewports (`min-height: 44px`).
- **Focus state:** Always provide an unmistakable `:focus-visible` ring (`outline: 2px solid ...; outline-offset: 2px`) styled to harmonize with the palette. Never write `outline: none` without a replacement.
- **Disabled state:** Pair reduced emphasis with `disabled` / `aria-disabled="true"` and `cursor: not-allowed`, keeping label text legible enough to understand *why* it's unavailable.
- **Touch active feedback:** Include `:active` states so mobile taps feel immediately responsive (hover does not exist on touch!).
- **Reduced motion:** Disable `scale` and `translate` snaps under `prefers-reduced-motion`, preserving crisp color/border feedback.

---

## Appropriate vs. Inappropriate

- **Appropriate:** A **Doodle** site using uneven-radius cream buttons with `2.5px` charcoal borders and a `3px` hard ink offset shadow that stamps flat when pressed.
- **Inappropriate:** Reusing the exact same `rounded-full bg-indigo-600 shadow-lg hover:scale-105` button across a brutalist festival site, an editorial literary magazine, and a minimalist architecture monograph.
