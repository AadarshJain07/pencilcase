# Pencilcase — Design Intelligence (`AGENTS.md`)

When designing, redesigning, or reviewing web UIs, interfaces, or visual styles in this repository, use **Pencilcase** as your design intelligence system before writing HTML, CSS, or UI components.

Canonical knowledge root: `<PENCILCASE_PATH>` (for example `./pencilcase` or `~/.pencilcase`).

## Workflow (Progressive Disclosure)

Do **not** load all 12 style modules at once. Read only what the current task requires:

1. Read `<PENCILCASE_PATH>/core/SKILL.md` and `<PENCILCASE_PATH>/core/PHILOSOPHY.md`.
2. Determine the user's operating mode in `<PENCILCASE_PATH>/intelligence/USER_MODES.md`. Never override explicit user style preferences without a concrete reason (e.g., accessibility conflict).
3. Analyse the project using `<PENCILCASE_PATH>/intelligence/PROJECT_ANALYSIS.md` (9 dimensions).
4. Select a Primary style (and optional bounded Secondary style) via `<PENCILCASE_PATH>/intelligence/SELECTION_FRAMEWORK.md` and `<PENCILCASE_PATH>/intelligence/COMBINATION_MATRIX.md`.
5. Load **only** the selected `<PENCILCASE_PATH>/styles/<slug>/STYLE.md` file(s).
6. Consult relevant guides under `<PENCILCASE_PATH>/references/components/` and `<PENCILCASE_PATH>/references/interactions/` as needed.
7. Run `<PENCILCASE_PATH>/core/ANTI_GENERIC.md` and `<PENCILCASE_PATH>/core/QA_CHECKLIST.md` before finishing.

## Key Guardrails

- Avoid defaulting to generic SaaS layouts (centered hero + purple gradient + three identical rounded cards).
- Maintain WCAG AA contrast, semantic HTML, keyboard focus visibility, mobile responsiveness, and `prefers-reduced-motion` support across every style.
