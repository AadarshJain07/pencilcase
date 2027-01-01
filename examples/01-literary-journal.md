# Example 01 — Independent Literary Journal ("Marginalia Quarterly")

**User Prompt:** *"Build a website for an independent quarterly essay and culture journal that feels thoughtful and personal—not like a sterile news feed or Substack clone."*

**Operating Mode:** Automatic style recommendation

---

## Step 1 — Project Brief Profile (9 Dimensions)
- **Purpose:** Publish long-form essays, interviews, and visual photo-essays; drive quarterly print/digital subscriptions.
- **Audience:** Curious readers, writers, designers, and cultural critics who appreciate calm, slow reading.
- **Industry / Context:** Independent publishing / culture. *Generic norm to avoid:* sterile white blog grids, floating paywall popups, and identical 3-column thumbnail cards.
- **Brand Personality:** Literary, intimate, observant, slightly witty, unhurried.
- **Content Type:** Long-form prose (`2,000–5,000` words), pull quotes, portrait photography, issue archives.
- **Functional Needs:** Reading-friendly article layout, issue index/TOC, simple newsletter/subscription form, mobile reading comfort.
- **Technical Constraints:** Static HTML/Markdown/Astro-style publishing, fast font loading, light-first palette.
- **Existing References:** None provided.
- **Desired UX:** Feels like discovering a smart, annotated print magazine left on a café table.

## Step 2 — Candidate Styles Evaluated
- **`editorial-magazine` (Strongest match):** Matches long-form prose, refined cultural tone, and balanced density.
- **`doodle-hand-drawn` (Complementary accent):** Reinforces the *"personal / annotated / Marginalia"* identity.
- **`minimalist` (Runner-up):** Clean, yes, but slightly too cool and anonymous for a personal journal.
- **`brutalist` / `neo-futuristic` (Filtered out):** Wrong emotional register for contemplative slow reading.

## Steps 3–4 — Selected Direction & Compatibility Check
- **Primary Style:** [`editorial-magazine`](../styles/editorial-magazine/STYLE.md) (80%) — owns masthead, 12-column spread grid, serif/sans pairing, warm paper surface, and long-form measure.
- **Secondary Style:** [`doodle-hand-drawn`](../styles/doodle-hand-drawn/STYLE.md) (20%) — matrix rating: **`P` (Pairs well)**.
- **Explicit Seam:** `doodle-hand-drawn` appears *only* as circled words inside hero/pull-quote headlines, tiny handwritten margin notes with curved SVG arrows beside essays, and one hand-inked divider between chapters. Body prose, navigation, and forms stay strictly clean editorial.

## Step 5 — Reasoning
`editorial-magazine` creates the literary pacing and photographic dignity readers expect from a quarterly. Adding tightly bounded `doodle-hand-drawn` annotations makes the journal *unmistakably itself* ("Marginalia") instead of just another generic serif blog template.

## Step 6 — Creative Thesis
> *An intimate literary quarterly printed on warm uncoated alabaster paper, where sharp editorial typography meets quiet red-pen and graphite margin notes left by a thoughtful editor.*

## Step 7 — Project-Specific Design Instructions
- **Palette & Tokens:** Paper `#FAF7F2`, elevated plate `#F1ECE3`, charcoal ink `#1A1816`, muted caption `#5C554C`, hairline `#D7CFC2`, oxblood/red-pen accent `#9B2C2C`, soft highlighter swipe `#F8E88B` (dark ink only).
- **Typography:** Display `Instrument Serif` (with true italics), body `Source Serif 4` (`1.125rem`, `line-height: 1.7`, `max-width: 62ch`), metadata `IBM Plex Mono` (`0.75rem`, uppercase), margin notes `Caveat` (never used for body text).
- **Layout Blueprint:**
  1. Classic masthead header (`Issue 07` left, centered serif wordmark, minimal links right) over a crisp `1px` rule.
  2. Asymmetric broadsheet hero: left italic serif headline with one circled word + deck; right portrait photograph (`aspect-[4/5]`) with small offset credit below.
  3. Issue TOC formatted as a hairline-ruled editorial index (essay number, title, author, reading time—no boxy cards).
  4. Feature essay band: narrow `6`-col prose column flanked by an open rail holding tiny angled editor margin notes.
  5. Closing colophon footer with bottom-border newsletter input.
- **Interaction & Motion:** Slow paper-settle easing (`cubic-bezier(0.22, 1, 0.36, 1)`); hairline top reading-progress bar; subtle SVG stroke-draw on circled keyword; instant static fallback for `prefers-reduced-motion`.
- **Responsive & Accessibility:** On `< 768px`, margin notes tuck neatly inline directly under their paragraph; all decorative doodle SVGs use `aria-hidden="true"`.
- **Anti-Generic Guardrails:** No rounded SaaS post cards, no stock avatar author pills, no aggressive subscription modal blocking the opening essay.
