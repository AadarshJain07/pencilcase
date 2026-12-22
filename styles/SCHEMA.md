# Style Module Schema

Every visual style in Pencilcase lives in its own independent directory under `styles/<slug>/`. This separation guarantees that styles can be authored, updated, reviewed, or removed without breaking core knowledge or other styles.

A copy-ready starter lives in [styles/_template/](_template/).

---

## Directory Layout for an Implemented Style

```text
styles/<slug>/
├── style.json         # Required: Structured metadata for selection, pairing & discovery
├── STYLE.md           # Required: Actionable design & implementation guide for AI agents
├── tokens.example.css # Optional: Reference CSS custom properties (framework-agnostic)
└── assets/            # Optional: Small local SVG textures, notes, or visual specimens
```

> Planned styles contain only a stub `README.md` marking `status: planned`. Do not add `style.json` or `STYLE.md` until a style is actively drafted.

---

## `style.json` Specification

```json
{
  "schema_version": "1.0.0",
  "id": "lowercase-kebab-slug",
  "name": "Human-Readable Style Name",
  "status": "draft",
  "version": "0.1.0",
  "summary": "One concise sentence capturing the style's visual soul and structural identity.",
  "selection": {
    "best_for": ["domain or content type"],
    "avoid_for": ["contexts where this style clashes"],
    "tone_tags": ["mood-word"],
    "energy_level": "quiet | balanced | bold | expressive",
    "density": "airy | balanced | dense"
  },
  "compatibility": {
    "pairs_well_with": ["style-slug"],
    "use_caution_with": ["style-slug"],
    "avoid_with": ["style-slug"]
  },
  "aesthetics": {
    "palette_strategy": "Description of surface, ink, and accent approach",
    "typography_strategy": "Display/body/utility pairing direction",
    "layout_strategy": "Grid, alignment, and pacing characteristics",
    "motion_character": "Physical metaphor and timing feel"
  },
  "accessibility_notes": [
    "Key contrast, readability, or motion safeguard specific to this style"
  ],
  "anti_patterns": [
    "Common mistake or cliché when agents attempt this style"
  ]
}
```

### Field Rules

| Field | Required | Notes |
| :--- | :--- | :--- |
| `schema_version` | Yes | Semver string (`"1.0.0"`) |
| `id` | Yes | Must exactly match the directory slug (`a-z`, `0-9`, `-`) |
| `name` | Yes | Display name used in docs and selection outputs |
| `status` | Yes | One of: `"planned"`, `"draft"`, `"stable"`, `"deprecated"` |
| `version` | Yes | Semver string for the style module itself |
| `summary` | Yes | Crisp one-sentence definition (no fluff) |
| `selection` | Yes | Signals consumed by [../intelligence/SELECTION_FRAMEWORK.md](../intelligence/SELECTION_FRAMEWORK.md) |
| `compatibility` | Yes | Slugs consumed by [../intelligence/COMBINATION_MATRIX.md](../intelligence/COMBINATION_MATRIX.md) |
| `aesthetics` | Yes | High-level strategic anchors matching `STYLE.md` |
| `accessibility_notes` | Yes | At least one concrete safeguard |
| `anti_patterns` | Yes | At least two clichés to avoid |

---

## `STYLE.md` Required Sections

Every implemented `STYLE.md` should follow this predictable structure so agents can scan and apply it consistently:

1. **Identity & Point of View** — What makes this style unmistakable; its physical/cultural roots.
2. **When to Use / When to Avoid** — Practical fit guidance.
3. **Layout, Grid & Spatial Rhythm** — Structural moves that make the page *behave* like this style.
4. **Typography** — Pairing direction, scale ratios, weight contrast, and typographic details.
5. **Color & Surface System** — Token roles (surface, ink, muted, border, accent), contrast expectations, and light/dark guidance.
6. **Surface Craft & Signature Details** — Borders, rules, textures, illustration cues, imagery treatment.
7. **Component Adaptations** — How key elements (hero, navigation, cards/lists, buttons, forms, footer) take shape in this style.
8. **Interaction & Motion** — Hover, focus, transitions, and `prefers-reduced-motion` behavior.
9. **Responsive & Accessibility Notes** — How expressive traits simplify gracefully on small screens without breaking contrast or usability.
10. **Common Mistakes / Anti-Patterns** — What a shallow AI imitation looks like vs. the authentic craft.
11. **Pairing Guidance** — How this style leads or acts as a bounded secondary accent.

---

## Versioning & Maintainability

- Changing required fields in `style.json` bumps `schema_version`.
- Individual style updates bump only that style's `version`.
- Keep style instructions **framework-agnostic** (plain CSS concepts, layout logic, typography principles) so they work equally well in HTML/CSS, React, Vue, Svelte, Astro, or Tailwind.
