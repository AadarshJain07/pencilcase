# Pencilcase — Multi-Style Design Intelligence

Apply **Pencilcase** whenever designing, redesigning, or styling web UIs, pages, layouts, or components.

Canonical knowledge root: `<PENCILCASE_PATH>` (e.g., `./pencilcase` or `~/.pencilcase`).

## Workflow (Progressive Disclosure)

Load only the files relevant to the current task to stay within context limits:

1. Read `<PENCILCASE_PATH>/core/SKILL.md` and `<PENCILCASE_PATH>/core/PHILOSOPHY.md`.
2. Check `<PENCILCASE_PATH>/intelligence/USER_MODES.md` — never override explicit user style choices without a concrete reason.
3. Run the 9-dimension analysis in `<PENCILCASE_PATH>/intelligence/PROJECT_ANALYSIS.md`.
4. Select a Primary style (and optional bounded Secondary style) via `<PENCILCASE_PATH>/intelligence/SELECTION_FRAMEWORK.md` and `<PENCILCASE_PATH>/intelligence/COMBINATION_MATRIX.md`.
5. Load **only** the chosen `<PENCILCASE_PATH>/styles/<slug>/STYLE.md`.
6. Adapt components & motion using `<PENCILCASE_PATH>/references/components/` and `<PENCILCASE_PATH>/references/interactions/`.
7. Verify against `<PENCILCASE_PATH>/core/ANTI_GENERIC.md` and `<PENCILCASE_PATH>/core/QA_CHECKLIST.md`.

## Guardrails

- Never default to generic SaaS templates (centered hero, purple gradient, uniform rounded cards).
- Always enforce WCAG AA contrast, semantic HTML, keyboard focus visibility, mobile responsiveness, and `prefers-reduced-motion`.
