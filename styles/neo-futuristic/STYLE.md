# Neo-futuristic

## 1. Identity & Point of View

Neo-futuristic design looks like **real future hardware, not a movie prop**: anodized aluminum, optical glass, aerospace instrumentation, precision synthesizers, and calm technical clarity. It rejects messy cyberpunk neon clichés in favor of sharp geometry, calibrated typography, structural telemetry, and surgical signal color.

Visual identity pillars:
- **Engineered restraint:** Every line, chamfer, coordinate, and dot implies real precision.
- **Tactile high-tech:** Clean matte surfaces (light titanium or deep carbon) paired with crisp hairline grids.
- **Kinetic poise:** Interactions feel calibrated like a physical dial or optical shutter.

---

## 2. When to Use / When to Avoid

- **Use when:** Building robotics, aerospace, AI/developer tooling, hardware flagships, audio/synth plugins, spatial computing labs, or cutting-edge industrial design sites.
- **Avoid when:** Creating warm literary journals, handmade craft shops, nostalgic heritage brands, or cozy children's products.

---

## 3. Layout, Grid & Spatial Rhythm

- Anchor layouts on a **visible modular blueprint grid** with crisp `1px` borders, subtle corner registration ticks (`+`), and clear coordinate/index markers (`SYS.01`, `00—04`).
- Use **architectural panel geometry**:
  - Either ultra-crisp low radii (`0px`–`4px`) or selective **45° chamfered corners** (`clip-path: polygon(...)`) on primary panels and CTA triggers.
  - Pair wide asymmetric showcase frames (product renders, diagrams, live demos) with narrow vertical telemetry/spec rails.
- Alternate **open structural whitespace** with tightly calibrated modular bento blocks—zero soft puffy rounded clouds.

---

## 4. Typography

- **Display:** Sharp geometric or slightly extended technical grotesque (`Space Grotesk`, `Syne`, `Chakra Petch` used sparingly, `Geist`, `Satoshi`, or `Inter Tight`) with disciplined tight tracking (`-0.03em`) and crisp `line-height: 0.96–1.05`.
- **Body copy:** Neutral high-clarity sans (`Geist`, `Inter`, `IBM Plex Sans`) at `0.9375rem–1.0625rem`, `line-height: 1.55`.
- **Telemetry & UI labels:** Monospace (`JetBrains Mono`, `IBM Plex Mono`, `Geist Mono`) with `font-variant-numeric: tabular-nums`, subtle uppercase tracking (`0.08em`), and clean status indicators (`● READY`, `v2.4`).

---

## 5. Color & Surface System

Offer **two refined hardware modes**—avoid cliché purple/pink neon cyberpunk:

| Role | Titanium Light (Hardware Studio) | Carbon Dark (Flight Deck) |
| :--- | :--- | :--- |
| Canvas | `#F2F4F6` (anodized off-white) | `#0A0C0E` (matte carbon) |
| Panel surface | `#FFFFFF` or `#E7EBEE` | `#12161A` |
| Hairline rule | `#CBD2D9` | `#232A32` |
| Primary ink | `#0D1117` | `#ECF1F6` |
| Muted telemetry | `#4E5A66` (≥ 4.5:1) | `#90A0B0` (≥ 4.5:1) |
| Single signal accent | Safety Orange `#FF4D00` or Electric Cobalt `#0057FF` | Acid Lime `#B8F200`, Ice Cyan `#38D6FF`, or Signal Orange `#FF5A1F` |

Keep **92%+ of the surface neutral**. Let the single signal accent highlight active states, key readouts, and primary actions—never bathe the whole page in neon glow.

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Clean matte planes with ultra-faint technical **dot/crosshair matrices** (`opacity: 0.06–0.12`), delicate SVG circuit/blueprint curves, and crisp `1px` dividing lines.
- **Micro-chrome:** Tiny `+` crosshair markers at panel intersections, subtle status LED dots (`6px` circle), clean segmented progress bars, and sharp thin divider rules.
- **Imagery & diagrams:** Precision studio product shots, crisp wireframe/isometric SVG diagrams, monochrome technical photography with sharp edges and tabular specs placed neatly in a docked caption strip below.

---

## 7. Component Adaptations

- **Navigation:** Slim engineered **control-bar header** separated by a `1px` bottom rule—geometric mark + version/status tag on left, concise single-line links in center (active state marked with a crisp accent dot or bottom line), sharp rectangular/chamfered primary button on right.
- **Hero section approaches:**
  1. *Precision viewport:* Asymmetric 7/5 framed layout—clean extended headline, crisp 2-line mission statement, and chamfered CTA on left; live interactive diagram, calibrated visual, or stark hardware showcase framed with corner registration ticks on right.
  2. *Telemetry launch:* Full-width tight display headline anchored between two razor-thin horizontal rules, supported by a sleek 4-column key-metric strip immediately below.
- **Content presentation:** **Contiguous hairline-divided bento grids** (`1px` crisp dividers), **tabular specification sheets**, and modular **interactive step/architecture strips** with numbered tags (`01`–`04`).
- **Buttons and controls:** Sharp (`2px`) or **chamfered single-corner** buttons with crisp `1px` border or solid signal/ink fill. Hover shifts border luminance, snaps a trailing arrow right, or cleanly inverts fill. Inputs use sharp recessed surfaces, clean monospace labels, and crisp signal-accent focus lines.
- **Footer:** Structured **system-colophon footer**—heavy hairline top border, crisp sitemap grid, build/version/status metadata row, and clean geometric closing mark.

---

## 8. Interaction & Motion

- **Physical metaphor:** Precision camera aperture, servo-actuated slider, or optical instrument readout.
- **Timing & easing:** Crisp, controlled, zero wobble (`140ms–260ms`, `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Signature interactions:**
  - Crisp hairline **border/corner tick illuminate** on panel hover.
  - Smooth short slide (`translateX(4px)`) on directional indicators and tab underlines.
  - Tabular numeric transitions on real data changes (never fake distracting slot-machine counters on static copy).
- **Reduced motion:** Instant clean highlight/border switches; disable sweeping lines, pulse dots, and parallax depth.

---

## 9. Responsive & Accessibility Notes

- **Responsive flow:** Preserve crisp modular borders on mobile by collapsing multi-column telemetry grids into clean stacked `1px`-separated rows; simplify decorative corner ticks slightly so small screens stay airy.
- **Accessibility:**
  - Maintain `≥ 12px` readable monospace labels and `≥ 4.5:1` contrast (dark text on acid lime `#B8F200` or orange `#FF5A1F` where needed!).
  - Never use meaningless glitch effects, flashing LEDs, or unreadable sci-fi fonts.
  - Ensure all custom segmented controls, tabs, and interactive diagrams are keyboard operable with clear focus rings.

---

## 10. Common Mistakes / Anti-Patterns

- **Cyberpunk cliché:** Hot pink + neon cyan gradients, raining matrix code, heavy glowing `box-shadow` soup, and unreadable wide techno fonts.
- **Fake sci-fi noise:** Filling empty corners with nonsensical gibberish numbers (`X99-BETA-00412`) that distract from real content.
- **Generic purple SaaS:** Rounded glowing purple cards with centered hero text pretending to be "AI / future."
- **Micro-text unreadability:** Setting crucial metadata to `9px` low-contrast grey on black.

---

## 11. Pairing Guidance

- **As primary:** Leads crisp precision, telemetry, and hardware clarity; pairs strongly with **Dark / Atmospheric** (cinematic night depth), **Minimalist** (clean anodized calm), or **Swiss / International Typographic** (mathematical grid discipline).
- **As secondary:** Adds subtle technical index numbering and hairline precision to **Minimalist** or **Brutalist** developer interfaces.
