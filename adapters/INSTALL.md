# Quick Installation Guide

Pencilcase keeps **one canonical source of truth** (`core/`, `intelligence/`, `styles/`, `references/`). Every IDE adapter is a thin router that points back to it.

---

## Recommended Setup Strategy

1. **Keep one clone of Pencilcase** somewhere permanent (e.g., `~/.pencilcase` on macOS/Linux, `C:\Users\<you>\pencilcase` on Windows)—*or* add it as a `./pencilcase` folder / Git submodule inside a project if your agent cannot read outside the workspace.
2. **Choose your environment adapter below:**

| Environment | Install Type | Adapter Link |
| :--- | :--- | :--- |
| **Claude Code** | Project or Global (`SKILL.md`) | [agent-skills/README.md](agent-skills/README.md) |
| **Google Antigravity** | Project or Global (`SKILL.md`) | [agent-skills/README.md](agent-skills/README.md) |
| **Cursor** | Project (`.cursor/rules/*.mdc`) or manual Global UI | [cursor/README.md](cursor/README.md) |
| **Windsurf** | Project (`.windsurf/rules/*.md`) or manual Global UI | [windsurf/README.md](windsurf/README.md) |
| **GitHub Copilot** | Project (`.github/instructions/` or `copilot-instructions.md`) | [copilot/README.md](copilot/README.md) |
| **Cline** | Project (`.clinerules/`) or Global UI | [cline/README.md](cline/README.md) |
| **Codex CLI / Gemini CLI / Other** | Project (`AGENTS.md`) | [agents-md/README.md](agents-md/README.md) |

---

## Verify Your Setup

Open your AI coding agent and ask:

> *"Using Pencilcase, analyse a website for an independent bookshop and recommend a visual direction before writing any code."*

A working setup will:
1. Reference the **9-dimension project analysis** rather than jumping straight into HTML/CSS.
2. Recommend a grounded **Primary style** (e.g., `editorial-magazine` or `storybook-illustrated`) and explain why.
3. Avoid defaulting to generic centered hero + purple gradient + 3 identical rounded cards.
