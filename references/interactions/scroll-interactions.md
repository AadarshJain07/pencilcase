# Scroll Interactions

The worst AI scroll cliché is slapping `fade-in + translateY(20px)` on every single heading, paragraph, and card down the page. Good scroll choreography is **rare, style-matched, and never delays reading**.

---

## Motion Restraint First

- **Default to stillness.** Body paragraphs, navigation, and dense index tables should *already be visible and crisp* when scrolled to.
- **Choreograph 1–3 focal moments per page**, not 40.
- **Never hijack scroll.** Avoid locking the scrollbar, overriding wheel speed, or forcing users through slow un-skippable horizontal tracks.

---

## Style-Matched Scroll Patterns

| Style Family | Appropriate Scroll Behavior | Duration / Feel |
| :--- | :--- | :--- |
| **Editorial / Magazine** | Hairline top reading-progress bar + subtle single focal image reveal | Calm, linear / `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Storybook / Illustrated** | Subtle multi-plane horizon parallax (capped to small `translateY` offsets) | Gentle, unhurried pop-up depth |
| **Doodle / Hand-drawn** | Single focal SVG underline or circle drawing itself via `stroke-dashoffset` | Crisp `450ms–700ms` ease-out |
| **Swiss / Minimalist** | Confident stillness (or subtle sticky section index highlight) | Zero slide-ups |
| **Brutalist** | Static/pausable marquee strip or crisp chapter color flip | Snappy, zero float |
| **Dark / Atmospheric** | Gentle focal plate luminance settle entering viewport | Slow `500ms–750ms` opacity ease |
| **Neo-futuristic** | Scroll-synced sticky architecture step indicator | Crisp calibrated detent |
| **Experimental** | Clean `clip-path` wipe between major exhibition plates | Deliberate `500ms–750ms` ease |

---

## Implementation, Touch & Reduced-Motion Rules

- **GPU-friendly properties only:** Animate `transform`, `opacity`, and `clip-path`—never `top`, `height`, `width`, or `filter: blur()`.
- **No invisible-forever risk:** If using `IntersectionObserver` for a reveal, make sure fallback states stay visible (`opacity: 1`) when JS fails or is slow, and trigger early (`threshold: 0.1` or `rootMargin: "0px 0px -10% 0px"`).
- **Touch devices:** Keep parallax extremely subtle or disabled on mobile to preserve smooth native momentum scrolling.
- **Reduced motion:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    .reveal, .parallax-layer, .marquee {
      animation: none !important;
      transition: none !important;
      transform: none !important;
      opacity: 1 !important;
    }
  }
  ```

---

## Appropriate vs. Inappropriate

- **Appropriate:** Adding a subtle `2px` oxblood reading-progress hairline along the top of a long-form literary essay while keeping every paragraph instantly readable.
- **Inappropriate:** Hiding every section at `opacity: 0` and slowly sliding 25 cards up one by one as the user scrolls, forcing impatient pauses and risking blank screens if JS stalls.
