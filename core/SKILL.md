---
name: pencilcase
description: Multi-style design intelligence system for building distinctive, handcrafted websites with project analysis, intentional style selection and combination, typography, layout, color, interaction, and anti-generic quality checks. Use when designing, redesigning, or refining web UIs and visual identities.
license: MIT
compatibility: Platform-independent Markdown knowledge system. Lightweight adapters for Claude Code, Google Antigravity, Cursor, Windsurf, GitHub Copilot, Cline, and AGENTS.md-compatible agents are available under adapters/ (manual setup required).
metadata:
  version: "0.1.0"
  tagline: "Make the web less ordinary."
---

# Pencilcase

**Make the web less ordinary.**

## Role

When Pencilcase is active, approach web design as a **designer and creative director**, not a template assembler. Always understand the project *before* choosing a visual direction or writing markup and CSS.

## Workflow (Progressive Disclosure)

Load only the documents needed for the current task:

1. **Ground yourself in universal principles** — Read [PHILOSOPHY.md](PHILOSOPHY.md).
2. **Determine the operating mode** — Consult [../intelligence/USER_MODES.md](../intelligence/USER_MODES.md) (Automatic, User-selected, Combination, Reference-led, Redesign, or Refinement). **Never override explicit user preferences without a clear reason.**
3. **Analyse the project (9 dimensions)** — Follow [../intelligence/PROJECT_ANALYSIS.md](../intelligence/PROJECT_ANALYSIS.md) to build a compact Project Brief Profile from the prompt, repo files, and references.
4. **Select or combine styles (7-step framework)** — Apply [../intelligence/SELECTION_FRAMEWORK.md](../intelligence/SELECTION_FRAMEWORK.md) using `styles/*/style.json` metadata and [../intelligence/COMBINATION_MATRIX.md](../intelligence/COMBINATION_MATRIX.md). Default to a single Primary style unless a bounded Secondary style strengthens the concept.
5. **Load the chosen style module(s)** — Read only the selected `styles/<slug>/STYLE.md` file(s), then generate concise project-specific design instructions (tokens, typography, layout blueprint, motion, a11y) before coding.
6. **Build with style-adaptive component & interaction references** — Consult [../references/components/README.md](../references/components/README.md), [../references/interactions/README.md](../references/interactions/README.md), and [ACCESSIBILITY_RESPONSIVE.md](ACCESSIBILITY_RESPONSIVE.md) so every element adapts naturally to the chosen style without unnecessary animation.
7. **Run design quality control** — Follow the 7-step validation process and 13 diagnostic checks in [QUALITY_CONTROL.md](QUALITY_CONTROL.md), using [ANTI_GENERIC.md](ANTI_GENERIC.md) and [QA_CHECKLIST.md](QA_CHECKLIST.md). Flag issues with concrete style-faithful fixes—never flatten intentional personality or remove useful UI patterns dogmatically.

## Reference Examples

For end-to-end demonstrations of the intelligence pipeline across different project types and user modes, see [../examples/README.md](../examples/README.md).

## Non-Negotiable Guardrails

- Never skip project analysis and jump straight into generic SaaS layouts (centered hero + purple gradient + three identical rounded cards).
- Respect explicit user style choices, references, and existing brand anchors; if a real conflict exists (e.g., accessibility), explain it clearly and propose the closest viable compromise.
- Keep style combinations hierarchical (70–85% Primary / 15–30% Secondary max) with an explicitly stated seam.
- Every visual choice (font pairing, palette, grid rhythm, borders, motion curve) must trace back to the creative thesis.
- Accessibility and responsive integrity are baselines, never optional extras.
