# Visual Style Library

Each visual style in Pencilcase is an **independently maintainable module** located in its own folder under `styles/`. All 12 initial styles are currently in `draft` status and conform to [SCHEMA.md](SCHEMA.md); new styles can be authored from [\_template/](_template/).

---

## Initial Style Lineup

| Style | Slug | Status | Files |
| :--- | :--- | :--- | :--- |
| Doodle / Hand-drawn | [`doodle-hand-drawn`](doodle-hand-drawn/README.md) | `draft` | [STYLE.md](doodle-hand-drawn/STYLE.md) · [style.json](doodle-hand-drawn/style.json) |
| Editorial / Magazine | [`editorial-magazine`](editorial-magazine/README.md) | `draft` | [STYLE.md](editorial-magazine/STYLE.md) · [style.json](editorial-magazine/style.json) |
| Retro / Vintage | [`retro-vintage`](retro-vintage/README.md) | `draft` | [STYLE.md](retro-vintage/STYLE.md) · [style.json](retro-vintage/style.json) |
| Brutalist | [`brutalist`](brutalist/README.md) | `draft` | [STYLE.md](brutalist/STYLE.md) · [style.json](brutalist/style.json) |
| Storybook / Illustrated | [`storybook-illustrated`](storybook-illustrated/README.md) | `draft` | [STYLE.md](storybook-illustrated/STYLE.md) · [style.json](storybook-illustrated/style.json) |
| Organic / Playful | [`organic-playful`](organic-playful/README.md) | `draft` | [STYLE.md](organic-playful/STYLE.md) · [style.json](organic-playful/style.json) |
| Swiss / International Typographic | [`swiss-typographic`](swiss-typographic/README.md) | `draft` | [STYLE.md](swiss-typographic/STYLE.md) · [style.json](swiss-typographic/style.json) |
| Experimental / Artistic | [`experimental-artistic`](experimental-artistic/README.md) | `draft` | [STYLE.md](experimental-artistic/STYLE.md) · [style.json](experimental-artistic/style.json) |
| Minimalist | [`minimalist`](minimalist/README.md) | `draft` | [STYLE.md](minimalist/STYLE.md) · [style.json](minimalist/style.json) |
| Dark / Atmospheric | [`dark-atmospheric`](dark-atmospheric/README.md) | `draft` | [STYLE.md](dark-atmospheric/STYLE.md) · [style.json](dark-atmospheric/style.json) |
| Neo-futuristic | [`neo-futuristic`](neo-futuristic/README.md) | `draft` | [STYLE.md](neo-futuristic/STYLE.md) · [style.json](neo-futuristic/style.json) |
| Collage / Scrapbook | [`collage-scrapbook`](collage-scrapbook/README.md) | `draft` | [STYLE.md](collage-scrapbook/STYLE.md) · [style.json](collage-scrapbook/style.json) |

---

## Adding a New Style

1. Copy `styles/_template/` to `styles/<your-slug>/`.
2. Fill out `style.json` conforming strictly to [SCHEMA.md](SCHEMA.md).
3. Author `STYLE.md` covering all 11 required sections.
4. Set `status` to `"draft"` while testing across real briefs, then `"stable"` once verified against [../core/QUALITY_CONTROL.md](../core/QUALITY_CONTROL.md).
5. Update this index table.
