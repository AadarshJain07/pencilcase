---
name: pencilcase
description: Design skill for building websites that don't look like the same default AI template. Covers brief analysis, 12 visual styles, style pairing rules, component/SVG/motion guidance, and a single combined QA review. Use when designing, redesigning, or reviewing web UIs.
license: MIT
compatibility: Agent Skills open standard (agentskills.io). Works with Claude Code and Google Antigravity alongside the core/, intelligence/, styles/, and references/ directories.
metadata:
  version: "0.1.0"
  tagline: "Make the web less ordinary."
---

# Pencilcase

Entry point for **Agent Skills**-compatible runtimes (Claude Code, Google Antigravity, and other `agentskills.io` clients).

Read only what the current task needs:

1. **Workflow & fast path:** `core/WORKFLOW.md`
2. **Principles:** `core/PHILOSOPHY.md`
3. **Mode & brief:** `intelligence/USER_MODES.md`, `intelligence/PROJECT_ANALYSIS.md`
4. **Style pick & pairing:** `intelligence/SELECTION_FRAMEWORK.md`, `intelligence/COMBINATION_MATRIX.md`
5. **Chosen style only:** `styles/<slug>/STYLE.md` & `styles/<slug>/style.json`
6. **Implementation guides:** `references/components/README.md`, `references/components/svg-and-css-art.md`, `references/interactions/README.md`, `core/ACCESSIBILITY_RESPONSIVE.md`
7. **Quality control:** `core/QUALITY_CONTROL.md`

If Pencilcase lives outside this skill folder (for example `~/.pencilcase/`), prefix the paths above with that directory so you keep one copy on disk.
