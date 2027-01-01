# QA Test Walkthrough 02 — Doodle / Hand-drawn

**Test Subject:** A draft indie journaling & note-taking app site following `doodle-hand-drawn`.

**Summary:** The warm cream dot-grid canvas, circled hero keyword, and offset ink button feel wonderfully human. A few readability, mobile-overlap, and SVG-hygiene defects need cleanup *without* stripping away the playful sketchbook charm.

---

### Findings

1. **`CRITICAL` — Accessibility & Poor mobile layouts** (`hero` + `margin-notes`)
   - *Issue:* Inline SVG arrows and squiggles lack `aria-hidden="true"`, and absolute-positioned desktop margin notes overlap hero body copy and clip horizontally at `390px` width.
   - *Why it weakens the interface:* Clutters screen-reader output and makes mobile reading frustrating.
   - *Concrete fix:* Add `aria-hidden="true" focusable="false"` and `pointer-events: none` to decorative SVGs. Below `768px`, switch margin notes from `position: absolute` to inline block captions beneath their target element, and wrap the section in `overflow-x: clip`.

2. **`HIGH` — Inconsistent typography** (`features` + `faq` paragraphs)
   - *Issue:* Body paragraphs and form labels are set in `Caveat` handwriting font at `16px`.
   - *Why it weakens the interface:* Messy handwriting exhausts readers on multi-sentence prose and weakens trust in a productivity tool.
   - *Concrete fix:* Reserve `Caveat` / `Patrick Hand` strictly for display headings, short tags, and tiny margin notes; switch all paragraphs, nav links, and form labels to a crisp readable sans (`DM Sans`, `1.0625rem`, `line-height: 1.65`).

3. **`MEDIUM` — Decorative elements without purpose** (`sections 2–4`)
   - *Issue:* Eight floating stars, sparkles, and random zig-zags sit in empty background corners with no connection to content.
   - *Why it weakens the interface:* Visual noise distracts from the actual product story and blurs focal hierarchy.
   - *Concrete fix:* Cut unanchored corner doodles down to 2–3 purposeful annotations that actually *point at* key UI moments (e.g., an arrow labeling `"try without signup"`).

### What to Keep (Do Not Flatten)
- Organic uneven `border-radius` buttons with `2.5px` charcoal borders and hard `3px 3px 0` ink shadows—**valid and essential** for `doodle-hand-drawn`!
- Warm cream `#FFFDF6` dot-grid canvas and subtle `-1.5deg` / `+1deg` taped photo tilts.
- Yellow highlighter swipe behind one hero keyword (`#FFF185` with dark ink).

### Re-Check Status
- [x] Decorative SVGs hidden from screen readers; mobile margin notes reflow cleanly
- [x] Body copy & forms switched to crisp legible sans while headings stay hand-lettered
- [x] Purposeful annotations kept; unanchored corner clutter removed
- [x] Swap test passes: unmistakably reads as a handcrafted creator sketchbook
