# Contributing to Pencilcase

Thanks for helping make the web less ordinary.

Pencilcase is a zero-dependency Markdown + JSON knowledge system. Contributions—new visual styles, sharper anti-generic checks, worked examples, real-world test reports, and IDE adapter improvements—are welcome.

---

## Core Principles

1. **Keep core knowledge platform-independent.** Never embed vendor-specific paths or frontmatter inside `core/`, `intelligence/`, `styles/`, or `references/`. Tool-specific packaging belongs in `adapters/`.
2. **One style, one folder.** Each visual style lives independently under `styles/<slug>/` and conforms to [styles/SCHEMA.md](styles/SCHEMA.md).
3. **Practical craft over vague adjectives.** Every guideline should help an agent make concrete decisions about layout, scale, spacing, color, contrast, motion, and usability.
4. **Honest compatibility.** Never list an IDE as supported without an implemented adapter under `adapters/` and accurate limitation notes.
5. **Accessibility and responsiveness are non-negotiable.** Distinctive aesthetics must remain legible, keyboard-operable, and usable on narrow mobile viewports.

---

## Adding a New Visual Style

1. Copy `styles/_template/` to `styles/<lowercase-kebab-slug>/`.
2. Fill out `style.json` matching [styles/SCHEMA.md](styles/SCHEMA.md).
3. Author `STYLE.md` covering all 11 required sections.
4. Add a concise `README.md` matching existing style folders.
5. Register the style in `styles/README.md` (and `intelligence/COMBINATION_MATRIX.md` + `scripts/validate.mjs` if updating the compatibility matrix).
6. Run the validator and verify zero errors.

---

## Validating Changes

Before opening a pull request, run the zero-dependency validator (requires Node.js):

```bash
node scripts/validate.mjs
```

It checks:
- Every `styles/*/style.json` and `STYLE.md` against `styles/SCHEMA.md`.
- 144/144 cell parity between `intelligence/COMBINATION_MATRIX.md` and `style.json`.
- All adapter files for valid YAML frontmatter, size budgets, and canonical references.
- All relative Markdown links across the repository.

---

## Pull Request Tips

- Keep PRs focused (one style, one adapter fix, or one documentation improvement at a time).
- Explain *why* a design guideline improves real agent output—bonus points for a small standalone HTML/CSS test or before/after QA note.
- Check spelling, links, and formatting before submitting.
