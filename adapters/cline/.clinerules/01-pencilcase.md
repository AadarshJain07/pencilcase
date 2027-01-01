---
description: Apply Pencilcase multi-style design intelligence when building, redesigning, or reviewing web UIs.
globs: ["**/*.{html,css,scss,sass,jsx,tsx,vue,svelte,astro,mdx}"]
---

# Pencilcase — Multi-Style Design Intelligence

When working on web UI, layouts, styling, or frontend components, use **Pencilcase** from `<PENCILCASE_PATH>` (e.g., `./pencilcase` or `~/.pencilcase`).

## Progressive-Disclosure Workflow

1. Read `<PENCILCASE_PATH>/core/SKILL.md` and `<PENCILCASE_PATH>/core/PHILOSOPHY.md`.
2. Follow `<PENCILCASE_PATH>/intelligence/USER_MODES.md` — never override explicit user style preferences without a clear reason.
3. Analyse the project using `<PENCILCASE_PATH>/intelligence/PROJECT_ANALYSIS.md` (9 dimensions).
4. Pick a Primary style (and optional bounded Secondary style) via `<PENCILCASE_PATH>/intelligence/SELECTION_FRAMEWORK.md` and `<PENCILCASE_PATH>/intelligence/COMBINATION_MATRIX.md`.
5. Read **only** the chosen `<PENCILCASE_PATH>/styles/<slug>/STYLE.md`.
6. Adapt components & motion with `<PENCILCASE_PATH>/references/components/` and `<PENCILCASE_PATH>/references/interactions/`.
7. Audit against `<PENCILCASE_PATH>/core/ANTI_GENERIC.md` and `<PENCILCASE_PATH>/core/QA_CHECKLIST.md`.

## Guardrails

- Avoid generic centered hero + purple gradient + identical rounded card defaults.
- Uphold WCAG AA contrast, semantic HTML, keyboard focus visibility, mobile responsiveness, and `prefers-reduced-motion`.
