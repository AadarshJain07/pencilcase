# Project Analysis Protocol

Before recommending a visual style or writing a single line of CSS, an AI coding agent must **understand the project**. Skipping analysis produces arbitrary styling—picking whichever aesthetic feels trendy rather than what genuinely serves the work.

Use this 9-dimension protocol to build a concise **Project Brief Profile** from the user's prompt, existing repository files, brand assets, and any attached visual references.

---

## The 9 Analysis Dimensions

| # | Dimension | Key Questions to Answer | What It Influences |
| :-: | :--- | :--- | :--- |
| 1 | **Website Purpose** | Why does this site exist? (Inform, sell, persuade, showcase, archive, teach, entertain, operate?) What is the #1 visitor action? | Primary layout hierarchy, hero strategy, conversion/navigation clarity |
| 2 | **Target Audience** | Who is arriving? (Age, technical fluency, cultural context, expectations, accessibility needs?) What signals earn their trust? | Energy level, typographic warmth/precision, density, motion restraint |
| 3 | **Industry & Context** | What field or cultural space does it inhabit? What do *generic competitors* look like right now? | Differentiation opportunities—what clichés to intentionally avoid |
| 4 | **Brand Personality** | If the site spoke in a room, what 3–5 adjectives describe its voice? (e.g., quiet, witty, rebellious, literary, engineered, warm?) | `tone_tags`, typography voice, palette temperature, motion character |
| 5 | **Content Type** | What is the dominant material? (Long essays, photography plates, product specs, interactive demos, dense tables, narrative chapters, mixed media?) | Layout structure, measure, aspect ratios, `density` |
| 6 | **Functional Requirements** | What must actually *work*? (Search, filtering, checkout, documentation sidebar, booking form, live canvas, audio player?) | Chrome weight, navigation patterns, component complexity |
| 7 | **Technical Constraints** | Existing stack, CSS framework, font loading limits, performance budgets, CMS/markdown constraints, dark/light mode mandate? | Practical execution rules, motion complexity, asset strategies |
| 8 | **Existing Visual References** | Did the user provide logos, colors, fonts, screenshots, moodboards, or an existing site? What should be preserved vs. replaced? | Hard anchors vs. creative freedom; prevents overriding user identity |
| 9 | **Desired User Experience** | How should the visitor *feel* in the first 3 seconds, during exploration, and after leaving? | Pacing, whitespace, surprise vs. familiarity, emotional arc |

---

## How to Gather Signals Without Interrogation

1. **Inspect what already exists first.** Read the prompt, repo structure, `package.json`, `README`, existing copy, and assets before asking the user anything.
2. **Infer responsibly and label assumptions.** When a brief omits a minor detail (e.g., light vs. dark preference), make a grounded design assumption and state it clearly in one line so the user can adjust it.
3. **Ask only when a missing answer fundamentally changes the direction.** For example:
   - Conflicting tone signals (e.g., *"playful yet ultra-corporate"*).
   - High-stakes brand identity constraints (existing logo/palette not shared).
   - Unclear primary audience or purpose.
   Keep clarifying questions concise (1–3 max).

---

## Brief Profile Output Template

Before moving to style selection, summarize the analysis compactly:

```markdown
### Project Brief Profile
- **Purpose:** ...
- **Audience:** ...
- **Industry / Context:** ... (Generic norm to avoid: ...)
- **Brand Personality:** [tag 1], [tag 2], [tag 3], [tag 4]
- **Content Type:** ...
- **Functional Needs:** ...
- **Technical Constraints:** ...
- **Existing References:** ... (or "None provided")
- **Desired UX:** ...
- **Operating Mode:** [Automatic / User-selected / Combination / Reference-led / Redesign / Refinement]
```

This profile feeds directly into [SELECTION_FRAMEWORK.md](SELECTION_FRAMEWORK.md).
