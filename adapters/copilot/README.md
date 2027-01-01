# GitHub Copilot Adapter

- **Status:** `implemented` (adapter files provided; manual copy + path edit required)
- **Formats:**
  - Repo-wide: [`.github/copilot-instructions.md`](.github/copilot-instructions.md)
  - Path-scoped: [`.github/instructions/pencilcase.instructions.md`](.github/instructions/pencilcase.instructions.md) (uses `applyTo` YAML frontmatter)

---

## Installation Locations

| Scope | Path | Notes |
| :--- | :--- | :--- |
| **Project-level (repo-wide)** | `<project-root>/.github/copilot-instructions.md` | Always included for Copilot Chat in that repo |
| **Project-level (path-scoped)** | `<project-root>/.github/instructions/pencilcase.instructions.md` | Recommended to limit noise to UI/CSS files |
| **Global** | VS Code / JetBrains Copilot user settings | Not file-standardized; prefer project-level |

---

## Installation

Choose **either** repo-wide **or** path-scoped (you don't need both):

*Windows (PowerShell):*
```powershell
# Path-scoped (recommended)
New-Item -ItemType Directory -Force -Path .\.github\instructions | Out-Null
Copy-Item "C:\path\to\pencilcase\adapters\copilot\.github\instructions\pencilcase.instructions.md" ".\.github\instructions\pencilcase.instructions.md"
```

*macOS / Linux:*
```bash
mkdir -p .github/instructions
cp /path/to/pencilcase/adapters/copilot/.github/instructions/pencilcase.instructions.md .github/instructions/pencilcase.instructions.md
```

Replace `<PENCILCASE_PATH>` with your local Pencilcase directory (recommended: `./pencilcase` inside the repo so Copilot can read referenced files directly).

## Usage Example

> *"Use Pencilcase to design an accessible Swiss / Minimalist archive page for these projects."*

## Limitations

- Manual setup required; no VS Code extension packaging yet.
- Copilot cannot read paths outside the current workspace in most setups—prefer placing or submoduling Pencilcase inside the repo when using Copilot.
