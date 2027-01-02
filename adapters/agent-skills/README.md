# Agent Skills Adapter (`SKILL.md` — Claude Code & Google Antigravity)

- **Status:** `implemented` (adapter file provided; manual copy/symlink setup required)
- **Format:** [Agent Skills Open Standard](https://agentskills.io) (`SKILL.md` with YAML frontmatter + supporting directories)
- **Adapter file:** [SKILL.md](SKILL.md) (canonical full entry point: [../../core/WORKFLOW.md](../../core/WORKFLOW.md))

---

## Installation Locations

| Environment | Project-Level Path | Global / User-Level Path |
| :--- | :--- | :--- |
| **Claude Code** | `.claude/skills/pencilcase/` | `~/.claude/skills/pencilcase/` |
| **Google Antigravity** | `.agents/skills/pencilcase/` *(legacy `.agent/skills/`)* | `~/.agents/skills/pencilcase/` or `~/.gemini/config/skills/pencilcase/` |

---

## Installation (Single Canonical Source)

Most `agentskills.io` runtimes look for `SKILL.md` at the root of the skill directory. Copy the adapter `SKILL.md` alongside the four knowledge directories—keeping the original repository untouched.

*macOS / Linux (Claude Code, global):*
```bash
mkdir -p ~/.claude/skills/pencilcase
cp /path/to/pencilcase/adapters/agent-skills/SKILL.md ~/.claude/skills/pencilcase/SKILL.md
ln -s /path/to/pencilcase/core ~/.claude/skills/pencilcase/core
ln -s /path/to/pencilcase/intelligence ~/.claude/skills/pencilcase/intelligence
ln -s /path/to/pencilcase/styles ~/.claude/skills/pencilcase/styles
ln -s /path/to/pencilcase/references ~/.claude/skills/pencilcase/references
```

*macOS / Linux (Google Antigravity, global):*
```bash
mkdir -p ~/.gemini/config/skills/pencilcase
cp /path/to/pencilcase/adapters/agent-skills/SKILL.md ~/.gemini/config/skills/pencilcase/SKILL.md
ln -s /path/to/pencilcase/core ~/.gemini/config/skills/pencilcase/core
ln -s /path/to/pencilcase/intelligence ~/.gemini/config/skills/pencilcase/intelligence
ln -s /path/to/pencilcase/styles ~/.gemini/config/skills/pencilcase/styles
ln -s /path/to/pencilcase/references ~/.gemini/config/skills/pencilcase/references
```

*Windows (PowerShell — copy, works without symlink privileges):*
```powershell
$src = "C:\path\to\pencilcase"
$dst = ".\.agents\skills\pencilcase"  # or .\.claude\skills\pencilcase
New-Item -ItemType Directory -Force -Path $dst | Out-Null
Copy-Item "$src\adapters\agent-skills\SKILL.md" "$dst\SKILL.md"
Copy-Item "$src\core","$src\intelligence","$src\styles","$src\references" $dst -Recurse -Force
```

If you prefer symlinks on Windows (Developer Mode or Administrator), replace `Copy-Item ... -Recurse` with `New-Item -ItemType SymbolicLink`.

## Usage Example

> *"Use Pencilcase to design a website for an independent ceramics studio."*
>
> *"Use Pencilcase with the Editorial + Doodle styles to redesign our blog."*

## Limitations

- Manual symlink or copy setup is required (no Marketplace installer or npm CLI is bundled in this repo).
- Vendor-specific frontmatter controls (e.g., Claude Code's `disable-model-invocation`) are intentionally omitted from the shared `SKILL.md` to keep it portable.
- Remember to keep `core/`, `intelligence/`, `styles/`, and `references/` reachable from the installed `SKILL.md`.
