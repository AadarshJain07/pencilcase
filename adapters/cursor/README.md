# Cursor Adapter (`.cursor/rules/*.mdc`)

- **Status:** `implemented` (adapter file provided; manual copy + path edit required)
- **Format:** `.mdc` Markdown with YAML frontmatter (`description`, `globs`, `alwaysApply`)
- **Adapter file:** [.cursor/rules/pencilcase.mdc](.cursor/rules/pencilcase.mdc)

---

## Installation Locations

| Scope | Path | Notes |
| :--- | :--- | :--- |
| **Project-level** | `<project-root>/.cursor/rules/pencilcase.mdc` | Recommended; glob-scoped to UI/styling files |
| **Global** | Cursor User Rules UI (Settings → Rules) | Paste the body of `pencilcase.mdc` manually; Cursor does not load a global `.mdc` folder by default |

Cursor also recognizes root-level `AGENTS.md` (see [../agents-md/README.md](../agents-md/README.md)).

---

## Installation

*macOS / Linux:*
```bash
mkdir -p .cursor/rules
cp /path/to/pencilcase/adapters/cursor/.cursor/rules/pencilcase.mdc .cursor/rules/pencilcase.mdc
```

*Windows (PowerShell):*
```powershell
New-Item -ItemType Directory -Force -Path .\.cursor\rules | Out-Null
Copy-Item "C:\path\to\pencilcase\adapters\cursor\.cursor\rules\pencilcase.mdc" ".\.cursor\rules\pencilcase.mdc"
```

Replace `<PENCILCASE_PATH>` with your local Pencilcase directory (e.g., `./pencilcase` or `~/.pencilcase`).

## Usage Example

Edit any `.tsx`, `.html`, `.css`, `.vue`, `.svelte`, or `.astro` file and ask Cursor:
> *"Redesign this landing page using Pencilcase so it feels like an editorial magazine instead of a generic SaaS template."*

## Limitations

- Manual setup required; replace `<PENCILCASE_PATH>` with a readable path inside Cursor's workspace if Cursor cannot read outside the project root.
- Keep `alwaysApply: false` (default) so Pencilcase only activates on UI/styling work and doesn't consume tokens on backend tasks.
