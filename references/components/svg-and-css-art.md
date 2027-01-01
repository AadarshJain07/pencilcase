# Drawing the Subject in SVG & CSS

Style guides often mention photography—but when coding agents build a page from scratch, **they rarely have real photos**. Rather than leaving sad empty grey boxes or falling back on generic blob-people, draw the subject cleanly in **inline SVG or pure CSS**.

---

## Choose the Right Approach

| Situation | Best Choice | Why |
| :--- | :--- | :--- |
| Object, tool, vessel, plant, iconographic hero | **Inline SVG** (`viewBox`, 6–25 clean primitives) | Crisp at every DPI, themeable with CSS variables, tiny file size |
| Atmospheric horizon, layered hills, light beam, sky | **Layered SVG bands** + subtle CSS gradients | Sets an entire visual world immediately (`storybook`, `dark-atmospheric`) |
| Technical diagram, grid, architecture schematic, map | **Geometric SVG / CSS Grid** | Naturally exact and readable (`swiss`, `neo-futuristic`) |
| Editorial plate when no photo exists | **Framed typographic plate** or **minimal geometric study** | Better than a fake stock-photo placeholder box |
| Paper textures, dot grids, stripes, halftones | **Pure CSS repeating gradients** | Zero DOM clutter, zero asset requests |

---

## Style-Matched Drawing Recipes

- **Doodle / Hand-drawn:** Slightly uneven cubic/quadratic Bézier paths (`Q` / `C`), uniform round-cap stroke (`stroke-width: 2–2.5`, `stroke-linecap: round`, `stroke-linejoin: round`), 1–2 offset flat fill shapes slightly misaligned from the outline like risograph/marker ink.
- **Storybook / Illustrated:** Build **back-to-front in 3–4 flat tonal planes** (sky gradient → distant muted silhouette → midground subject → foreground foliage/framing). Desaturate distant layers for natural depth.
- **Swiss / Minimalist:** Reduce the subject to **pure geometric essentials**—cropped circles, crisp bars, right-angle arcs, oversized tabular numerals. One accent shape max.
- **Neo-futuristic:** Thin `1px` technical linework (`stroke-opacity: 0.4–0.9`), crosshair ticks, dashed orbit/signal paths, crisp labeled callouts (`≥ 11–12px` readable SVG text).
- **Collage / Scrapbook:** Layer simple flat SVG cutouts inside slightly tilted CSS frames with `clip-path` torn edges, solid tight offset shadows, and translucent masking-tape strips.
- **Brutalist / Retro:** High-contrast solid shapes, thick `2.5px–4px` outlines, halftone dot fills, simple stamp seals/badges.

---

## Practical SVG Craft Rules

1. **Always set `viewBox` and omit fixed pixel widths** so the drawing scales fluidly inside its container (`width: 100%; height: auto;`).
2. **Use CSS custom properties** (`fill="var(--accent)"`, `stroke="var(--ink)"`) so drawings stay locked to the page palette—and adapt cleanly to light/dark themes.
3. **Keep shapes intentional and sparse.** Ten well-placed curves beat 150 noisy auto-traced points. Avoid trying to draw photorealistic human faces or hands in raw SVG.
4. **Add subtle tactile flaws only when the style calls for it**—slightly varied stroke widths or imperfect arcs for `doodle`, razor precision for `swiss`/`neo-futuristic`.
5. **Accessibility:**
   - Purely decorative marks (arrows, dividers, stars, ticks): `aria-hidden="true" focusable="false"`.
   - Subject drawings carrying meaning (the hero vase, diagram, map, scene): `role="img"` plus a concise `<title>` inside the SVG (or clear `aria-label`).

```html
<!-- Decorative divider: hidden from screen readers -->
<svg viewBox="0 0 120 14" fill="none" aria-hidden="true" focusable="false">
  <path d="M2 8 Q18 2 34 8 T66 8 T98 8 T118 7"
        stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
</svg>

<!-- Subject drawing: labeled cleanly -->
<svg viewBox="0 0 240 280" role="img" aria-label="Hand-thrown ceramic vessel">
  <rect width="240" height="280" fill="var(--plate)" />
  <ellipse cx="120" cy="226" rx="52" ry="12" fill="var(--shadow)" />
  <path d="M84 96 C72 132, 66 178, 86 218 Q120 232 154 218 C174 178, 168 132, 156 96 Z"
        fill="var(--accent)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="120" cy="96" rx="36" ry="9" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>
</svg>
```

---

## Pure CSS Art & Framing Tricks

- **Offset ink/highlight swipes:** `background: linear-gradient(transparent 58%, var(--marker) 58%, var(--marker) 94%, transparent 94%);`
- **Arched window / vase masks:** `border-radius: 999px 999px 16px 16px;`
- **Torn-edge or chamfered panels:** `clip-path: polygon(...)`
- **Halftone dots:** `background-image: radial-gradient(var(--ink) 1px, transparent 1px); background-size: 10px 10px;`
- **Masking tape strip:** Positioned translucent rectangle (`pointer-events: none; aria-hidden="true"`), gently rotated `±2–6deg`.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Drawing a crisp 10-path ceramic vessel, layered mountain horizon, or clean schematic diagram in inline SVG using the page's exact CSS color tokens.
- **Inappropriate:** Leaving `"Image goes here"` grey rectangles on a finished site, or generating generic purple blob-people SVGs that have nothing to do with the subject.
