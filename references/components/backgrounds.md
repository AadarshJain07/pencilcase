# Background Treatments

A great background is felt as **material and atmosphere**, never noticed as a noisy distraction fighting the foreground text.

---

## Material Treatments by Style Family

| Style Family | Recommended Ground & Texture | Avoid |
| :--- | :--- | :--- |
| **Swiss / Minimalist** | Flat matte paper white (`#F7F7F5`), pure white (`#FFF`), or stark charcoal band | Gradients, noise overlays, blobs, blur |
| **Editorial / Retro** | Warm alabaster/newsprint + optional ultra-subtle paper grain (`≤ 3–4%` opacity) | Heavy muddy brown sepia, loud patterns |
| **Doodle** | Warm cream paper + faint dot-grid (`≤ 12%` contrast) or light notebook rulings | Neon backgrounds, heavy dark drop shadows |
| **Brutalist** | Stark flat concrete/white/black, occasional crisp halftone strip or thin graph grid | Soft pastel gradients, glassmorphism |
| **Storybook** | Atmospheric sky gradients (dusk/morning), soft watercolor fiber grain (`≤ 4%`), silhouette horizons | Pure `#000000` harsh digital glare |
| **Organic** | Warm oat cream alternating with flat sage/butter/terracotta bands & gentle SVG wave seams | Blurred purple/cyan SaaS blobs |
| **Dark / Atmospheric** | Stepped matte obsidian (`#0E0D0C` → `#171614`), faint vignette, subtle film grain (`≤ 3.5%`) | `#0F172A` + glowing pink/purple/cyan blobs |
| **Neo-futuristic** | Anodized titanium light OR matte carbon dark + ultra-faint crosshair/dot matrix (`6–10%`) | Matrix code rain, loud neon wash |
| **Collage** | Warm kraft/desk paper OR dark cutting mat with crisp faint grid lines | Cloudy multi-color gradients |
| **Experimental** | Bold full-bleed color field inversions between chapters | Random noisy stock textures obscuring type |

---

## CSS Patterns (Lightweight, Zero Assets)

```css
/* Subtle dot-grid notebook (Doodle / Neo-futuristic) */
.bg-dot-grid {
  background-color: #faf8f2;
  background-image: radial-gradient(rgba(30, 30, 28, 0.14) 1px, transparent 1px);
  background-size: 22px 22px;
}

/* Faint technical grid (Swiss / Neo-futuristic / Collage cutting mat) */
.bg-tech-grid {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 48px 48px;
}
```

---

## Rules for Restraint & Accessibility

- **One texture layer max.** Never stack dot grid + grain + halftone + gradient on the same section.
- **Verify contrast across the entire band**, especially if using a soft gradient or vignette behind text.
- **Zero animated mesh/blob soup:** Static atmospheric depth almost always reads more confident, loads faster, and drains less battery than endlessly morphing CSS background blurs.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Using a calm warm matte cream canvas with a barely perceptible `22px` dot grid on a note-taking app, letting dark ink copy pop effortlessly.
- **Inappropriate:** Placing massive rotating purple, indigo, and cyan `filter: blur(120px)` blobs behind semi-transparent dark cards on every project regardless of domain.
