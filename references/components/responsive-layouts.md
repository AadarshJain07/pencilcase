# Responsive Layouts

Expressive design only succeeds when it feels **equally intentional at `360px` phone width and `1440px+` desktop width**. Shrinking a desktop layout until it squeezes or overflows breaks both craft and usability.

---

## Core Responsive Principles

1. **Mobile-first flow:** Author reading order and vertical stack cleanly for narrow viewports first, then layer asymmetry, side rails, overlapping plates, and multi-column grids as width allows.
2. **Fluid scaling over rigid jumps:** Use `clamp()` for typography, padding, and section gaps so proportions glide smoothly across laptops, tablets, and phones.
3. **Content-driven breakpoints:** Break where the layout actually collides or stretches uncomfortably—not blindly for arbitrary brand device names.
4. **Zero accidental horizontal scroll:** Bound rotated/overlapping decorative elements with `overflow-x: clip` on their section wrapper (`clip` preserves `position: sticky`!).

---

## How Expressive Features Simplify Gracefully

| Expressive Feature (Desktop) | Clean Mobile Adaptation (`< 768px`) |
| :--- | :--- |
| **Marginalia / side-rail notes** (`editorial`, `doodle`) | Tuck cleanly inline above or below their corresponding paragraph or image |
| **Overlapping tilted Collage / Polaroids** | Reduce rotation to `±1deg` max; stack with staggered vertical rhythm and zero click overlap |
| **4-corner pinned nav** (`experimental`) | Collapse into crisp top bar + clean drawer menu or compact bottom bar |
| **Multi-column tabular index** (`swiss`, `neo-futuristic`) | Convert rows into clean stacked blocks separated by `1px` rules (title + year top, metadata below) |
| **Layered panoramic scene** (`storybook`) | Crop with intentional `object-position: center bottom` so focal subjects stay centered |
| **Heavy outer double-rule frames** (`retro`, `brutalist`) | Tighten outer frame padding (`12px–16px`) so content retains full readable width |
| **Monumental display headlines** | Scale via `clamp()` + `overflow-wrap: break-word` so zero characters clip horizontally |

---

## Touch, Keyboard & Performance Baselines

- **Touch targets:** Maintain `≥ 44×44px` on interactive links, buttons, tabs, and menu toggles on mobile.
- **Hover independence:** Never lock critical information, actions, or previews *exclusively* behind desktop `:hover` (provide tap/inline fallback or visible captions on touch devices).
- **Sticky safety:** Keep sticky headers compact (`≤ 64px` height on mobile) so they don't consume half the phone screen.
- **DOM order = visual order:** Avoid confusing CSS `order` swaps that scramble keyboard `Tab` progression and screen-reader reading order.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Flattening an overlapping 3-card collage stack into a crisp gently offset vertical sequence on mobile with `overflow-x: clip` and full-width readable typography.
- **Inappropriate:** Scaling down a desktop 4-column editorial spread using `font-size: 9px`, leaving tilted margin arrows floating off the right edge of the phone screen.
