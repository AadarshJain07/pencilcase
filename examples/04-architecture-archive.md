# Example 04 — Architecture Practice & Research Archive ("Keller & Sato")

**User Prompt:** *"Redesign our existing architecture studio website. Right now it's a slow, generic template with centered hero text, blurry overlay titles on photos, and messy rounded cards. Keep our project routes and research papers."*

**Operating Mode:** Existing website redesign

---

## Step 1 — Project Brief Profile (9 Dimensions)
- **Purpose:** Showcase built architectural work and publish urban-research papers; attract institutional and cultural commissions.
- **Audience:** Museum boards, civic planners, design peers, and discerning private clients.
- **Industry / Context:** Architecture & spatial research. *Current site pain points:* slow blurry hero overlays, generic rounded cards, poor photo framing, weak hierarchy.
- **Brand Personality:** Architectural, disciplined, timeless, objective, calm.
- **Content Type:** High-resolution architectural photography, floor plans/drawings, tabular project indices (year, location, area, status), research PDFs/articles.
- **Functional Needs:** Preserve existing routes (`/projects`, `/research`, `/practice`, `/contact`), filterable/scannable project index, crisp fast image presentation.
- **Technical Constraints:** Existing multi-page site routes preserved; optimize imagery; strong mobile readability.
- **Existing References:** Existing website structure & content inventory (**keep IA/routes; replace generic visual shell**).
- **Desired UX:** Entering a quiet, sunlit architectural monograph—every project photographed cleanly and indexed effortlessly.

## Step 2 — Candidate Styles Evaluated
- **`swiss-typographic` (Strongest match):** Solves the messy card problem with an objective grid, tabular project index, and flush-left clarity.
- **`minimalist` (Strong complement):** Brings calm gallery breathing room so architectural photography dominates.
- **`editorial-magazine` (Runner-up):** Works well for essays, slightly more decorative than needed for a disciplined research-driven practice.
- **`brutalist` / `collage-scrapbook` (Filtered out):** Too loud/chaotic for institutional calm.

## Steps 3–4 — Selected Direction & Compatibility Check
- **Primary Style:** [`swiss-typographic`](../styles/swiss-typographic/STYLE.md) (75%) — owns 12-column mathematical grid, flush-left neo-grotesk hierarchy, hairline rules, and tabular project/research directory.
- **Secondary Style:** [`minimalist`](../styles/minimalist/STYLE.md) (25%) — matrix rating: **`P` (Pairs well)**.
- **Explicit Seam:** `minimalist` expands the vertical whitespace, strips out all non-essential borders/chrome around photography, and restricts the palette to pure architectural neutral—eliminating Swiss poster loudness.

## Step 5 — Reasoning (Before → After Redesign)
- *Before:* Centered hero with blurry photo text overlay → *After:* Asymmetric white-paper split header with crisp title + sharp full-bleed un-overlaid photograph below.
- *Before:* Rounded shadowed project cards → *After:* Open gallery plates paired with a hairline-ruled tabular index (`Year · Project · Location · Typology · m²`).
- *Before:* Cluttered multi-color badges → *After:* Pure monochrome ground + black ink + whisper-quiet single accent dot for active filters.

## Step 6 — Creative Thesis
> *A quiet Swiss architectural monograph rendered on screen—razor-aligned project tables, uncropped daylight photography matted in generous whitespace, and zero ornamental noise.*

## Step 7 — Project-Specific Design Instructions
- **Palette & Tokens:** Paper `#F8F8F6`, primary ink `#111111`, muted metadata `#545450` (≥ 4.5:1), hairline rule `#DDDDD8`, single optional accent `#0B4F9C` (cobalt—used sparingly on active nav/focus).
- **Typography:** Single neo-grotesk family (`IBM Plex Sans` or `Inter`) across `400`/`500`/`600`, `tabular-nums` on every year/area/coordinate, flush-left rag-right everywhere.
- **Layout Blueprint:**
  1. Slim top nav aligned to column edges (`Keller & Sato` col 1; `Projects · Research · Practice · Contact` cols 6–12).
  2. Asymmetric opening band: concise left statement (`max 2 lines`) + open whitespace + full-width un-overlaid lead photograph with crisp caption *outside* the bottom edge.
  3. Selected Works gallery (strict `0px` radius, varied `4:3` and `3:4` plates with generous space).
  4. Full-width hairline-ruled tabular Project & Research Index linking straight to preserved existing routes.
  5. Quiet single-rule footer with studio addresses and archive links.
- **Interaction & Motion:** Crisp minimal transitions (`150ms–220ms`); subtle opacity/underline shift on index rows; zero parallax or fade-up lag.
- **Responsive & Accessibility:** Index rows stack neatly (title + year top, metadata below); crisp `2px` offset focus outlines; zero clipped text on `360px` screens.
- **Anti-Generic Guardrails:** Zero text overlaid on photographs, zero rounded cards, zero decorative drop shadows.
