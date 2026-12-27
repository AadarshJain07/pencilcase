# Design Review Checklist

Use this practical checklist alongside [QUALITY_CONTROL.md](QUALITY_CONTROL.md) after building or refining any website. **Apply judgment—not dogma:** confirm every pattern against the chosen style and project brief.

## 1. Visual Direction & Identity
- [ ] A clear Primary style (and optional bounded Secondary style with an explicit seam) is recognizable.
- [ ] **Swap test:** Replacing the logo would make the site feel wrong for an unrelated brand.
- [ ] Style application is consistent from navigation through footer (radii, borders, shadows, tone).
- [ ] Predictable AI templates (centered hero + purple gradient + identical rounded cards) are avoided unless genuinely justified by the brief.

## 2. Layout, Cards & Spacing
- [ ] Section silhouettes vary naturally down the page rather than repeating the exact same block 3+ times.
- [ ] Content is boxed in cards *only* when grouping distinct objects helps comprehension—not by default.
- [ ] Spacing establishes unmistakable proximity (tight inside groups, generous between bands).
- [ ] Corner radius matches the chosen style family (not reflexively `rounded-2xl` everywhere).

## 3. Color, Surfaces & Ornament
- [ ] Palette roles (surface, elevated surface, primary ink, muted ink, accent) are tight and deliberate.
- [ ] Gradients (if present) serve atmosphere or legibility—not decorative blob filler.
- [ ] Every decorative element (SVG, tape, tick mark, icon, texture) reinforces the style's world without crowding text.

## 4. Typography
- [ ] Font pairing fits the style's voice; long body copy uses a clean, legible typeface (`52–68ch` measure).
- [ ] Clear scale and weight separation between display, headings, body, and metadata.
- [ ] Tabular numerals (`tabular-nums`) used for prices, dates, specs, and indices where helpful.

## 5. Interaction & Motion
- [ ] Hover, active, focus, and loading states reflect the chosen style's physical metaphor.
- [ ] Animation is restrained—no repetitive `fade-in + translateY` on every paragraph and no blocking splash preloaders.
- [ ] `prefers-reduced-motion` is respected with calm static fallbacks.

## 6. Mobile & Accessibility
- [ ] Reflows cleanly from `~360px` mobile to wide desktop with zero horizontal overflow or clipped text.
- [ ] Body and muted secondary text meet WCAG AA contrast (`≥ 4.5:1`; `≥ 3:1` large text/UI).
- [ ] Semantic HTML landmarks, ordered headings, visible form `<label>`s, and clear `:focus-visible` outlines are intact.
- [ ] Touch targets meet `≥ 44×44px` where feasible; decorative SVGs carry `aria-hidden="true"`.
