# Illustrations

Illustrations and visual assets only elevate a website when they share **one unified visual medium** with the typography, grid, and palette. Mixing uncoordinated stock vectors ruins credibility instantly.

> **No photos available?** See [svg-and-css-art.md](svg-and-css-art.md) for drawing the subject cleanly in inline SVG or pure CSS instead of leaving empty placeholder boxes.

---

## Style-Matched Visual Media

| Style Family | Authentic Visual Approach | What to Avoid |
| :--- | :--- | :--- |
| **Doodle / Hand-drawn** | Lightweight inline SVGs with uneven organic curves, uniform round-cap ink strokes (`2px–2.5px`), circled words, arrows | Glossy 3D icons, sterile sharp corporate vectors |
| **Storybook / Illustrated** | Unified gouache/watercolor/cut-paper scenes with consistent lighting, atmosphere, and palette | Flat SaaS blob-people mixed with realistic photos |
| **Organic / Playful** | Simple sculptural shapes, botanical silhouettes, warm candid lifestyle photography inside soft arch/pebble masks | Cold isometric tech diagrams, dark cyber renders |
| **Swiss / Minimalist** | Crisp geometric CSS/SVG diagrams (circles, bars, oversized numerals), high-contrast un-overlaid photography | Decorative cartoon characters, messy sketch clutter |
| **Neo-futuristic** | Precision isometric/wireframe SVG schematics, hardware studio renders, clean technical graphs | Cartoon mascots, glowing cyberpunk rain clichés |
| **Collage / Scrapbook** | Monochrome/halftone cutouts, Polaroid frames, notched ticket stubs, masking tape, rubber stamps | Sterile uniform vector icon sets |
| **Editorial / Retro** | Art-directed plates with varied aspect ratios, crisp micro-captions, subtle duotone or warm film tone | Forced-smile generic stock photos, neon 3D blobs |
| **Brutalist / Experimental** | Stark high-contrast B&W photography, bold halftone/threshold treatments, typographic shapes | Soft cute pastel vector characters |

---

## Practical Implementation & Accessibility

- **Keep inline SVGs crisp & minimal:** Give decorative SVGs (`arrows`, `squiggles`, `sparks`, `ticks`) `aria-hidden="true" focusable="false"` and `pointer-events: none` so they never interfere with screen readers or clicks.
- **Describe meaningful visuals:** Every content illustration or photograph gets concise, useful `alt` text conveying what the visual *communicates* (not `"image of illustration"`).
- **Performance:** Set explicit `width`/`height` or `aspect-ratio` to prevent layout shift (CLS). Optimize large raster scenes with modern formats (WebP/AVIF) and lazy-load below-the-fold media.
- **Motion:** Reserve SVG stroke-draw (`stroke-dashoffset`) or subtle layered scene drifts strictly for focal moments—never animate 20 background SVGs simultaneously. Always render final static state under `prefers-reduced-motion`.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Building 4 tiny reusable hand-inked SVG primitives (wavy divider, curved arrow, circled keyword, ink checkmark) sharing one stroke weight and ink color across a **Doodle** site.
- **Inappropriate:** Scattering random purple corporate SaaS blob-people illustrations alongside photorealistic mockups and glossy 3D emojis on the same landing page.
