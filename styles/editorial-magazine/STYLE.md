# Editorial / Magazine

## 1. Identity & Point of View

Inspired by independent print quarterlies, literary journals, and architectural monographs, Editorial / Magazine treats scrolling as **turning through curated spreads**. Every section changes pace—a loud full-bleed cover gives way to a quiet essay column, a sudden pull quote, a diptych photo spread, and an index.

Visual identity pillars:
- **Voice through serif contrast:** Display typography feels authored and literary.
- **Pacing over uniformity:** No two consecutive bands share the exact same layout silhouette.
- **Print artifacts translated for screen:** Mastheads, folios, kickers, drop caps, photo credits, and hairline rules.

---

## 2. When to Use / When to Avoid

- **Use when:** Content has a strong narrative, photography, essays, interviews, case studies, cultural credibility, or premium craft positioning.
- **Avoid when:** Building dense operational tables, real-time monitoring tools, or ultra-casual toy apps where literary polish feels stiff.

---

## 3. Layout, Grid & Spatial Rhythm

- Use a **12-column editorial grid** with generous page margins (`clamp(20px, 5vw, 72px)`) and intentionally varied band structures:
  - **Cover band:** Full-bleed or asymmetric 7/5 split hero.
  - **Essay band:** Narrow reading column (`6–7` cols, `60–68ch`) flanked by an open rail containing **marginalia, pull quotes, or numbered notes**.
  - **Gallery/diptych band:** Offset heights (`aspect-[4/5]` beside a shorter `aspect-[4/3]` aligned bottom or top).
  - **Breaker band:** Full-width oversized italic pull quote bounded by thin `1px` top/bottom rules.
- Reserve **generous vertical breathing room** (`clamp(4rem, 9vw, 8rem)`) between major chapters so readers feel the pause between spreads.
- Keep corners predominantly sharp (`0px`–`2px`) to honor cut paper and printed photography.

---

## 4. Typography

- **Display serif:** High-contrast transitional or editorial serif (`Playfair Display`, `Instrument Serif`, `Newsreader`, `Cormorant Garamond`, `Gloock`). Leverage *true italics* for emphasis, subtitles, and pull quotes.
- **Body copy:** Highly legible text serif (`Source Serif 4`, `Lora`, `Gelasio`) **or** clean neutral sans (`Public Sans`, `Work Sans`, `Instrument Sans`) at `1.0625rem`–`1.125rem` with `line-height: 1.65`.
- **Metadata / folios / kickers:** Small crisp sans or monospace (`0.75rem`, uppercase, `letter-spacing: 0.08em–0.12em`) for issue numbers, reading time, author bylines, and photo credits.
- **Editorial flourishes:** Optional `::first-letter` drop cap spanning 2–3 lines on opening paragraphs; hanging punctuation (`hanging-punctuation: first last` where supported); balanced headlines (`text-wrap: balance`).

---

## 5. Color & Surface System

**Take colours from the subject first** (e.g., sea-glass grey for coastal journalism, ink navy for politics, crisp stark white for fashion photography). These four options are starting directions—not defaults:

| Option | Ground | Primary Ink | Muted Ink | Rule | Accent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Crisp Gallery Press** | `#FFFFFF` (bright coated stock) | `#121212` | `#555555` | `#DEDEDE` | Ink Blue `#1B437A` |
| **Evening Monograph** | `#141517` (deep charcoal) | `#F0ECE4` | `#B2ACA2` | `#34363A` | Terracotta `#D47A5E` |
| **Cool Broadsheet** | `#EEF2F5` (cool rag blue-grey) | `#171C22` | `#4E5863` | `#CBD4DC` | Crimson `#9E1F2A` |
| **Uncoated Alabaster** | `#FAF8F4` (warm paper) | `#1A1816` | `#5A544C` | `#D8D1C5` | Deep Forest `#1F4334` |

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Mostly clean matte paper planes. Optional ultra-subtle CSS paper grain (≤ `3%` opacity) on hero/breaker bands only. Separate sections with hairline `1px` rules and double-rule masthead borders (`border-top: 3px double`).
- **Illustrations & imagery:** Treat photographs as **art-directed plates**. Mix portrait (`3:4`, `4:5`) and wide (`16:10`, `21:9`) ratios deliberately. Include crisp micro-captions beneath photos (*"Fig. 02 — Morning studio light, Lisbon."*). Avoid stock-photo clichés with forced smiles and saturated teal-orange filters.

---

## 7. Component Adaptations

- **Navigation:** Classic **masthead** header—issue/edition tag on left, centered refined serif wordmark, minimal links and search/menu trigger on right, sitting above a crisp horizontal rule. On scroll, collapse gracefully into a slim pinned utility strip.
- **Hero section approaches:**
  1. *Broadsheet cover:* Large centered or left-aligned serif masthead + thin rule metadata strip (`Issue 04 · Autumn · Essays`) + asymmetric split lead story with portrait photography.
  2. *Split bleed:* Text column on warm paper (kicker, italicized display headline, deck, byline) beside a full-height edge-bleeding photograph.
- **Content presentation:** Mix lead-story featurettes, **numbered TOC/index lists** separated by hairlines, compact multi-column story strips (varying thumbnail aspect ratios), and open-air pull quotes. Minimize rectangular bordered cards.
- **Buttons and controls:** Understated and typographic—text links with delicate `1px` underline offset, subtle rectangular outlined buttons (`border: 1px solid currentColor; border-radius: 0`), or compact solid-ink primary buttons (`border-radius: 0` or `2px`). Form inputs use clean bottom-only rules with italic/uppercase labels.
- **Footer:** Structured like a **magazine colophon**—masthead repeat, newsletter subscription line with bottom-border input, editorial credits, issue archive links, and crisp rule divisions.

---

## 8. Interaction & Motion

- **Physical metaphor:** Turning heavy matte paper or placing a print calmly on a table.
- **Timing & easing:** Graceful, unhurried deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`, `400ms–700ms`).
- **Signature interactions:**
  - Headline underline sweeps gently from left to right on hover.
  - Photography inside framed plates zooms subtly (`scale(1.03)` over `600ms`) without moving the frame boundary.
  - Subtle reading-progress hairline along the top edge of long-form articles.
- **Reduced motion:** Disable scale/slide transitions; preserve clean underline/color state changes.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Marginalia and side captions tuck inline cleanly below their corresponding paragraph or image on tablet/mobile. Asymmetric diptychs stack with varied spacing to keep rhythm alive.
- **Accessibility:**
  - Keep italic display serifs large enough (`≥ 1.5rem`) so hairline strokes never break up on low-DPI displays.
  - Use semantic `<article>`, `<figure>`, `<figcaption>`, `<blockquote>`, and `<time>` elements.
  - Ensure all links remain visually distinguishable from body text (underline or clear contrast + weight).

---

## 10. Common Mistakes / Anti-Patterns

- **Serif-swapped SaaS:** Keeping generic rounded cards, glowing badges, and centered 3-column feature grids, and only swapping `Inter` to `Playfair Display`.
- **Wall-of-text fatigue:** Forgetting pull quotes, kickers, subheads, and visual breaks in long essays.
- **Tiny illegible serifs:** Setting body text to thin, condensed serif weights at `13px`.
- **Over-crowding:** Packing too many boxed widgets into every margin, destroying the sense of curated luxury.

---

## 11. Pairing Guidance

- **As primary:** Pairs beautifully with **Doodle / Hand-drawn** (editorial margin notes, circled words, sketched arrows), **Swiss / International Typographic** (crisp TOC/index grids), or **Retro / Vintage** (archival print patina).
- **As secondary:** Brings refined serif display moments and pull-quote pacing to **Minimalist** or **Dark / Atmospheric** builds.
