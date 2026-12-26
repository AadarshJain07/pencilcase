# Brutalist

## 1. Identity & Point of View

Inspired by raw poured-concrete architecture, punk flyers, and early unvarnished web pages, Brutalist design rejects polite polish. It puts the **skeleton on the outside**: thick solid borders, stark high-contrast colors, monumental typography, and unapologetic functional honesty.

Visual identity pillars:
- **Anti-corporate rawness:** Looks made by humans with an opinion, never sanitized by a committee.
- **Structural transparency:** Every box edge, table rule, and link feels heavy and tangible.
- **Intentional tension:** Monumental scale collides directly with tiny utilitarian monospace metadata.

---

## 2. When to Use / When to Avoid

- **Use when:** Launching indie music/art events, creative developer portfolios, street/culture brands, manifestos, experimental products, or bold editorial campaigns.
- **Avoid when:** Users expect calm reassurance (medical, therapy, banking), gentle nostalgia, or child-friendly warmth.

---

## 3. Layout, Grid & Spatial Rhythm

- Frame the page with **exposed `2px`–`4px` solid black borders** forming contiguous, collapsed panels (like a concrete bento wall or printed manifesto sheet—no airy floating card clouds).
- Embrace **asymmetric tension**: let a giant headline break across the full viewport width while a cramped monospace specs column hugs the right edge.
- Use hard **zero-blur offset shadows** (`box-shadow: 6px 6px 0 #000`) to give key blocks punchy stamped depth.
- Mix dense ticker/marquee strips (`1px`–`3px` borders, scrolling or static uppercase text) with stark oversized poster bands.
- Enforce `border-radius: 0px` globally.

---

## 4. Typography

- **Display:** Monumental heavy grotesk, wide extended, or condensed sans (`Syne`, `Archivo Black`, `Space Grotesk`, `Anton`, or bold system sans fallback) set at `clamp(3rem, 11vw, 9rem)` with `line-height: 0.88` and `letter-spacing: -0.04em`.
- **Body / utility:** Raw monospace (`JetBrains Mono`, `Space Mono`, `IBM Plex Mono`, `Courier New`) or crisp unstyled grotesque at `0.9375rem`–`1rem` with `line-height: 1.45`.
- Lean into **stark uppercase labels**, bracketed tags (`[LIVE]`, `[04]`, `[READ MORE]`), and bold underlines.
- Don't force fake neatness—intentional rag and dramatic scale leaps create raw energy.

---

## 5. Color & Surface System

Commit to **flat, unblended, high-voltage color**—zero gradients:

| Role | Raw Monochrome | Acid / Signal Concrete |
| :--- | :--- | :--- |
| Ground | `#FFFFFF` or `#EAEAEA` | `#E8E6DF` (raw concrete) |
| Panel surface | `#FFFFFF` | `#FFFFFF` or `#000000` |
| Ink & borders | `#000000` | `#000000` |
| Accent 1 | Signal Red `#FF2E00` or Yellow `#FFE500` | Acid Lime `#BFFF00` or Safety Orange `#FF4F00` |
| Accent 2 (optional) | Electric Blue `#002BFF` | Hot Pink `#FF2D95` (sparingly) |

Always verify ink on neon/acid backgrounds (`#000000` ink on `#BFFF00` / `#FFE500` passes easily; `#FFFFFF` on neon fails).

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Stark flat solids, optional subtle **halftone dot grids**, exposed **1px graph-paper rulings**, or raw diagonal hazard stripes used strictly as tiny structural accents.
- **Illustrations & imagery:** High-contrast black-and-white photography, raw uncropped aspect ratios, thick `2px`–`4px` black frames, optional duotone/threshold treatments. Place blunt monospace captions directly inside thick-bordered caption bars beneath images.

---

## 7. Component Adaptations

- **Navigation:** Thick-bordered top bar split into rectangular **full-height tab cells** separated by vertical `2px` black borders. Hovering a cell flips it to solid black with white text (or accent fill). No delicate floating transparent navs.
- **Hero section approaches:**
  1. *Manifesto poster:* Edge-to-edge giant headline overflowing into the border frame, paired with a blunt one-line subhead, hard-bordered CTA button, and raw ticker strip at the bottom.
  2. *Split console:* Asymmetric 60/40 thick-bordered split—huge display block on one side, raw stacked monospace directory + thumbnail plate on the other.
- **Content presentation:** Contiguous thick-bordered grid cells, **raw HTML-inspired data tables** with heavy `2px` rules, stacked numbered list rows (`01 / ...`), or slightly rotated stamped labels.
- **Buttons and controls:** Thick-bordered rectangular blocks (`border: 3px solid #000; box-shadow: 4px 4px 0 #000`). On hover/active, snap the button down-right (`transform: translate(4px, 4px); box-shadow: 0 0 0 #000`) for a tactile physical stamp feel. Form inputs use heavy `2px` borders, zero radius, stark focus fill swaps.
- **Footer:** Heavy black block inverted footer with oversized closing statement, blunt monospace sitemap rows, and raw copyright line.

---

## 8. Interaction & Motion

- **Physical metaphor:** A heavy industrial toggle switch, rubber stamp, or terminal blink.
- **Timing & easing:** Ultra-snappy (`0ms`–`120ms`, `steps()` or crisp linear/ease-out). No floaty fades or soft springs.
- **Signature interactions:**
  - Instant background/ink color inversion on hover.
  - Tactile offset shadow collapse on button press (`translate(4px, 4px)`).
  - Hard-edged image swap or crisp border thickness jump on focus/hover.
- **Reduced motion:** Stop any marquee/ticker scrolling and provide instant crisp color/border state changes.

---

## 9. Responsive & Accessibility Notes

- **Responsive collapse:** Heavy bordered multi-column panels collapse into a bold single vertical stack with shared `2px` horizontal rules (avoid doubled `4px` borders where panels meet). Ensure oversized headlines use `clamp()` + `overflow-wrap: break-word` so they never force horizontal page scroll.
- **Accessibility:**
  - Raw aesthetic does *not* excuse unreadable contrast—never put red on pure blue or neon yellow text on white.
  - Provide unmistakable keyboard focus (`outline: 3px solid #002BFF; outline-offset: 2px`).
  - Keep buttons, forms, and landmarks genuinely semantic and easy to operate.

---

## 10. Common Mistakes / Anti-Patterns

- **Usability sabotage:** Intentionally overlapping body text, hiding nav links, or causing horizontal overflow so the site feels "edgy."
- **Neo-brutalist SaaS cliché:** Copying soft pastel cards with cute rounded corners, tiny black outlines, and generic SaaS illustrations while keeping a boring template layout.
- **Strobing chaos:** Gratuitous blinking animations or 6 clashing neon hues at once.

---

## 11. Pairing Guidance

- **As primary:** Leads bold structure, heavy borders, and contrast; pairs strongly with **Swiss / International Typographic** grid rigor, **Doodle / Hand-drawn** raw zine sketches, or **Collage / Scrapbook** cut-paper cutouts.
- **As secondary:** Lends punchy hard-shadow CTAs or raw monospace metadata bars to **Editorial / Magazine** or **Retro / Vintage** sites.
