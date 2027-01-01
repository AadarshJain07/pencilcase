# Cross-Style Implementation References

The `references/` directory holds **practical, framework-agnostic implementation guidance** that helps coding agents translate a chosen visual direction into real, accessible, responsive websites. Every module aligns with [../core/PHILOSOPHY.md](../core/PHILOSOPHY.md).

## Modules

- **[components/](components/README.md)** — 12 style-adaptive structural references covering navigation, heroes, typography, content sections, cards/layouts, buttons/controls, forms, footers, illustrations, SVG/CSS art, backgrounds, and responsive layouts.
- **[interactions/](interactions/README.md)** — 4 motion & interaction guides covering scroll interactions, hover interactions, page transitions, and loading states, plus a cross-style motion timing cheat sheet.

## Design Guarantee

- **Not a UI component library:** Zero React/Tailwind/npm dependencies.
- **Not one universal look:** Every module adapts explicitly to the chosen Pencilcase style.
- **Accessibility & restraint first:** Every module covers keyboard navigation, touch behavior, mobile responsiveness, and `prefers-reduced-motion`.
