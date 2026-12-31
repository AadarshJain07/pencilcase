# IDE & Agent Adapters

Pencilcase keeps **one canonical source of design knowledge** inside `core/`, `intelligence/`, `styles/`, and `references/`. Every adapter below is a **lightweight router**—zero duplicated style specs.

> **Quick start:** See [INSTALL.md](INSTALL.md) for cross-platform setup steps and verification prompts.

## Compatibility Matrix

| Adapter | Target Format | Project-Level | Global / User-Level | Status |
| :--- | :--- | :--- | :--- | :--- |
| [agent-skills/](agent-skills/README.md) | `SKILL.md` (`agentskills.io`) | Claude Code: `.claude/skills/pencilcase/`<br>Antigravity: `.agents/skills/pencilcase/` | Claude Code: `~/.claude/skills/pencilcase/`<br>Antigravity: `~/.agents/skills/pencilcase/` or `~/.gemini/config/skills/pencilcase/` | `implemented` *(manual copy/symlink)* |
| [agents-md/](agents-md/README.md) | `AGENTS.md` | `<root>/AGENTS.md` | Not standardized (varies by tool) | `implemented` *(manual copy + path)* |
| [cursor/](cursor/README.md) | `.cursor/rules/*.mdc` | `.cursor/rules/pencilcase.mdc` | Manual paste in Cursor User Rules UI | `implemented` *(manual copy + path)* |
| [windsurf/](windsurf/README.md) | `.windsurf/rules/*.md` *(or `.devin/rules/`)* | `.windsurf/rules/pencilcase.md` | Manual paste in Windsurf global rules | `implemented` *(manual copy + path)* |
| [copilot/](copilot/README.md) | `.github/copilot-instructions.md` & `*.instructions.md` | `.github/instructions/pencilcase.instructions.md` | Not file-standardized | `implemented` *(manual copy + path)* |
| [cline/](cline/README.md) | `.clinerules/*.md` | `.clinerules/01-pencilcase.md` | Cline global rules folder (UI setting) | `implemented` *(manual copy + path)* |

> **Honesty policy:** All adapters above provide real, structurally validated file layouts referencing canonical Pencilcase knowledge, and **require manual setup** (no automated CLI installer is bundled yet). In-editor runtime testing inside each third-party tool depends on the user's local installation.

For format research and architecture decisions, see [../docs/COMPATIBILITY.md](../docs/COMPATIBILITY.md).
