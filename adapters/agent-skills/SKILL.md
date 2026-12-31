---
name: pencilcase
description: Design skill for building websites that don't look like the same default AI template. Covers brief analysis, 12 visual styles, style pairing rules, component/motion guidance, and a design review checklist. Use when designing, redesigning, or reviewing web UIs.
license: MIT
compatibility: Agent Skills open standard (agentskills.io). Works with Claude Code and Google Antigravity alongside the core/, intelligence/, styles/, and references/ directories.
metadata:
  version: "0.1.0"
  tagline: "Make the web less ordinary."
---

# Pencilcase

Entry point for **Agent Skills**-compatible runtimes (Claude Code, Google Antigravity, and other `agentskills.io` clients).

Read only what the current task needs:

1. **Start here:** `core/SKILL.md` (workflow, small-edit fast path, hard rules)
2. **Principles:** `core/PHILOSOPHY.md`
3. **Operating mode & brief:** `intelligence/USER_MODES.md`, `intelligence/PROJECT_ANALYSIS.md`
4. **Style selection & pairing:** `intelligence/SELECTION_FRAMEWORK.md`, `intelligence/COMBINATION_MATRIX.md`
5. **Chosen style only:** `styles/<slug>/STYLE.md` & `styles/<slug>/style.json`
6. **Implementation guides:** `references/components/README.md`, `references/interactions/README.md`, `core/ACCESSIBILITY_RESPONSIVE.md`
7. **QA pass:** `core/QUALITY_CONTROL.md`, `core/ANTI_GENERIC.md`, `core/QA_CHECKLIST.md`

If Pencilcase lives outside this skill folder (for example `~/.pencilcase/`), prefix the paths above with that directory so you only keep one copy on disk.
