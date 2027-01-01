# Cline Adapter (`.clinerules/*.md`)

- **Status:** `implemented` (adapter file provided; manual copy + path edit required)
- **Format:** Numbered Markdown rule files under `.clinerules/` (alphanumeric load order; optional YAML frontmatter with `description` and `globs`)
- **Adapter file:** [.clinerules/01-pencilcase.md](.clinerules/01-pencilcase.md)

---

## Installation Locations

| Scope | Path | Notes |
| :--- | :--- | :--- |
| **Project-level** | `<project-root>/.clinerules/01-pencilcase.md` (also recognizes `.cline/rules/`) | Toggleable directly in Cline's Rules panel |
| **Global** | Cline global rules folder (configured in Cline settings UI, e.g. `Documents/Cline/Rules/`) | Manual copy |

Cline also recognizes `AGENTS.md` (see [../agents-md/README.md](../agents-md/README.md)).

---

## Installation

*macOS / Linux:*
```bash
mkdir -p .clinerules
cp /path/to/pencilcase/adapters/cline/.clinerules/01-pencilcase.md .clinerules/01-pencilcase.md
```

*Windows (PowerShell):*
```powershell
New-Item -ItemType Directory -Force -Path .\.clinerules | Out-Null
Copy-Item "C:\path\to\pencilcase\adapters\cline\.clinerules\01-pencilcase.md" ".\.clinerules\01-pencilcase.md"
```

Replace `<PENCILCASE_PATH>` with your local Pencilcase path (e.g., `./pencilcase` or `~/.pencilcase`).

## Usage Example

> *"Using Pencilcase, refine our existing site's warm vintage aesthetic without breaking the menu layout."*

## Limitations

- Manual file placement and `<PENCILCASE_PATH>` replacement are required.
- Toggle the rule off in Cline's Rules panel when working exclusively on non-UI backend tasks to conserve tokens.
