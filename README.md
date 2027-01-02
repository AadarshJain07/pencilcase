# Pencilcase

**Make the web less ordinary.**

Pencilcase is an open-source, multi-style design intelligence skill that helps AI coding agents create distinctive, thoughtfully designed websites—instead of repeating the same hero sections, purple gradients, and rounded SaaS cards.

> Pencilcase is **not** a website builder, UI component library, or npm dependency. It is a portable, zero-dependency Markdown + JSON knowledge system that works with any web stack.

---

## The Problem

Left to default instincts, AI coding agents average the web together and produce the same layout:

- **Before (generic default):** Centered eyebrow pill + headline + 2 rounded buttons over `#0F172A` navy with purple/cyan gradient blobs, followed by rows of identical `rounded-2xl` cards with icon circles and dim low-contrast captions.
- **After (with Pencilcase):** A real creative direction chosen *before* coding—for example, from our actual [QA walkthroughs](examples/qa-reviews/) and [live HTML/CSS prototypes](tests/real-world/prototypes/):
  - *Personal Portfolio* → `0px` Swiss 12-column index rows with `tabular-nums` and crisp `120ms` row inversion ([prototype](tests/real-world/prototypes/01-portfolio-swiss.html)).
  - *Literary Journal* → Warm alabaster paper, serif drop cap, 4:5 portrait plate, highlighter swipe, and angled oxblood margin note ([prototype](tests/real-world/prototypes/07-magazine-editorial.html)).
  - *Operational SaaS Dashboard* → Matte-carbon workspace shell, sidebar nav, `gap: 1px` KPI strip, and semantic data table ([prototype](tests/real-world/prototypes/04-saas-dashboard-neo.html)).
  - *Local Community Hub* → Floating pill nav, sage arch frame, butter tag with dark ink, and taped bulletin stubs ([prototype](tests/real-world/prototypes/08-community-organic.html)).

---

## Features

- **Project Analysis (9 Dimensions)** — Understands purpose, audience, industry context, personality, content type, functional needs, technical constraints, references, and desired UX before picking a style ([intelligence/PROJECT_ANALYSIS.md](intelligence/PROJECT_ANALYSIS.md)).
- **7-Step Style Selection & 6 User Control Modes** — Supports automatic recommendation, explicit user-selected style, multi-style combinations, reference-led builds, redesigns, and refinements without overriding explicit user preferences ([intelligence/SELECTION_FRAMEWORK.md](intelligence/SELECTION_FRAMEWORK.md), [intelligence/USER_MODES.md](intelligence/USER_MODES.md)).
- **12 Independent Visual Styles (`draft`)** — Each style ships its own `STYLE.md` and schema-validated `style.json` ([styles/README.md](styles/README.md)).
- **12×12 Directional Compatibility Matrix** — Explicit rules for blending a Primary style (`70–85%`) with a bounded Secondary style (`15–30%`) without creating incoherent "style soup" ([intelligence/COMBINATION_MATRIX.md](intelligence/COMBINATION_MATRIX.md)).
- **16 component, SVG/CSS & interaction references** — Framework-agnostic guidance for navigation, heroes, typography, sections, cards, buttons, forms, footers, illustrations, backgrounds, responsive layouts, scroll/hover motion, page transitions, and loading states ([references/README.md](references/README.md)).
- **13-Point Quality Control Framework** — Non-dogmatic design review loop checking generic clichés, spacing, typography, mobile layouts, and WCAG AA accessibility without flattening intentional personality ([core/QUALITY_CONTROL.md](core/QUALITY_CONTROL.md), [core/QUALITY_CONTROL.md](core/QUALITY_CONTROL.md)).
- **Zero-Dependency Validator** — `node scripts/validate.mjs` verifies style manifests, 144/144 compatibility matrix parity, adapter canonical references, Windsurf character limits, and relative Markdown links.

---

## Visual Style Library (`draft`)

All 12 styles conform to [styles/SCHEMA.md](styles/SCHEMA.md) and are currently in `draft` status pending broader live IDE testing before promotion to `stable`:

| Style | Energy | Density | Specification |
| :--- | :--- | :--- | :--- |
| Doodle / Hand-drawn | `expressive` | `balanced` | [STYLE.md](styles/doodle-hand-drawn/STYLE.md) |
| Editorial / Magazine | `balanced` | `balanced` | [STYLE.md](styles/editorial-magazine/STYLE.md) |
| Retro / Vintage | `balanced` | `balanced` | [STYLE.md](styles/retro-vintage/STYLE.md) |
| Brutalist | `bold` | `dense` | [STYLE.md](styles/brutalist/STYLE.md) |
| Storybook / Illustrated | `expressive` | `balanced` | [STYLE.md](styles/storybook-illustrated/STYLE.md) |
| Organic / Playful | `expressive` | `balanced` | [STYLE.md](styles/organic-playful/STYLE.md) |
| Swiss / International Typographic | `balanced` | `balanced` | [STYLE.md](styles/swiss-typographic/STYLE.md) |
| Experimental / Artistic | `expressive` | `airy` | [STYLE.md](styles/experimental-artistic/STYLE.md) |
| Minimalist | `quiet` | `airy` | [STYLE.md](styles/minimalist/STYLE.md) |
| Dark / Atmospheric | `quiet` | `airy` | [STYLE.md](styles/dark-atmospheric/STYLE.md) |
| Neo-futuristic | `bold` | `balanced` | [STYLE.md](styles/neo-futuristic/STYLE.md) |
| Collage / Scrapbook | `expressive` | `dense` | [STYLE.md](styles/collage-scrapbook/STYLE.md) |

---

## Style Combination Examples

Combinations are illustrative—never fixed presets. Always assign one Primary style and explicitly bound the Secondary seam:

- **Editorial + Doodle** — Literary magazine layout & serif typography with circled keywords and margin notes ([Example 01](examples/01-literary-journal.md)).
- **Neo-futuristic + Dark / Atmospheric** — Crisp hardware blueprint grid and telemetry on matte carbon with zero neon blobs ([Example 02](examples/02-robotics-dev-platform.md)).
- **Storybook + Organic** — Gouache parchment chapter spreads with warm pill/pebble controls ([Example 03](examples/03-childrens-bedtime-app.md)).
- **Swiss + Minimalist** — 12-column hairline project index given calm gallery whitespace ([Example 04](examples/04-architecture-archive.md)).
- **Brutalist + Experimental** — Thick-bordered high-contrast poster UI with an interactive lineup index stage ([Example 05](examples/05-underground-music-festival.md)).
- **Retro + Collage** — Double-rule vintage menus with taped sleeve arrivals and notched ticket stubs ([Example 06](examples/06-vinyl-coffee-shop.md)).

---

## Installation & Compatibility

Pencilcase keeps **one canonical source of knowledge** (`core/`, `intelligence/`, `styles/`, `references/`) and ships lightweight adapter files under [adapters/](adapters/README.md).

> **Honest status:** All adapter files are structurally validated by `node scripts/validate.mjs`, and every target currently requires **manual copy/symlink setup** (no automated CLI installer or Marketplace listing yet). In-editor runtime testing across every third-party tool is planned for `v0.2.0` / `v1.0.0`.

| Environment | Adapter Format | Project / Global | Setup Guide |
| :--- | :--- | :--- | :--- |
| **Claude Code** | `SKILL.md` (`agentskills.io`) | Project & Global | [adapters/agent-skills/](adapters/agent-skills/README.md) |
| **Google Antigravity** | `SKILL.md` (`agentskills.io`) | Project & Global | [adapters/agent-skills/](adapters/agent-skills/README.md) |
| **Cursor** | `.cursor/rules/*.mdc` | Project (Global via UI) | [adapters/cursor/](adapters/cursor/README.md) |
| **Windsurf** | `.windsurf/rules/*.md` | Project (Global via UI/file) | [adapters/windsurf/](adapters/windsurf/README.md) |
| **GitHub Copilot** | `.github/instructions/*.instructions.md` | Project | [adapters/copilot/](adapters/copilot/README.md) |
| **Cline** | `.clinerules/*.md` | Project & Global folder | [adapters/cline/](adapters/cline/README.md) |
| **Codex CLI, Gemini CLI & Other** | `AGENTS.md` | Project root | [adapters/agents-md/](adapters/agents-md/README.md) |

See [adapters/INSTALL.md](adapters/INSTALL.md) for manual macOS/Linux and Windows PowerShell commands, or run the one-command installer:

```bash
node scripts/install.mjs claude --global        # or: antigravity, cursor, windsurf, copilot, cline, agents-md
```

---

## Usage Examples

Once installed, prompt your coding agent naturally:

```text
Using Pencilcase, design a website for an independent ceramics studio.
```

```text
Use Pencilcase with Brutalist + Experimental for our 3-day indie music festival.
Keep ticket checkout and the mobile schedule dead simple.
```

```text
Run a Pencilcase design QA review on this page. Flag generic patterns and
accessibility issues, and explain what to keep.
```

---

## Repository Structure

```text
pencilcase/
├── core/            # Canonical SKILL.md, philosophy, QC framework, checklist, anti-generic & a11y rules
├── intelligence/    # Project analysis, 7-step selection framework, 12×12 matrix, user modes
├── styles/          # Schema, starter template & 12 independent visual style modules
├── references/      # 12 component/SVG/layout + 4 interaction/motion framework-agnostic guides
├── adapters/        # Lightweight routers & install guides for AI coding environments
├── examples/        # 6 worked project directions + 3 cross-style QA walkthroughs
├── tests/           # Real-world test report & 4 standalone HTML/CSS prototypes
├── scripts/         # Zero-dependency repository validator (scripts/validate.mjs)
└── docs/            # Compatibility research & roadmap
```

---

## Validation

Requires Node.js (zero npm packages):

```bash
node scripts/validate.mjs
```

---

## Contributing & Roadmap

- Contributions welcome! Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request or proposing a new style.
- Planned milestones live in [docs/ROADMAP.md](docs/ROADMAP.md).
- Release history lives in [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE)
