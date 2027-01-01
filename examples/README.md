# Worked Design Intelligence Examples

These **6 test cases** run the full Pencilcase Design Intelligence pipeline across diverse project types, industry contexts, and all 6 [user control modes](../intelligence/USER_MODES.md).

| # | Project Type | Operating Mode | Direction | File |
| :-: | :--- | :--- | :--- | :--- |
| 01 | Independent Literary Journal | Automatic recommendation | `editorial-magazine` (80%) + `doodle-hand-drawn` (20%) | [01-literary-journal.md](01-literary-journal.md) |
| 02 | Robotics & Hardware Developer Platform | Automatic recommendation | `neo-futuristic` (75%) + `dark-atmospheric` (25%) | [02-robotics-dev-platform.md](02-robotics-dev-platform.md) |
| 03 | Children's Interactive Bedtime App | User-provided references | `storybook-illustrated` (80%) + `organic-playful` (20%) | [03-childrens-bedtime-app.md](03-childrens-bedtime-app.md) |
| 04 | Architecture Practice & Research Archive | Existing website redesign | `swiss-typographic` (75%) + `minimalist` (25%) | [04-architecture-archive.md](04-architecture-archive.md) |
| 05 | Underground Independent Music Festival | Multiple style combinations | `brutalist` (75%) + `experimental-artistic` (25%) | [05-underground-music-festival.md](05-underground-music-festival.md) |
| 06 | Neighborhood Vinyl Shop & Coffee Roaster | Refinement of existing direction | `retro-vintage` (80%) + `collage-scrapbook` (20%) | [06-vinyl-coffee-shop.md](06-vinyl-coffee-shop.md) |

> Notice that every combination follows the coherence rules in [../intelligence/COMBINATION_MATRIX.md](../intelligence/COMBINATION_MATRIX.md)—one clear Primary style, an explicitly named seam for the Secondary style, and concrete anti-generic guardrails tailored to the project.

---

## Design Quality Control Walkthroughs (`qa-reviews/`)

These 3 audits test [../core/QUALITY_CONTROL.md](../core/QUALITY_CONTROL.md) across sharply contrasting styles—demonstrating how QC fixes real defects **without flattening distinct personality**:

| Style Tested | Walkthrough |
| :--- | :--- |
| Swiss / International Typographic | [01-swiss-typographic-audit.md](qa-reviews/01-swiss-typographic-audit.md) |
| Doodle / Hand-drawn | [02-doodle-hand-drawn-audit.md](qa-reviews/02-doodle-hand-drawn-audit.md) |
| Dark / Atmospheric | [03-dark-atmospheric-audit.md](qa-reviews/03-dark-atmospheric-audit.md) |
