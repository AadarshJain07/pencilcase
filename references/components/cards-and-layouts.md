# Cards and Information Layouts

The most common AI web cliché is wrapping *every* piece of content in a rounded shadowed card. Often, **omitting the card box completely** produces a sharper, more distinctive, easier-to-scan layout.

---

## When to Use Cards — and When Not To

| Content Need | Better Alternative to Default Cards | When a Framed Container Makes Sense |
| :--- | :--- | :--- |
| Articles, projects, links, changelogs | Hairline-ruled horizontal index rows (`border-bottom: 1px solid`) | When comparing distinct independent objects with images + prices/actions |
| Feature descriptions (3–4 short points) | Open typographic columns aligned to a grid with top rules or numbers (`01`, `02`) | Rarely—only in contiguous grid walls (`brutalist`, `neo-futuristic`) |
| Pricing, specs, schedules | Clean semantic `<table>` or dotted-leader menu ledger (`retro-vintage`) | Contiguous bordered tiers with distinct highlight polarity |
| Testimonials / quotes | Large editorial `<blockquote>` with crisp rule and attribution | Short curated quote slips in `collage-scrapbook` / `doodle-hand-drawn` |

---

## Style Adaptations When Containers Are Used

- **Swiss:** Strict `0px` radius, zero shadow, `gap: 1px` collapsed gridlines (`background` rule color behind sharp white cells).
- **Editorial:** Image plates with sharp `0px–2px` corners and captions *outside* the frame—rarely boxed text cards.
- **Doodle:** Organic uneven `border-radius`, `2px` ink stroke, solid `3px 3px 0` offset ink shadow.
- **Brutalist:** Thick `2px–3px` solid black frame, `0px` radius, hard `6px 6px 0` offset shadow, blunt uppercase tags.
- **Storybook:** Double-ruled parchment bookplates (`border` + `outline-offset: 4px`) with arch-top vignette windows.
- **Organic:** Flat warm color-blocked soft cards (`border-radius: 28px`), zero blurry drop shadow, generous padding.
- **Dark / Atmospheric:** Elevated matte surface hex + razor-thin `1px` light rim border (`rgba(255,255,255,0.10)`).
- **Neo-futuristic:** Hairline-divided modular bento cells with subtle `+` corner registration ticks.
- **Collage:** Polaroid frames, notched ticket stubs, lightly tilted (`-2deg` to `2deg`) taped index cards with crisp low-spread shadows.
- **Retro:** Crisp `1px` framed catalog plates with numbered corner tags and centered italic captions.

---

## Operational Dashboards & App UIs

Landing-page advice ("omit cards", "add dramatic whitespace") does **not** apply rigidly to dense operational tools, admin consoles, or SaaS dashboards. For application shells:
- Compact sidebars, KPI strips, and bordered data panels are **functional necessities**, not generic clichés.
- Apply style craft through **palette polarity, crisp `1px` collapsed dividers (`gap: 1px`), `tabular-nums`, keyboard focus states, and tight hierarchy**—avoiding bloated drop shadows and glowing neon borders.

---

## Keyboard, Touch & Responsive Rules

- **Whole-card links:** If a card is clickable, avoid wrapping giant blocks of text/buttons inside a single `<a>` (noisy for screen readers). Instead, place the `<a>` on the heading with a stretched pseudo-element (`::after`), keeping any secondary buttons independently focusable.
- **Responsive grids:** Use intrinsic CSS Grid (`grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))`) so cards never squish awkwardly or overflow narrow screens.
- **Motion:** Subtle tactile lift or border illumination on hover only; straighten tilted collage/doodle cards to `rotate(0deg)` smoothly. Zero wobble under `prefers-reduced-motion`.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Rendering an architecture archive as a crisp hairline-ruled project table (`Year · Name · Location · Area`), letting photography stand unboxed on the page.
- **Inappropriate:** Putting a small icon circle, bold title, two lines of text, and `"Learn more →"` inside six identical `rounded-2xl shadow-md` white boxes on a light grey background.
