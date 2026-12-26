# Dark / Atmospheric

## 1. Identity & Point of View

Dark / Atmospheric draws from **cinema lighting, twilight architecture, vinyl listening rooms, and gallery projection spaces**. Darkness here is *not* "default dark mode" or a purple-glow SaaS template—it is **controlled luminance**: deep matte shadows that make typography, photography, and a single pool of warm or cool light feel unforgettable.

Visual identity pillars:
- **Luminance over decoration:** Depth comes from subtle charcoal steps (`#0D0D0F` → `#151518` → `#1E1E22`) and hairline light edges (`rgba(255,255,255,0.08)`).
- **Restrained drama:** One atmospheric focal light at a time—never rainbow neon.
- **Anti-halation clarity:** Soft warm ivory ink on deep obsidian avoids eye strain and preserves luxury.

---

## 2. When to Use / When to Avoid

- **Use when:** Building film/music/sound sites, architectural or fine photography portfolios, night hospitality, luxury hardware, creative studios, or focused developer tools with moody depth.
- **Avoid when:** The brand requires sunny warmth, playful childhood energy, or bright daytime utility forms.

---

## 3. Layout, Grid & Spatial Rhythm

- Give dark scenes **deep, quiet breathing room** (`clamp(4.5rem, 11vw, 9rem)` between major chapters).
- Compose with **theatrical framing**:
  - Full-bleed edge-to-edge moody imagery that dissolves seamlessly into the dark ground along top/bottom edges.
  - Asymmetric split bands where a **crisp editorial text block** sits inside generous shadow beside a **single luminous image plate**.
  - Centered quiet focal statements with subtle hairline dividers (`rgba(255,255,255,0.12)`).
- Limit cards per viewport—let dark space do the work of separation rather than slapping boxes around every paragraph.

---

## 4. Typography

- **Direction A (Cinematic Editorial):** High-contrast serif (`Cormorant Garamond`, `Instrument Serif`, `Newsreader`) with poised italics and crisp spacing for evocative headlines.
- **Direction B (Precision Nocturne):** Clean neo-grotesk (`Inter`, `Geist`, `Space Grotesk`) with refined weight discipline (`400`–`500`) and deliberate negative tracking (`-0.025em`) on large titles.
- **Utility / specs / timecodes:** Crisp monospace (`IBM Plex Mono`, `JetBrains Mono`) at `0.75rem–0.8125rem`, tracked gently (`0.08em`) for timestamps, coordinates, or lens metadata.
- **Body copy:** Soft off-white at `1rem–1.0625rem`, `line-height: 1.65`, `max-width: 60ch`, avoiding heavy ultra-bold blocks that glare on dark screens.

---

## 5. Color & Surface System

Reject `#0F172A` + purple-cyan SaaS blobs. Build **rich layered obsidian, matte stone, and one natural light source**:

| Role | Warm Cinema (Default) | Cool Nocturne (Alternative) |
| :--- | :--- | :--- |
| Deep ground | `#0E0D0C` (obsidian charcoal) | `#0B0D10` (deep slate night) |
| Elevated surface | `#171614` | `#13171D` |
| Raised plane | `#211F1C` | `#1C222A` |
| Primary ink | `#ECE8E0` (soft warm ivory) | `#E6EBF0` (soft moonlight) |
| Muted ink | `#A8A298` (verified ≥ 4.5:1) | `#9EA9B6` (verified ≥ 4.5:1) |
| Hairline edge | `rgba(236, 232, 224, 0.12)` | `rgba(230, 235, 240, 0.12)` |
| Single light accent | Warm Amber `#D99B52` or Ember `#C96846` | Moonlight Silver `#B8C7D9` or Deep Teal `#4FA3A5` |

Keep **radial glow/vignettes** ultra-subtle (≤ `12%` opacity, single hue, never loud neon puddles).

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Rich deep matte surfaces with **optional faint film grain** (`≤ 3.5%` opacity) and gentle vignette falloff. Use hairline light borders (`1px solid rgba(255,255,255,0.10)`) to catch edges like rim lighting.
- **Shadows:** Avoid classic dark drop shadows (invisible on dark grounds); instead convey elevation via **slightly lighter surface hex + crisp `1px` top/edge rim highlight**.
- **Imagery:** Rich moody photography with strong chiaroscuro, deep shadows, and warm/cool practical lighting. Fade image edges gracefully into the canvas background where appropriate so frames feel suspended in darkness.

---

## 7. Component Adaptations

- **Navigation:** Ultra-slim translucent dark header (`backdrop-filter: blur(12px)` over deep ground at `80%` opacity with a faint `1px` bottom hairline) or floating quiet strip. Wordmark left, 3–4 crisp links, single hairline-outlined action button right.
- **Hero section approaches:**
  1. *Atmospheric bleed:* Full-bleed moody photograph or abstract light study occupying the viewport, with refined display headline emerging near the lower-left over a gentle dark edge scrim and a quiet metadata strip.
  2. *Pool of light:* Deep near-black canvas centered on a single luminous object/artwork, accompanied by minimal serif title, crisp one-line subtitle, and subtle scroll cue.
- **Content presentation:** **Borderless dark editorial rows** divided by hairline light rules, **luminous framed gallery plates** (`1px` subtle rim border, generous negative space around them), and crisp tabular spec lists.
- **Buttons and controls:** Refined hairline-bordered buttons (`border: 1px solid rgba(236,232,224,0.28)`), subtle translucent hover fill, or a single crisp soft-ivory solid button (`#ECE8E0` fill with `#0E0D0C` ink) reserved for primary actions. Inputs use darker inset surfaces with crisp `1px` subtle border that brightens cleanly on focus.
- **Footer:** Quiet closing fade-to-obsidian band with hairline top divider, concise sitemap links, atmospheric sign-off wordmark, and subtle metadata line.

---

## 8. Interaction & Motion

- **Physical metaphor:** Film projector light fading up, eyes adjusting to a dim gallery, quiet mechanical detents.
- **Timing & easing:** Unhurried, silky deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`, `350ms–700ms`).
- **Signature interactions:**
  - Subtle **luminance brighten** (`opacity` / rim border contrast lift) when hovering rows or plates—no bouncy jumps.
  - Gentle slow scale settle (`1.0` → `1.025`) on moody gallery photography.
  - Optional restrained cursor-following spotlight tint on hero surfaces (disabled on touch devices).
- **Reduced motion:** Instant clean opacity and border brightness shifts; disable spotlight tracking and scale zooms.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Preserve moody pacing with scaled vertical padding (`clamp`) and ensure dark-edge scrims adjust cleanly when hero images crop vertically on mobile.
- **Accessibility:**
  - **Audit every muted grey label**—must meet `≥ 4.5:1` against `#0E0D0C`/`#171614` (never use dim `#555` body text).
  - Avoid pure `#FFFFFF` on pure `#000000` for long reading blocks to reduce eye strain/halation.
  - Provide unmistakable visible keyboard focus rings (soft ivory or amber `2px solid`, `outline-offset: 2px`).

---

## 10. Common Mistakes / Anti-Patterns

- **AI-startup dark-mode cliché:** `#0F172A` background + giant blurred purple, pink, and cyan gradient blobs + glassmorphic glowing cards.
- **Invisible low-contrast UI:** Dim `#525252` body text and nearly invisible borders that vanish on bright daylight screens.
- **Over-glowing buttons:** Heavy neon box-shadows turning refined atmosphere into a cheap arcade banner.
- **Flat pure black walls:** Filling every single pixel with `#000000` and zero surface stepping or light hierarchy.

---

## 11. Pairing Guidance

- **As primary:** Leads moody depth, cinema lighting, and quiet focus; pairs cleanly with **Minimalist** (maximum serene space), **Editorial / Magazine** (literary twilight journals), or **Neo-futuristic** (precision dark hardware interfaces).
- **As secondary:** Provides dramatic inverted dark showcase bands inside **Editorial / Magazine** or **Minimalist** pages.
