# Compatibility Strategy

AI coding tools do **not** share a single skill or instruction format. Pencilcase treats multi-environment support as an **adapter problem**, never as duplicated content.

---

## Research Findings: Major Instruction & Skill Formats

| Environment / Standard | Native Path(s) | Format & Scoping Mechanics | Key Constraints |
| :--- | :--- | :--- | :--- |
| **Agent Skills Open Standard** (`agentskills.io`) | Varies by client | Folder with `SKILL.md` (YAML frontmatter: `name`, `description`, optional `license`, `compatibility`, `metadata`, `allowed-tools`) + optional `references/`, `scripts/`, `assets/` | Designed for progressive disclosure: metadata loaded at startup, body on demand. Keep vendor-specific keys inside `metadata`. |
| **Claude Code** | `.claude/skills/<name>/SKILL.md` (skills), `CLAUDE.md` (repo instructions) | Consumes Agent Skills standard for skills; plain Markdown for repo context | `SKILL.md` supports optional invocation controls; avoid putting non-standard top-level frontmatter in the shared canonical file. |
| **Google Antigravity** | `.agents/skills/<name>/SKILL.md` (user: `~/.agents/skills/` or `~/.gemini/config/skills/`) | Consumes Agent Skills standard (`SKILL.md` + supporting dirs) | Legacy `.agent/skills/` also recognized for backward compatibility. |
| **AGENTS.md** (universal convention) | `AGENTS.md` (root or nested subdirectories) | Plain Markdown with no rigid schema; hierarchical in monorepos | Shared across Codex CLI, Cursor, Gemini CLI, GitHub Copilot, Cline. Must stay concise to avoid bloating every prompt's context window. |
| **Cursor** | `.cursor/rules/*.mdc` (legacy: `.cursorrules`) | Markdown with YAML frontmatter: `description`, `globs`, `alwaysApply` | Cursor also reads root `AGENTS.md`. `.mdc` enables scoped activation on matching files. |
| **Windsurf** | `.windsurf/rules/*.md` (newer: `.devin/rules/`, legacy: `.windsurfrules`) | Markdown rule files with activation modes (Always On, Model Decision, Glob, Manual) | Stricter per-file character limit (~12,000 characters), so full style modules must not be inlined wholesale. |
| **GitHub Copilot** | `.github/copilot-instructions.md` & `.github/instructions/**/*.instructions.md` | Repo-wide Markdown + path-specific `.instructions.md` with `applyTo` scoping | Best kept concise in repo-wide instructions, pointing agents to modular files. |
| **Cline** | `.clinerules/*.md` (or `.cline/rules/`, legacy single `.clinerules`) | Markdown files merged in alphanumeric order (`01-`, `02-`); optional YAML frontmatter (`description`, `globs`) | Also recognizes `AGENTS.md`, `.cursorrules`, and `.windsurfrules`. |

---

## Architecture Decisions

### 1. Single Source of Truth
All design knowledge lives once in platform-independent Markdown and JSON:
- `core/` — universal principles, philosophy, anti-generic checks, QA, and canonical `SKILL.md`
- `intelligence/` — style selection & blending logic
- `styles/` — independent style modules
- `references/` — component & interaction craft guides

### 2. Progressive Disclosure First
Because several tools enforce strict context budgets (e.g., Windsurf's ~12k character limit per rule file, `AGENTS.md` token-budget best practices), adapters must act as **concise routers**:
- Load the philosophy + selection framework + chosen style module **on demand**.
- Never concatenate all 12 styles into a single giant always-on rule file.

### 3. Strict Frontmatter Hygiene
In `core/WORKFLOW.md`, top-level YAML frontmatter uses only standard `agentskills.io` fields (`name`, `description`, `license`, `compatibility`, `metadata`). Any tool-specific extensions belong exclusively inside `adapters/`.

### 4. Honest Compatibility Status
- Canonical `core/WORKFLOW.md` follows the open `agentskills.io` schema.
- Lightweight adapter files, installation guides (project-level + global where supported), usage examples, and limitations live under [../adapters/](../adapters/README.md). Every adapter requires **manual copy/symlink setup** (no bundled CLI installer or marketplace package). None break or duplicate the canonical knowledge source.
