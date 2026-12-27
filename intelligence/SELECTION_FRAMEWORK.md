# Style Selection Framework

This framework defines the structured **7-step process** Pencilcase uses to translate a user brief into a clear, distinctive, project-specific visual direction.

> **Prerequisite:** Respect the user's [operating mode](USER_MODES.md). Never override an explicit user style choice without a concrete, explained reason.

---

## The 7-Step Selection Process

### Step 1: Analyse the Project
Run the 9-dimension protocol in [PROJECT_ANALYSIS.md](PROJECT_ANALYSIS.md) to produce a compact **Project Brief Profile** covering purpose, audience, industry/context, brand personality, content type, functional needs, technical constraints, existing references, and desired UX.

### Step 2: Identify Suitable Visual Styles
Compare the Project Brief Profile against all implemented style manifests (`styles/<slug>/style.json` where `status` is `draft` or `stable`—never select a `planned` or `deprecated` style).

Evaluate candidates using five concrete fit signals:

| Fit Signal | Question | Strong Match | Poor Match / Disqualifier |
| :--- | :--- | :--- | :--- |
| **Domain / Best-For** | Does the project match `selection.best_for`? | Direct or close thematic fit | Appears in `selection.avoid_for` |
| **Tone Overlap** | How strongly do brand adjectives overlap `selection.tone_tags`? | 2–4 matching or closely aligned tones | Opposite emotional register |
| **Energy Alignment** | Does `selection.energy_level` (`quiet`, `balanced`, `bold`, `expressive`) match desired UX? | Matches emotional arc | Jarring mismatch (e.g., `bold` punk for serene wellness) |
| **Density & Function** | Does `selection.density` (`airy`, `balanced`, `dense`) support the content & functional needs? | Supports real UI without cramming or starving content | Forces decorative bloat or hides essential controls |
| **Cliché Escape** | Does this style break the obvious generic look of the industry? | Offers a fresh, credible point of view | Reproduces the default industry template |

Narrow the pool to **2–4 genuinely viable candidates**. Briefly note why obvious weaker choices were filtered out.

### Step 3: Recommend a Primary Style
Choose **one Primary Style** (owning **70–85%** of the visual system):
- Owns the **layout & grid logic**.
- Owns the **primary typography hierarchy**.
- Owns the **base surface/ink color system**.
- Owns the **overall pacing and motion metaphor**.

When two candidates tie closely, favor the one that best serves the **core content shape** (e.g., long essays favor `editorial-magazine`; dense structured specs favor `swiss-typographic`; narrative worlds favor `storybook-illustrated`).

### Step 4: Identify Optional Complementary Styles
Ask honestly: *Does a second style sharpen the project's identity, or just add decoration?*

- **Default to pure single-style** when clarity and restraint already achieve maximum impact.
- Add **at most one Secondary Style** (owning **15–30%** max) *only* when it solves a specific expressive need (e.g., adding warmth to essays, adding structural rigor to art, adding tactile ephemera to heritage craft).
- Check [COMBINATION_MATRIX.md](COMBINATION_MATRIX.md) before pairing. If a pairing is rated **Caution**, define strict seam boundaries; if **Avoid**, drop it unless the user explicitly requested it (see [USER_MODES.md](USER_MODES.md)).

### Step 5: Explain the Reasoning
State the rationale in plain, designer-level language—never vague buzzwords:
- Why the **primary style** fits the audience, content, and purpose.
- Why the **secondary style** (if any) earns its place and *exactly where* it appears.
- What **generic industry default** this direction intentionally replaces.
- If alternatives were close runners-up, briefly note why this choice won.

### Step 6: Establish a Visual Direction
Write a crisp **Creative Thesis** (3–5 lines) that locks the visual world before implementation begins:
- Core metaphor / physical world (e.g., *"an annotated literary quarterly on warm uncoated paper"*).
- Palette polarity & accent anchor (surface, ink, 1–2 accents).
- Type pairing roles (display vs. body vs. utility).
- Signature layout move (what makes the silhouette unmistakably distinct).
- Motion character (one physical metaphor).

### Step 7: Generate Project-Specific Design Instructions
Translate the selected `styles/<slug>/STYLE.md` into an **actionable build brief** tailored to *this specific project*—never dump the entire style guide verbatim.

> **App & Dashboard exception:** If building an operational web app or SaaS dashboard rather than a marketing/editorial site, replace the marketing hero and scrolling bands with an **app shell** (sidebar/topbar, compact metric strip, data table/workspace) while keeping the chosen style's palette, typography, border craft, and accessibility discipline.

Include:
1. **Color tokens** (exact hex roles verified for WCAG AA contrast).
2. **Typography plan** (actual font pairing, fluid `clamp()` scale, line heights, measure).
3. **Page blueprint** (section-by-section layout rhythm: hero, navigation, core bands, footer—avoiding repeated identical blocks).
4. **Component rules** (how *this* project's buttons, cards/lists, forms, and media behave).
5. **Interaction & motion plan** (2–4 purposeful cues + `prefers-reduced-motion` fallback).
6. **Responsive & accessibility guardrails** (how expressive features collapse on mobile, contrast checks, keyboard focus).
7. **Project-specific anti-generic checks** (3 concrete clichés to avoid on *this* site).

---

## Compact Decision Output Template

```markdown
## Creative Direction — [Project Name]

**Operating Mode:** ...
**Project Profile:** (compact 9-dimension summary)
**Candidate Styles Evaluated:** ...
**Selected Direction:** Primary: `[slug]` (80%) + Secondary: `[slug]` (20%, seam: ...) [or Pure `[slug]`]

### Reasoning
...

### Creative Thesis
...

### Project-Specific Design Instructions
- **Palette & Tokens:** ...
- **Typography:** ...
- **Layout Blueprint:** ...
- **Components & Controls:** ...
- **Interaction & Motion:** ...
- **Responsive & Accessibility:** ...
- **Anti-Generic Guardrails:** ...
```
