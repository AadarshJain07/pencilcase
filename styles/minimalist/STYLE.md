# Minimalist

## 1. Identity & Point of View

True minimalism is **not absence—it is intense subtraction until every remaining pixel carries weight**. Inspired by gallery architecture, Japanese ma (negative space), and precision industrial design, this style creates calm authority by removing noise, boxes, and competing messages.

Visual identity pillars:
- **One idea per viewport:** Generous space directs attention effortlessly.
- **Quiet precision:** Proportions, alignment, and kerning do all the talking.
- **Honest materials:** Clean surfaces, crisp typography, and extraordinary imagery—no fake depth or decorative filler.

---

## 2. When to Use / When to Avoid

- **Use when:** Showcasing craft objects, architecture, fine photography, writing platforms, serene productivity tools, or calm personal sites.
- **Avoid when:** Users need immediate high-density dashboards, exuberant entertainment energy, or playful hand-crafted storytelling.

---

## 3. Layout, Grid & Spatial Rhythm

- Give content **generous breathing room**: outer horizontal padding `clamp(24px, 7vw, 120px)`, vertical section spacing `clamp(5rem, 12vw, 10rem)`.
- Restrict visual containers to at most **one focal band + one supporting text/caption** per viewport height.
- Favor simple, serene structures: a centered narrow column (`max-width: 680px`), an asymmetric offset gallery (`65%` image / `35%` whitespace), or a clean 2-column split with no surrounding card boxes.
- Eliminate borders wherever whitespace alone clearly separates two groups. Use at most subtle `1px` hairlines for lists or footers.

---

## 4. Typography

- **Direction A (Architectural Sans):** Clean neutral neo-grotesk or humanist sans (`Inter`, `Geist`, `Manrope`, `Instrument Sans`) at regular (`400`) and medium (`500`) weights—skip heavy `900` weights unless used as a single monumental moment.
- **Direction B (Quiet Serif):** Warm literary serif (`Newsreader`, `EB Garamond`, `Lora`) paired with restrained sans metadata.
- **Hierarchy through proportion & spacing:** Rather than screaming with bold uppercase everywhere, separate roles via calm size shifts (`display: clamp(2rem, 4.5vw, 3.5rem)`, `body: 1rem`–`1.0625rem`, `caption: 0.875rem`), subtle tracking (`-0.02em` display, `0` body), and comfortable leading (`1.65` body).
- Keep line length strictly disciplined (`50ch`–`65ch`).

---

## 5. Color & Surface System

**Take colours from the subject first** (e.g., brushed steel grey for industrial hardware, pure daylight white for photography, deep slate for sound). Let **90%+ of the viewport** stay calm neutral canvas:

| Option | Canvas | Primary Ink | Muted Ink | Hairline | Whisper Accent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pure Gallery** | `#FFFFFF` | `#111111` | `#555555` | `#E6E6E6` | Pure ink only |
| **Cool Mineral** | `#F2F4F6` | `#12161B` | `#4F5A66` | `#D7DEE5` | Slate Teal `#2B5B63` |
| **Quiet Dark** | `#111213` | `#ECEEEF` | `#A4ACB3` | `#292C2F` | Soft Silver `#BFC6CE` |
| **Raw Plaster** | `#F6F4EF` | `#171614` | `#5B5852` | `#E1DDD5` | Clay `#8C533E` |

---

## 6. Surface Craft & Signature Details

- **Backgrounds & textures:** Completely flat, quiet matte surfaces. Zero gradients, zero glass blur, zero drop shadows, zero floating shapes.
- **Illustrations & imagery:** High-resolution, thoughtfully composed photography with generous white margin around it (museum-matting feel). Avoid busy collages, heavy filters, or harsh corner badges overlapping images. Corners should be either crisp `0px` or very subtle `2px`–`4px`.
- **Icons:** Sparse, hairline stroke (`1.25px`–`1.5px`) icons used *only* when they replace text cleanly and remain accessible.

---

## 7. Component Adaptations

- **Navigation:** Ultra-calm single line—brand name or minimal mark on left, 2–4 concise text links on right. No search bars, dropdown megamenus, or loud CTA pills crowding the bar unless truly essential.
- **Hero section approaches:**
  1. *Quiet statement:* Left-aligned concise sentence (`2–3` lines max) occupying generous blank canvas, with one delicate link directly below.
  2. *Matted centerpiece:* Single breathtaking photograph or product frame surrounded by deep whitespace, paired with a whisper-quiet title and subtitle below.
- **Content presentation:** Clean open-air lists separated by thin `1px` bottom rules or sheer vertical space. Images arranged with deliberate pacing—never crammed into tight 4-column thumbnail walls. Avoid card boxes entirely when alignment suffices.
- **Buttons and controls:** Minimal text links with crisp subtle underlines (`text-underline-offset: 4px`), quiet `1px` outlined rectangles, or a single understated dark-ink pill/rectangle reserved strictly for the primary action. Form inputs sit transparently with single hairline bottom borders.
- **Footer:** Whisper-quiet horizontal bar with hairline top divider, copyright, and 2–4 essential links—no bloated multi-column link farms.

---

## 8. Interaction & Motion

- **Physical metaphor:** Soft daylight shifting across plaster; almost still.
- **Timing & easing:** Subtle `250ms–500ms` transitions with gentle ease (`cubic-bezier(0.25, 0.1, 0.25, 1)`).
- **Signature interactions:**
  - Links shift smoothly in opacity or crisp underline presence on hover.
  - Images settle gently into focus on hover without aggressive zooming or tilting.
  - Modals and drawers dissolve softly without bouncy spring physics.
- **Reduced motion:** Instant clean opacity transitions with zero movement.

---

## 9. Responsive & Accessibility Notes

- **Responsive collapse:** Scale vertical whitespace down gracefully on mobile (`clamp`) so users don't scroll endlessly through empty screens, while preserving the serene one-idea-at-a-time rhythm.
- **Accessibility:**
  - Avoid the #1 minimalist trap of illegible `#A0A0A0` body text on `#FFFFFF`—always verify `≥ 4.5:1` contrast.
  - Maintain clear keyboard focus rings (`1.5px solid`, subtle offset).
  - Never hide essential navigation cues behind mystery icons without visible labels or tooltips.

---

## 10. Common Mistakes / Anti-Patterns

- **Empty ≠ Minimal:** Deleting helpful context, labels, or CTAs until the site feels unfinished or cryptic.
- **Grey-on-grey illegibility:** Sacrificing basic readability for "aesthetic subtlety."
- **SaaS in disguise:** Hiding generic 3-column icon grids under extra white padding and still reading like every template on earth.
- **Microscopic font weights:** Using `font-weight: 100–200` which blurs out on standard screens.

---

## 11. Pairing Guidance

- **As primary:** Provides serene breathing room; pairs cleanly with **Editorial / Magazine** photography/captions, **Swiss / International Typographic** indices, or **Dark / Atmospheric** cinema lighting.
- **As secondary:** Acts as an anti-clutter restraint discipline inside busy styles like **Retro / Vintage** or **Neo-futuristic**.
