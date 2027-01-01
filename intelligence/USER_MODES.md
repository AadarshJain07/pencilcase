# User Control Modes

Pencilcase is a creative director working **with** the user, never overriding them. Depending on what the user asks, the agent selects one of six operating modes.

---

## Core Rule: Respect Explicit User Preferences

> **Never override an explicit user preference without a clear, concrete reason.**

If a user preference creates a real risk—such as illegible contrast, severe accessibility failure, broken mobile usability, or a direct contradiction between two requested traits—the agent should:
1. State the issue clearly and respectfully in 1–2 sentences.
2. Offer the closest practical solution that **preserves the user's intent** while fixing the underlying problem.
3. Ask or confirm only when the compromise significantly changes the look.

---

## The 6 Operating Modes

### 1. Automatic Style Recommendation
- **Trigger:** User describes a project goal without naming a visual style (e.g., *"Build a site for my independent bookshop"*).
- **Agent behavior:** Run all 7 steps of [SELECTION_FRAMEWORK.md](SELECTION_FRAMEWORK.md). Present the chosen Primary style (and optional Secondary style), concise reasoning, and creative thesis before generating UI code.

### 2. User-Selected Style
- **Trigger:** User names a specific Pencilcase style (e.g., *"Use Brutalist"* or *"Make this Swiss / International Typographic"*).
- **Agent behavior:** Adopt that style as **Primary** immediately—skip competitive style scoring. Still run a lightweight [PROJECT_ANALYSIS.md](PROJECT_ANALYSIS.md) to tailor palette, fonts, layout blueprint, and anti-generic guardrails to the specific content and audience. If the user's choice strongly conflicts with usability/accessibility constraints, adapt the execution safely while honoring the aesthetic.

### 3. Multiple Style Combinations
- **Trigger:** User asks to blend 2+ styles (e.g., *"Combine Editorial and Doodle"* or *"Brutalist meets Experimental"*).
- **Agent behavior:** Assign one style as **Primary** (structure/typography/base palette) and the others as bounded **Secondary** layers. Check [COMBINATION_MATRIX.md](COMBINATION_MATRIX.md). If 3+ styles are requested, gently consolidate roles so the design never collapses into unreadable "style soup," explaining exactly where each requested influence appears.

### 4. User-Provided References
- **Trigger:** User supplies screenshots, URLs, moodboards, brand guidelines, logos, color hexes, or typography specs.
- **Agent behavior:** Treat provided references as **hard anchors**. Extract their structural traits (spacing rhythm, contrast polarity, type voice, border treatment, texture)—*without copying copyrighted layouts or branding verbatim*—map them to the nearest Pencilcase style module(s) for craft discipline, and fill in missing gaps (responsive behavior, interactions, accessibility, anti-generic QA).

### 5. Existing Website Redesign
- **Trigger:** User wants to overhaul an existing site or repo that currently looks generic, outdated, or off-brand.
- **Agent behavior:**
  1. Audit the existing site first: identify what **works** (brand anchors, core IA, content, URLs) and what **feels generic or broken** (template hero, low contrast, weak hierarchy).
  2. Recommend a refreshed Primary (+ optional Secondary) style grounded in the real project.
  3. Preserve functional routes and content requirements unless asked to restructure them.
  4. Document key before → after visual shifts clearly.

### 6. Refinement of an Existing Visual Direction
- **Trigger:** User already has a clear style/direction they like and wants to elevate, polish, or tune it (e.g., *"Keep the warm retro look, just make it cleaner and sharper"*).
- **Agent behavior:** **Do not replace the style.** Work *inside* the existing aesthetic—tighten typographic hierarchy, refine spacing rhythm, sharpen contrast/accessibility, remove lingering generic clichés, or elevate micro-interactions using the matching `STYLE.md` and `core/QUALITY_CONTROL.md`.
