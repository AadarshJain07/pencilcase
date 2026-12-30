---
name: pencilcase
description: Design skill for building websites that don't look like the same default AI template. Covers brief analysis, 12 visual styles, style pairing rules, component/motion guidance, and a design review checklist. Use when designing, redesigning, or reviewing web UIs.
license: MIT
compatibility: Platform-independent Markdown and JSON. Lightweight adapters for Claude Code, Google Antigravity, Cursor, Windsurf, GitHub Copilot, Cline, and AGENTS.md-compatible agents live in adapters/ (manual setup).
metadata:
  version: "0.1.0"
  tagline: "Make the web less ordinary."
---

# Pencilcase

Make the web less ordinary.

Before writing HTML or CSS for a new page or redesign, decide what the site should actually *be*. Most AI-generated sites look identical because the model skips straight to markup and falls back on its safest habits: centered hero, purple-ish gradient, three identical rounded cards, faint grey captions.

## Fast Path for Small Edits

If the user asks for a localized fix (padding tweak, bug fix, single component adjustment) inside an existing design, skip the full brief below. Match the existing site's style and just check contrast, focus states, and mobile overflow.

## Workflow (New Sites & Redesigns)

Load only the files you need—never read all 12 styles into context at once.

1. **Check principles** — Read [PHILOSOPHY.md](PHILOSOPHY.md).
2. **Match how the user wants to work** — Read [../intelligence/USER_MODES.md](../intelligence/USER_MODES.md). If they already picked a style, gave references, or asked for a refinement, respect that immediately.
3. **Write a short brief** — Use [../intelligence/PROJECT_ANALYSIS.md](../intelligence/PROJECT_ANALYSIS.md) to nail down purpose, audience, content shape, constraints, and what the generic competitor version looks like. Keep it concise—don't stall the user with a two-page essay.
4. **Pick a style (or pair two)** — Match the brief against `styles/*/style.json` using [../intelligence/SELECTION_FRAMEWORK.md](../intelligence/SELECTION_FRAMEWORK.md) and [../intelligence/COMBINATION_MATRIX.md](../intelligence/COMBINATION_MATRIX.md). Default to one style; only add a second if it serves a clear role.
5. **Read only the chosen `styles/<slug>/STYLE.md`** — Turn it into concrete tokens (hex palette, fonts, fluid scale, spacing, layout plan, motion) for *this* project. For operational dashboards and web apps, use an app shell instead of forcing a marketing hero.
6. **Build with the reference guides as needed** — See [../references/components/README.md](../references/components/README.md), [../references/interactions/README.md](../references/interactions/README.md), and [ACCESSIBILITY_RESPONSIVE.md](ACCESSIBILITY_RESPONSIVE.md).
7. **Run a quick QA pass** — Check the result against [QUALITY_CONTROL.md](QUALITY_CONTROL.md), [ANTI_GENERIC.md](ANTI_GENERIC.md), and [QA_CHECKLIST.md](QA_CHECKLIST.md). Fix real defects (contrast, clipping, template drift) without sanding down intentional personality.

Worked examples live in [../examples/README.md](../examples/README.md).

## Hard Rules

- Don't override an explicit user style choice, color palette, or reference unless there's a concrete usability or accessibility problem—and explain it if you do.
- If combining two styles, keep one clearly in charge (roughly 70–85%) and name where the second one is allowed to show up.
- Every body paragraph and UI label needs readable contrast (`≥ 4.5:1`), visible `:focus-visible` states, semantic HTML, and clean mobile reflow down to `~360px`.
- Respect `prefers-reduced-motion` and keep scroll animation rare.
- Don't invent filler sections, fake stats, or dead footer links just to make a page look full.
