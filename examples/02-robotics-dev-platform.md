# Example 02 — Robotics & Hardware Developer Platform ("VectorForge")

**User Prompt:** *"Create a landing page for our autonomous drone/robotics SDK and edge compute hardware. Needs to feel seriously engineered and cutting-edge, without looking like every glowing purple AI startup."*

**Operating Mode:** Automatic style recommendation

---

## Step 1 — Project Brief Profile (9 Dimensions)
- **Purpose:** Communicate technical credibility, explain hardware/SDK architecture, and convert engineers to read docs or request a dev kit.
- **Audience:** Embedded systems engineers, robotics researchers, hardware founders.
- **Industry / Context:** Deep-tech / robotics / developer tools. *Generic norm to avoid:* `#0F172A` navy canvas, purple-pink-cyan blurred blobs, glowing glass cards, fake scrolling terminal gibberish.
- **Brand Personality:** Engineered, precise, calm, forward-looking, trustworthy.
- **Content Type:** Hardware renders/diagrams, latency/payload specs, API architecture blocks, code snippet preview.
- **Functional Needs:** Clear docs link, hardware spec table, concise dev-kit CTA, crisp code block legibility.
- **Technical Constraints:** Dark-mode preference implied by hardware/flight-deck context; strong performance; minimal JS animation overhead.
- **Existing References:** None provided.
- **Desired UX:** Feels like opening documentation for a beautifully machined aerospace instrument.

## Step 2 — Candidate Styles Evaluated
- **`neo-futuristic` (Strongest match):** Directly targets robotics/hardware/developer tooling with engineered geometry and telemetry discipline.
- **`dark-atmospheric` (Strong complement):** Provides controlled matte carbon luminance instead of neon cyberpunk slop.
- **`swiss-typographic` (Runner-up):** Excellent spec clarity, but slightly less futuristic hardware presence on its own.
- **`retro-vintage` / `organic-playful` / `doodle-hand-drawn` (Filtered out):** Explicitly unsuitable for precision robotics.

## Steps 3–4 — Selected Direction & Compatibility Check
- **Primary Style:** [`neo-futuristic`](../styles/neo-futuristic/STYLE.md) (75%) — owns blueprint grid, corner registration ticks, monospace telemetry, chamfered CTA, and crisp module layout.
- **Secondary Style:** [`dark-atmospheric`](../styles/dark-atmospheric/STYLE.md) (25%) — matrix rating: **`P` (Pairs well)**.
- **Explicit Seam:** `dark-atmospheric` governs the deep matte carbon surface stepping, soft off-white ink anti-halation, and subtle spotlighted hardware photography—keeping neon glow strictly absent.

## Step 5 — Reasoning
Pairing `neo-futuristic` with `dark-atmospheric` delivers authentic deep-tech authority while explicitly steering clear of the cliché purple-glow AI startup look. Every visual detail—crosshair ticks, tabular latency specs, and one surgical signal accent—reads as real engineering.

## Step 6 — Creative Thesis
> *A matte-carbon aerospace flight deck stripped of sci-fi theatrics: razor-thin titanium gridlines, calibrated monospace specs, and a single signal-orange indicator illuminating what matters.*

## Step 7 — Project-Specific Design Instructions
- **Palette & Tokens:** Carbon ground `#0A0C0E`, panel `#12161A`, hairline `#232A32`, primary ink `#ECF1F6`, muted telemetry `#96A5B5` (verified ≥ 4.5:1), single signal accent `#FF5A1F` (dark ink on solid button fills).
- **Typography:** Display `Space Grotesk` (`clamp(2.5rem, 6vw, 5.25rem)`, `-0.03em`), body `Geist` / `Inter` (`1rem`, `1.55`), telemetry/code `JetBrains Mono` (`tabular-nums`, `≥ 12px`).
- **Layout Blueprint:**
  1. Slim `1px` bottom-bordered control-bar nav (`VectorForge · v2.4`, 3 links, chamfered `Read Docs` button).
  2. Asymmetric 7/5 hero: sharp extended headline + 2-line pitch + dual CTAs left; hardware plate framed with subtle `+` corner ticks right, with a crisp 4-column metric strip (`1.8 ms`, `12 TOPS`, `480 g`, `IP54`) immediately below.
  3. Contiguous hairline-divided architecture bento (real SDK pipeline diagram, no generic icon circles).
  4. Tabular hardware spec sheet + real readable code snippet panel.
  5. System-colophon footer with build/status line.
- **Interaction & Motion:** Crisp optical easing (`cubic-bezier(0.16, 1, 0.3, 1)`, `160ms–240ms`); border/tick illumination on hover; static instant fallback for `prefers-reduced-motion`.
- **Responsive & Accessibility:** Multi-column telemetry collapses into clean stacked `1px` rows; minimum `12px` mono labels; visible `2px` signal-orange focus rings.
- **Anti-Generic Guardrails:** Zero purple/cyan blobs, zero meaningless fake numbers, zero glassmorphic glowing card soup.
