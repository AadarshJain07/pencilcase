# Windsurf Adapter (`.windsurf/rules/*.md`)

- **Status:** `implemented` (adapter file provided; manual copy + path edit required)
- **Format:** Modular Markdown rule file (`.windsurf/rules/*.md`; newer versions also recognize `.devin/rules/*.md`, legacy root `.windsurfrules`)
- **Adapter file:** [.windsurf/rules/pencilcase.md](.windsurf/rules/pencilcase.md)

---

## Installation Locations

| Scope | Path | Notes |
| :--- | :--- | :--- |
| **Project-level** | `<project-root>/.windsurf/rules/pencilcase.md` (or `.devin/rules/pencilcase.md`) | Recommended |
| **Global** | Windsurf global rules file (`~/.codeium/windsurf/memories/global_rules.md` or Windsurf Rules UI) | Manual paste; subject to character limit |

---

## Installation

*macOS / Linux:*
```bash
mkdir -p .windsurf/rules
cp /path/to/pencilcase/adapters/windsurf/.windsurf/rules/pencilcase.md .windsurf/rules/pencilcase.md
```

*Windows (PowerShell):*
```powershell
New-Item -ItemType Directory -Force -Path .\.windsurf\rules | Out-Null
Copy-Item "C:\path\to\pencilcase\adapters\windsurf\.windsurf\rules\pencilcase.md" ".\.windsurf\rules\pencilcase.md"
```

Replace `<PENCILCASE_PATH>` with your local Pencilcase directory (e.g., `./pencilcase` or `~/.pencilcase`). Set the rule activation mode in Windsurf's UI (recommended: *Model Decision* or *Glob* matching `*.{html,css,jsx,tsx,vue,svelte,astro}`).

## Usage Example

> *"Build the homepage for our independent coffee roaster following Pencilcase."*

## Limitations

- Windsurf enforces a strict per-file character limit (~12,000 characters). This adapter is intentionally compact (~1,300 characters) and routes on-demand to the canonical files rather than duplicating them.
- If Windsurf cannot read files outside the workspace, place Pencilcase inside the project (`./pencilcase`).
