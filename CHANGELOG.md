# Changelog

All notable changes to Pencilcase are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and Pencilcase uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-22

First public release of Pencilcase—a zero-dependency, multi-style design intelligence skill for AI coding agents.

### Added
- **Core system (`core/`):** Canonical `SKILL.md` (`agentskills.io`), universal design philosophy (`PHILOSOPHY.md`), anti-generic guidelines (`QUALITY_CONTROL.md`), responsive & accessibility baselines (`ACCESSIBILITY_RESPONSIVE.md`), 13-check quality-control framework (`QUALITY_CONTROL.md`), and practical review checklist (`QUALITY_CONTROL.md`).
- **Visual Style Library (`styles/`):** Standard module schema (`SCHEMA.md`), copy-ready starter template (`_template/`), and 12 independent `draft` style modules:
  - `doodle-hand-drawn`, `editorial-magazine`, `retro-vintage`, `brutalist`, `storybook-illustrated`, `organic-playful`, `swiss-typographic`, `experimental-artistic`, `minimalist`, `dark-atmospheric`, `neo-futuristic`, `collage-scrapbook`.
- **Design Intelligence (`intelligence/`):** 9-dimension project analysis protocol, 7-step style selection framework (with operational app/dashboard shell exception), 12×12 directional compatibility matrix synced with `style.json` manifests, and 6 user control modes.
- **Component & Interaction References (`references/`):** 11 component/layout references and 4 interaction/motion references with motion timing cheat sheet, accessibility rules, and appropriate vs. inappropriate examples.
- **Multi-IDE Adapters (`adapters/`):** Lightweight routers, installation guides, and honest limitation notes for Agent Skills (`SKILL.md` — Claude Code, Google Antigravity), `AGENTS.md`, Cursor (`.cursor/rules/*.mdc`), Windsurf (`.windsurf/rules/*.md`), GitHub Copilot (`.github/copilot-instructions.md` & `*.instructions.md`), and Cline (`.clinerules/*.md`).
- **Examples & Real-World Testing (`examples/`, `tests/real-world/`):** 6 worked project examples, 3 cross-style QA audit walkthroughs, 8 evaluated website concepts, and 4 standalone zero-dependency HTML/CSS prototypes.
- **Validation & Release Hygiene:** Zero-dependency `scripts/validate.mjs` checker, GitHub issue templates, CI validation workflow, `.gitignore`, and MIT license.

### Known Limitations
- All 12 style modules are currently `draft` status pending live testing across additional third-party IDEs.
- Adapter installation requires manual copy/symlink setup (no automated CLI installer yet).
- `scripts/validate.mjs` checks schemas, matrix parity, adapter integrity, and links—not rendered-browser layout or automated WCAG contrast ratios.
