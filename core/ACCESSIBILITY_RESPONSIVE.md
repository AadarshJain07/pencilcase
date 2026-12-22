# Responsive Design & Accessibility Baselines

Every Pencilcase visual style—whether Minimalist, Brutalist, Doodle, or Collage—must uphold these non-negotiable engineering standards. See [../references/components/responsive-layouts.md](../references/components/responsive-layouts.md) for layout collapse patterns.

---

## Responsive Design Principles

- **Mobile-first structural flow:** Define reading order and content hierarchy for narrow viewports first, then expand into richer multi-column, asymmetric, or layered compositions as space allows.
- **Fluid typography and spacing:** Prefer fluid scaling (`clamp()`, CSS custom properties, intrinsic sizing) over abrupt, fragile breakpoint jumps.
- **Graceful simplification of expressive layouts:** Overlapping elements, rotated annotations, marginalia, and experimental grids must reflow cleanly without horizontal overflow, clipped text, or overlapping interactive targets on mobile.
- **Content-driven breakpoints:** Add breakpoints where the layout actually breaks—not strictly for arbitrary device labels.

## Accessibility Baselines

- **Semantic HTML:** Use real landmarks (`header`, `nav`, `main`, `article`, `footer`), ordered headings, lists, and native buttons/links.
- **Color contrast:** Meet WCAG AA contrast at minimum (`4.5:1` for normal text, `3:1` for large text and essential UI components). Expressive palettes must include verified high-contrast ink/surface pairs.
- **Keyboard & focus:** All interactive elements must be reachable via keyboard with clearly visible focus indicators styled to match the aesthetic.
- **Motion sensitivity:** Wrap non-essential animations in `@media (prefers-reduced-motion: reduce)` and provide calm fallbacks.
- **Touch targets:** Maintain comfortable tap targets (at least `44×44px` where feasible on touch screens).
- **Non-color cues:** Never rely solely on color to communicate state, errors, or hierarchy.
