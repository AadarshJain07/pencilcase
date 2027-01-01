# Example 06 — Neighborhood Vinyl Shop & Coffee Roaster ("B-Side Brews")

**User Prompt:** *"We already like the warm vintage look of our current site, with cream paper and burnt orange accents. Can you refine it to feel more tactile, authentic, and alive—without losing our cozy retro identity?"*

**Operating Mode:** Refinement of an existing visual direction

---

## Step 1 — Project Brief Profile (9 Dimensions)
- **Purpose:** Show weekly vinyl arrivals, daily espresso/roast menu, in-store listening nights, and shop hours/location.
- **Audience:** Local coffee regulars, crate-diggers, students, and weekend neighborhood visitors.
- **Industry / Context:** Indie hospitality & physical records. *Current state:* pleasant cream + burnt-orange palette, but sections feel flat and slightly generic.
- **Brand Personality:** Warm, analog, welcoming, curated, unpretentious.
- **Content Type:** Dotted menu prices, new-arrival record sleeves, event dates, short neighborhood story.
- **Functional Needs:** Fast-scanning menu, event calendar/RSVP, map/hours visibility right from the top or footer.
- **Technical Constraints:** Keep existing warm cream + burnt-orange color anchors (**must preserve**).
- **Existing References:** Existing warm vintage direction (**do not replace the style!**).
- **Desired UX:** Feels like flipping through fresh records while holding a warm ceramic mug.

## Step 2 — Mode Handling (Refinement, Not Replacement)
Per [USER_MODES.md](../intelligence/USER_MODES.md), the agent **does not switch styles**. It locks [`retro-vintage`](../styles/retro-vintage/STYLE.md) as Primary, preserves the user's cream + burnt-orange palette, and introduces a subtle, authentic tactile lift using compatible [`collage-scrapbook`](../styles/collage-scrapbook/STYLE.md) cues.

## Steps 3–4 — Selected Direction & Compatibility Check
- **Primary Style:** [`retro-vintage`](../styles/retro-vintage/STYLE.md) (80%) — preserved! Double-rule framing, dotted-leader coffee menu, warm ink typography, and archival spot-color discipline.
- **Secondary Style:** [`collage-scrapbook`](../styles/collage-scrapbook/STYLE.md) (20%) — matrix rating: **`P` (Pairs well)**.
- **Explicit Seam:** `collage-scrapbook` adds *only* taped record-sleeve Polaroids in the "New Arrivals" band and notched ticket-stub styling for "Listening Nights." The masthead, coffee menu, and footer stay clean vintage print.

## Step 5 — Reasoning
Instead of throwing out what the owner already loves, tightening vintage typographic hierarchy (dotted leaders, double-rule frame) and introducing *bounded* physical ephemera makes the site feel genuinely lived-in and unmistakable.

## Step 6 — Creative Thesis
> *A neighborhood record counter stamped onto warm cream cardstock—crisp vintage menus, burnt-sienna spot ink, taped sleeve arrivals, and notched listening-night tickets.*

## Step 7 — Project-Specific Design Instructions
- **Palette & Tokens (Preserved & Sharpened):** Cream `#F4ECDC`, aged stock `#E9DEC8`, espresso ink `#241E19`, muted ink `#5B5044` (≥ 4.5:1), burnt sienna accent `#B54B2A`, secondary olive `#3A543E`, masking tape `rgba(242, 234, 210, 0.8)`.
- **Typography:** Display `Fraunces` / `Bitter`, body `Source Serif 4`, catalog tags & menu prices `IBM Plex Mono` (`tabular-nums` + dotted leaders).
- **Refinement Upgrades (Layout Blueprint):**
  1. Tighten masthead with subtle date/hours strip + clean double-rule border.
  2. Replace flat hero card with framed vintage poster split (tracked display headline + solid sienna CTA left; framed vinyl/espresso plate right).
  3. Upgrade the coffee menu into authentic **dotted-leader ledger rows** (`Cortado .......... $4.25`).
  4. Bring life to "Fresh in the Crates" with **3 lightly tilted taped sleeve cards** (`-2deg` / `+1.5deg`) that straighten gently on hover.
  5. Style "Friday Listening Nights" as **notched ticket stubs** with clear date/time stamps.
- **Interaction & Motion:** Weighted analog snap (`180ms–240ms`); sleeves straighten to `rotate(0deg)` and lift subtly on hover; static under `prefers-reduced-motion`.
- **Responsive & Accessibility:** Flatten sleeve rotations to `±1deg` on mobile; keep decorative masking tape `aria-hidden="true"` + `pointer-events: none`; verify `≥ 4.5:1` contrast everywhere.
- **Anti-Generic Guardrails:** Zero glossy SaaS cards, zero clashing multi-era neon retro motifs, zero heavy muddy sepia filters obscuring album art.
