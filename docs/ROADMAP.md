# Pencilcase Development Roadmap

**Tagline:** *Make the web less ordinary.*

---

## Phase 1 — Project Foundation *(Complete)*

Goal: Establish a clean, platform-independent, modular architecture before writing style content or IDE integrations.

- [x] Research AI coding agent instruction & skill formats
- [x] Create modular repository structure
- [x] Write main [README.md](../README.md) and [CONTRIBUTING.md](../CONTRIBUTING.md)
- [x] Write core design philosophy ([core/PHILOSOPHY.md](../core/PHILOSOPHY.md)) and canonical [core/WORKFLOW.md](../core/WORKFLOW.md)
- [x] Scaffold foundational `QUALITY_CONTROL.md`, `ACCESSIBILITY_RESPONSIVE.md`, and `QUALITY_CONTROL.md`
- [x] Define standard style module schema ([styles/SCHEMA.md](../styles/SCHEMA.md)) and starter template ([styles/\_template/](../styles/_template/))
- [x] Scaffold independent directories for all 12 initial visual styles (`status: planned`)
- [x] Define design intelligence architecture ([intelligence/](../intelligence/README.md))
- [x] Document compatibility strategy ([docs/COMPATIBILITY.md](COMPATIBILITY.md)) and adapter stubs ([adapters/](../adapters/README.md))

---

## Phase 2 — Core Visual Style Modules *(Complete — `draft` status)*

Goal: Author the 12 initial visual styles independently using `styles/SCHEMA.md` and validate each against the schema.

- [x] **Batch A (Structural & Typographic):** Swiss / International Typographic, Editorial / Magazine, Minimalist, Brutalist
- [x] **Batch B (Expressive & Tactile):** Doodle / Hand-drawn, Storybook / Illustrated, Organic / Playful, Collage / Scrapbook
- [x] **Batch C (Atmospheric & Period):** Retro / Vintage, Dark / Atmospheric, Neo-futuristic, Experimental / Artistic
- [x] Validate all 12 `style.json` manifests and `STYLE.md` structures against `styles/SCHEMA.md`

Styles remain in `draft` until real-world prompt testing promotes them to `stable`.

---

## Phase 3 — Design Intelligence & Examples *(Complete)*

Goal: Turn the style library into a cohesive creative-director workflow.

- [x] Define 9-dimension project analysis protocol (`intelligence/PROJECT_ANALYSIS.md`)
- [x] Populate the 12×12 directional style compatibility matrix in `intelligence/COMBINATION_MATRIX.md`
- [x] Expand `intelligence/SELECTION_FRAMEWORK.md` with the 7-step selection process & build-brief template
- [x] Define 6 user control modes and explicit-preference policy (`intelligence/USER_MODES.md`)
- [x] Update `core/WORKFLOW.md` with the end-to-end intelligence workflow
- [x] Add 6 worked project examples testing diverse project types and modes in `examples/`

---

## Phase 4 — Component Design Knowledge *(Complete)*

Goal: Provide practical, framework-agnostic, style-adaptive component and interaction references.

- [x] 11 component & layout references under `references/components/` (navigation, heroes, typography, content sections, cards/layouts, buttons/controls, forms, footers, illustrations, backgrounds, responsive layouts)
- [x] 4 interaction & motion references under `references/interactions/` (scroll, hover, page transitions, loading states) + motion timing cheat sheet
- [x] Appropriate vs. inappropriate examples, keyboard/touch/mobile/reduced-motion guidance across all modules
- [x] Validated against `core/PHILOSOPHY.md` and link-checked

---

## Phase 5 — IDE & Agent Adapters *(Complete — Manual Setup)*

Goal: Package lightweight adapters referencing one canonical source of design knowledge.

- [x] Implement `adapters/agent-skills/` (Claude Code, Google Antigravity)
- [x] Implement `adapters/agents-md/` (Codex CLI, Gemini CLI, cross-tool root file)
- [x] Implement `adapters/cursor/` (`.cursor/rules/*.mdc`)
- [x] Implement `adapters/windsurf/` (`.windsurf/rules/*.md`, well under 12k char limit)
- [x] Implement `adapters/copilot/` (`.github/copilot-instructions.md` & `*.instructions.md`)
- [x] Implement `adapters/cline/` (`.clinerules/*.md`)
- [x] Write cross-platform installation guide (`adapters/INSTALL.md`), usage examples, and honest limitations
- [x] Validate adapter files, frontmatter, character budgets, and relative links

---

## Phase 6 — Design Quality Control *(Complete)*

Goal: Give coding agents a structured, non-dogmatic review loop to catch generic patterns and execution defects across any style.

- [x] Define 13-check quality-control framework, severity model & 7-step validation process (`core/QUALITY_CONTROL.md`)
- [x] Upgrade practical design review checklist (`core/QUALITY_CONTROL.md`)
- [x] Integrate quality control directly into `core/WORKFLOW.md`
- [x] Test framework across 3 contrasting styles in `examples/qa-reviews/`
- [x] Zero-dependency repository validator (`scripts/validate.mjs`)

---

## Phase 7 — Real-World Testing *(Complete)*

Goal: Stress-test the complete Pencilcase system on 8 distinct website concepts, build real HTML/CSS prototypes, and fix surfaced gaps/contradictions.

- [x] Evaluate 8 distinct website concepts ([tests/real-world/scenarios.md](../tests/real-world/scenarios.md))
- [x] Build 4 standalone zero-dependency HTML/CSS prototypes ([tests/real-world/prototypes/](../tests/real-world/README.md))
- [x] Fix App/Dashboard shell gap, `brutalist` ↔ `experimental-artistic` matrix asymmetry, and `storybook` + `doodle` seam guidance
- [x] Document honest limitations and run `node scripts/validate.mjs`

---

## Phase 8 — Open-Source Release `v0.1.0` *(Complete — Release Ready)*

Goal: Prepare Pencilcase for its first public GitHub release with honest docs, contribution hygiene, and automated validation.

- [x] Release-ready GitHub [README.md](../README.md) with problem statement, genuine prototype examples, and honest compatibility status
- [x] [CHANGELOG.md](../CHANGELOG.md) (`0.1.0`) and upgraded [CONTRIBUTING.md](../CONTRIBUTING.md)
- [x] GitHub issue templates (`.github/ISSUE_TEMPLATE/`), CI workflow (`.github/workflows/validate.yml`), and `.gitignore`
- [x] Final structure, link, reference, and secret audit via `node scripts/validate.mjs`

---

## Post-Release (`v0.2.0` → `v1.0.0`) *(Planned)*

- Publish a real 10-prompt **with-and-without** comparison using the same model (including prompts where Pencilcase lost)
- Run hands-on testing inside Antigravity, Claude Code, and Cursor; promote tested styles from `draft` to `stable`
- Gather feedback from 5 external builders using Pencilcase on real sites and fix friction points
- Tag versioned releases so people can update cleanly
- Add new styles only *after* existing 12 styles are battle-tested (no 13th style yet)
