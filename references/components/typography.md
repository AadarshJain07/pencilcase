# Typography Systems

Typography is the single highest-leverage design decision on the web. Before adding borders, gradients, or shadows, let scale, weight, pairing, leading, and measure do the structural work.

---

## Pairing & Scale Strategy by Style Family

| Style Family | Display Role | Body Role | Utility / Meta Role | Key Typographic Move |
| :--- | :--- | :--- | :--- | :--- |
| **Swiss** | Neo-grotesk (`Inter`, `IBM Plex Sans`) | Same family, `400` | Monospace (`tabular-nums`) | Dramatic size jump, tight `-0.035em` display, flush-left |
| **Editorial** | High-contrast serif (`Instrument Serif`, `Newsreader`) | Text serif or warm sans | Tracked uppercase sans/mono | True italics, drop caps, pull quotes, `1.65–1.75` leading |
| **Doodle** | Hand-lettered (`Patrick Hand`, `Fredoka`) | Clean readable sans | Handwritten notes (`Caveat`) | Never set body paragraphs in handwriting! |
| **Brutalist** | Heavy condensed/extended (`Archivo Black`, `Syne`) | Raw monospace (`Space Mono`) | Bracketed uppercase tags | Colliding monumental scale vs. blunt small mono |
| **Storybook** | Warm literary serif (`Fraunces`, `Lora`) | Book serif (`Literata`) | Friendly humanist sans | Decorative drop caps, chapter glyphs, epigraphs |
| **Organic** | Soft plump serif/sans (`Fraunces`, `Bricolage Grotesque`) | Humanist sans (`DM Sans`) | Rounded pill labels | Friendly tight tracking, buoyant rounded warmth |
| **Minimalist** | Quiet sans (`Geist`, `Inter`) or serene serif | Same family, `400` | Subtle small captions | Hierarchy through proportion & space, not heavy bold |
| **Dark / Atmospheric** | Poised serif or crisp sans (`400–500`) | Soft off-white sans | Monospace timecodes | Anti-halation soft ivory ink, generous tracking |
| **Neo-futuristic** | Technical geometric (`Space Grotesk`, `Geist`) | Crisp neutral sans | `JetBrains Mono` (`tabular-nums`) | Calibrated tight headings + readable `≥ 12px` specs |
| **Collage** | Cutout bold display (`Anton`, `Syne`) | Clean readable sans | Typewriter (`Courier Prime`) | Paper-strip headline highlights on solid scraps |
| **Retro** | Era-faithful slab/serif (`Bitter`, `Playfair`) | Legible book serif | Tracked uppercase ledger | Dotted price leaders + period restraint |
| **Experimental** | Expressive variable display | Crisp readable sans (`52–65ch`) | Occasional `vertical-rl` index | Extreme scale contrast + intentional quiet essays |

---

## Universal Engineering Baselines

```css
/* Practical fluid hierarchy anchor */
:root {
  --font-display: ...;
  --font-body: ...;
  --text-body: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --text-display: clamp(2.25rem, 6vw, 5.5rem);
}

h1, h2 { text-wrap: balance; }
p { max-width: 62ch; line-height: 1.65; }
.meta, table, .price { font-variant-numeric: tabular-nums; }
```

- **Font loading:** Load only the weights you actually use (typically 2–4 weights total) with `font-display: swap`.
- **Accessibility:** Never drop body copy below `15px–16px` or utility captions below `12px`. Avoid ultra-thin `100–200` weights for body text or small labels.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Using a single neo-grotesk family with disciplined `700`/`400` weight jumps and `tabular-nums` on an architecture index, creating instant visual authority without decorative fluff.
- **Inappropriate:** Setting multi-sentence paragraphs, form labels, and navigation buttons in a curly handwritten script font, or pairing four unrelated display fonts on the same screen.
