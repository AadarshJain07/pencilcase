# Universal `AGENTS.md` Adapter

- **Status:** `implemented` (adapter file provided; manual copy + path edit required)
- **Format:** Plain Markdown `AGENTS.md` (no rigid schema; hierarchical in monorepos)
- **Adapter file:** [AGENTS.md](AGENTS.md)
- **Compatible Environments:** OpenAI Codex CLI, Cursor, Gemini CLI, GitHub Copilot, Cline, and other `AGENTS.md`-aware tools.

---

## Installation Locations

| Scope | Path |
| :--- | :--- |
| **Project-level** | `<project-root>/AGENTS.md` (or nested package directory) |
| **Global** | Varies by tool (not standardized across all `AGENTS.md` consumers; prefer project-level or symlink to a shared `~/.pencilcase` knowledge root) |

---

## Installation

1. Copy [AGENTS.md](AGENTS.md) into your project root (or append its contents to your existing `AGENTS.md`).
2. Replace `<PENCILCASE_PATH>` with your actual local path to Pencilcase (e.g., `./pencilcase` or `~/.pencilcase`).

*macOS / Linux:*
```bash
cp /path/to/pencilcase/adapters/agents-md/AGENTS.md ./AGENTS.md
```

*Windows (PowerShell):*
```powershell
Copy-Item "C:\path\to\pencilcase\adapters\agents-md\AGENTS.md" ".\AGENTS.md"
```

## Usage Example

> *"Design a landing page for our audio synth plugin using Pencilcase."*

## Limitations

- `AGENTS.md` is loaded automatically into context on many agents, so this adapter intentionally stays concise and **points** to canonical files rather than inlining all 12 style specs.
- Agents running in strict sandboxes without filesystem access outside the workspace must keep a copy or submodule of Pencilcase inside the repository (`./pencilcase`).
