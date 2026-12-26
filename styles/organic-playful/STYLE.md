# Organic / Playful

## 1. Identity & Point of View

Organic / Playful draws from **pebbles, ceramics, ripe fruit, botanical gardens, and mid-century playful packaging**. It replaces rigid corporate right angles with generous curves, warm tactile color blocks, soft chunky type, and buoyant interactions—feeling effortlessly friendly without looking childish or cheap.

Visual identity pillars:
- **Soft sculptural geometry:** Generous radii, pill controls, gentle scalloped/arch masks, and flowing section seams.
- **Sunlit grounded color:** Cheerful botanical and clay pigments anchored by warm cream and deep espresso ink.
- **Approachable rhythm:** Lively pacing that alternates quiet cream breathing room with bold, happy color planes.

---

## 2. When to Use / When to Avoid

- **Use when:** Designing food/beverage brands, friendly consumer apps, community spaces, eco/wellness products, kids-and-family services, podcasts, or joyful creator tools.
- **Avoid when:** Communicating stark corporate gravity (legal, banking security), dark atmospheric tension, or sharp mathematical Swiss restraint.

---

## 3. Layout, Grid & Spatial Rhythm

- Use a **flexible 12-column grid** with generous gutters (`24px–32px`) and softer, looser vertical alignment than rigid Swiss layouts.
- Create visual play through:
  - **Sculptural image masks:** Arches, super-rounded rectangles (`border-radius: 32px`), soft pebbles/ovals, or scalloped badges used intentionally—never every single box distorted identically.
  - **Alternating full-bleed color bands:** Cream → Matcha/Sage → Warm Butter → Cream, joined occasionally by subtle **curved SVG wave seams** rather than harsh straight lines.
  - **Staggered organic bento/clusters:** Mix wide horizontal feature pills with tall arched photo cards and compact sticker-like stat bubbles.
- Keep inner content padding generous (`clamp(24px, 3vw, 44px)`) so text sits comfortably away from deep rounded corners.

---

## 4. Typography

- **Display:** Friendly, slightly chunky soft serif (`Fraunces`, `Recoleta`-like, `Cooper` warmth) **or** rounded geometric/humanist sans (`Plus Jakarta Sans`, `Bricolage Grotesque`, `Fredoka`, `Outfit`) set at bold/extrabold weights with friendly tight tracking (`-0.025em`) and buoyant `line-height: 1.0–1.08`.
- **Body:** Crisp, welcoming humanist sans (`DM Sans`, `Plus Jakarta Sans`, `Nunito Sans`) at `1rem–1.0625rem` with comfortable `line-height: 1.6`.
- **Tags & kickers:** Playful small pill labels (`border-radius: 999px`) with uppercase or title-case bold sans and generous horizontal padding.

---

## 5. Color & Surface System

Swap sterile white + tech purple for **tactile, sunlit, edible pigments**:

| Role | Default Palette | Notes |
| :--- | :--- | :--- |
| Base canvas | `#FCF9F2` (warm oat cream) | Friendly alternative to harsh `#FFFFFF` |
| Elevated card | `#FFFFFF` or `#F4EFE4` | Soft tonal lift, minimal/no heavy drop shadows |
| Primary ink | `#23201C` (deep espresso) | Warmer and friendlier than `#000000` |
| Secondary ink | `#595248` (≥ 4.5:1) | Always legible on cream |
| Primary color block | Sage/Matcha `#C9DFC0` or Sky `#CBE4F9` | Grounded with `#23201C` ink |
| Vibrant punch accent | Tangerine `#E86F38`, Berry `#B84A62`, or Cobalt `#2F5EE5` | Verify `≥ 4.5:1` with white or dark ink |
| Warm highlight | Butter `#F9E48C` | Always pair with `#23201C` dark ink |

**Golden rule:** Pick **one base + one dominant hue + 1–2 joyful secondary accents** per page so the palette stays curated, not chaotic.

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Clean warm matte surfaces, subtle tonal blob bands (large, calm, architectural curves—*not* glowing blurred SaaS blobs), and crisp flat geometric accents (daisy shapes, rounded dots, subtle arches).
- **Shadows:** Keep minimal and warm-tinted (e.g., `0 12px 32px -12px rgba(35, 32, 28, 0.12)`) or skip shadows completely in favor of flat colored blocks sitting on warm cream.
- **Imagery:** Bright, natural-light lifestyle photography with warm tones and real human moments. Mask photos inside clean arches, soft ovals, or deep rounded corners (`28px–40px`).

---

## 7. Component Adaptations

- **Navigation:** Friendly **floating pill bar** or clean cream top bar with generous horizontal padding, rounded brand wordmark/emblem, concise links, and a plump high-contrast pill CTA button on the right.
- **Hero section approaches:**
  1. *Sunlit split:* Chunky warm headline + crisp two-line pitch + plump primary pill CTA on left; tall arched or pebble-masked photograph with 1–2 playful floating sticker badges on right.
  2. *Big playful poster band:* Centered chunky headline resting on a full-bleed warm butter or sage band, punctuated below by an asymmetric trio of differently shaped photo frames.
- **Content presentation:** Mix **soft flat color-blocked cards** (`border-radius: 28px`, zero drop shadow, generous padding), **alternating image-and-text waves**, **horizontal scrolling pill tag strips**, and **staggered testimonial bubbles**.
- **Buttons and controls:** Plump pill buttons (`border-radius: 999px`) with bold comfortable padding (`14px 28px`), solid warm ink or vibrant punch fill, and a subtle playful hover lift/expand. Inputs use generous rounded fields (`border-radius: 16px`), soft warm cream/white backgrounds, and crisp rounded focus rings.
- **Footer:** Cozy curved-top full-bleed deep forest, espresso, or terracotta block housing an oversized friendly wordmark, concise sitemap columns, and a cheerful pill-shaped newsletter input.

---

## 8. Interaction & Motion

- **Physical metaphor:** Soft ceramic, plump cushions, and bouncy rubber-stamp joy.
- **Timing & easing:** Lively subtle overshoot (`cubic-bezier(0.34, 1.45, 0.64, 1)`, `220ms–380ms`).
- **Signature interactions:**
  - Pill buttons subtly plump up (`scale(1.03)`) on hover and press softly (`scale(0.97)`) on click.
  - Floating organic sticker badges drift or tilt gently (`rotate(3deg)` → `rotate(-2deg)`) on card hover.
  - Curved image cards softly shift aspect/scale inside their rounded masks without jarring flashes.
- **Reduced motion:** Replace spring bounces with smooth crisp color shifts and gentle `150ms` opacity feedback.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Scale down giant radii gently on mobile (`32px` → `20px`) so small screens don't lose usable horizontal content width. Stack asymmetric photo clusters cleanly while preserving alternating visual shapes.
- **Accessibility:**
  - Check **every** pastel/butter/mint/peach pill badge and button: bright warm tones almost always require **deep dark ink** (`#23201C`), not white text.
  - Maintain `44×44px` minimum tap targets (pill buttons excel at this naturally).
  - Ensure playful sticker elements never obscure interactive controls or text.

---

## 10. Common Mistakes / Anti-Patterns

- **Corporate blob cliché:** Dark purple/blue blurred gradient blobs pasted behind generic sterile SaaS card grids.
- **Rainbow soup:** Dropping 6 loud saturated hues in the same viewport with no warm neutral cream resting space.
- **White-on-pastel illegibility:** Putting crisp white button text on butter yellow, mint green, or soft peach.
- **Over-rounded mush:** Making borders, text boxes, buttons, and cards all gigantic blurry pills with zero crisp ink anchors.

---

## 11. Pairing Guidance

- **As primary:** Leads friendly curves, warm pigments, and bouncy interaction; pairs naturally with **Doodle / Hand-drawn** (sketched stickers and margin notes), **Storybook / Illustrated** (richer narrative worlds), or **Collage / Scrapbook** (layered cutout ephemera).
- **As secondary:** Softens stiff **Editorial / Magazine** layouts with friendly pill tags or rounded CTA warmth.
