# Hero Compositions

The hero sets the entire site's silhouette in the first 3 seconds. If every hero uses **centered eyebrow badge + headline + subtitle + 2 pill buttons**, every site looks identical—regardless of font or color.

---

## Six Structural Hero Archetypes

| Archetype | Silhouette | Best-Fit Styles |
| :--- | :--- | :--- |
| **Poster Split** | Giant flush-left display headline (cols 1–8) + metadata/summary rail (cols 9–12) + sharp image band below | `swiss-typographic`, `neo-futuristic`, `brutalist` |
| **Broadsheet Cover** | Asymmetric text column (kicker, italic display, deck, byline) beside tall portrait photo plate | `editorial-magazine`, `retro-vintage` |
| **Annotated Idea Board** | Expressive headline with one circled/highlighted word + sketched arrow to CTA + taped photo/doodle cluster | `doodle-hand-drawn`, `collage-scrapbook` |
| **Atmospheric Bleed** | Full-viewport moody image dissolving smoothly into dark ground, refined headline in lower-left scrim | `dark-atmospheric`, `experimental-artistic` |
| **Matted Centerpiece** | One quiet photograph or object framed by expansive blank canvas + whisper-small caption/link | `minimalist`, `storybook-illustrated` |
| **Sunlit Sculptural Split** | Chunky rounded headline + pill CTA left; tall arch/pebble masked photograph + 1–2 playful accents right | `organic-playful`, `storybook-illustrated` |

---

## Practical Implementation Rules

- **Viewport discipline:** Keep the primary headline, one-line core value, and main action comfortably visible above the fold on both `1440×900` and `390×844` without crowding.
- **Fluid sizing:** Scale hero display type with `clamp()` so monumental desktop titles never clip or force horizontal overflow on mobile.
- **Image separation:** Never float thin low-contrast text directly over busy photography. Either place text on its own clean plane, or apply a deliberate directional scrim verifying `≥ 4.5:1` contrast.
- **Motion restraint:** Prefer confident stillness or a single subtle entrance (`opacity` + tiny `translateY(8px–12px)` over `400ms–600ms`). **Never** delay critical hero text invisibly at `opacity: 0` waiting for slow JavaScript!
- **Reduced motion:** Hero content renders immediately visible at rest with zero parallax or stagger delay.

---

## Appropriate vs. Inappropriate

- **Appropriate:** A literary journal opening with an un-overlaid asymmetric portrait plate on warm alabaster paper, italicized serif headline, and a single crisp link to the lead essay.
- **Inappropriate:** A robotics hardware platform opening with a centered glowing purple gradient headline, a fake pill reading `"✨ Next-Gen AI"`, and two bouncy glass buttons floating above a generic stock dashboard mockup.
