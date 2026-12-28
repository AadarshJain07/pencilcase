# Navigation Systems

Navigation is the spine of usability *and* one of the first cues establishing visual identity. Never paste the exact same translucent top bar with logo-left, 5 centered links, and rounded gradient CTA pill across every style.

---

## Style Adaptations

| Style Family | Structural Form | Visual Treatment |
| :--- | :--- | :--- |
| **Swiss / International Typographic** | Full-width strip aligned to 12-col grid | Wordmark col 1, links pinned to shared column edges, `1px` bottom rule, active `2px` underline |
| **Editorial / Magazine** | Masthead header | Issue/date meta left, centered serif wordmark, minimal links right, collapses to slim sticky bar on scroll |
| **Doodle / Hand-drawn** | Relaxed sketchbook bar | Hand-inked mark left, concise links with SVG squiggle underline on hover/active, offset ink button right |
| **Brutalist** | Rectangular cell grid | Thick `2px–3px` black borders dividing full-height clickable tabs; hover flips cell to solid black/accent |
| **Storybook / Illustrated** | Quiet floating ribbon | Small crest/emblem + concise chapter links resting calmly in upper sky space |
| **Organic / Playful** | Floating pill bar | Soft rounded oat-cream container, friendly wordmark, plump pill CTA right |
| **Minimalist** | Whisper-quiet single line | Brand name left, 2–4 plain text links right, zero box/border/blur until needed |
| **Dark / Atmospheric** | Slim dark translucent strip | `80%` obsidian + subtle `1px` light bottom hairline, hairline-outlined action |
| **Neo-futuristic** | Engineered control bar | Logo + version/status dot left, crisp links center, chamfered/sharp primary CTA right |
| **Collage / Scrapbook** | Clipped folder tabs / label strips | Clean desk strip holding 4–5 paper-tab links with crisp `1px–2px` borders |
| **Retro / Vintage** | Broadsheet header | Micro date/location row, centered crest/masthead, middot (`·`) separated uppercase links |
| **Experimental / Artistic** | Corner-pinned / index drawer | 4-corner viewport anchors or full-screen typographic index drawer (always clearly labeled) |

---

## Interaction, Keyboard, Touch & Responsive Rules

- **Semantics:** Always wrap primary nav in `<nav aria-label="Primary">` using native `<a>` / `<button>` elements. Mark the active page with `aria-current="page"`.
- **Keyboard:** Logical left-to-right `Tab` order; mobile drawer toggles need `aria-expanded`, `aria-controls`, `Escape` to close, and focus return to the trigger.
- **Touch & Mobile:** Keep primary desktop links to **3–5 items**. Collapse cleanly into a clear labeled menu toggle (`Menu` or hamburger + visible text label) below the breakpoint where links would wrap or crowd. Minimum `44×44px` tap targets.
- **Motion:** Keep sticky-header transitions quick (`150ms–250ms`) and calm—never slide or bounce navigation bars awkwardly on every scroll pixel. Honor `prefers-reduced-motion` with instant show/hide.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Adapting a brutalist festival nav into thick-bordered clickable tab cells that invert instantaneously on hover and collapse into a clean high-contrast vertical drawer on mobile.
- **Inappropriate:** Putting a floating frosted-glass pill navbar with a glowing purple CTA on a warm editorial literary journal, or hiding an artist portfolio's only navigation inside an unlabeled cryptic icon with no `aria-label`.
