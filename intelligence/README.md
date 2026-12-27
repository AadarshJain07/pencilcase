# Pencilcase Design Intelligence

The `intelligence/` directory defines how an AI coding agent **understands a project**, **selects or combines visual styles**, **respects user control**, and **produces concrete, project-specific design instructions** before writing UI code. See [../examples/](../examples/README.md) for 6 worked project runs.

---

## Architectural Pipeline

```text
User Prompt / Existing Repo / References
                  │
                  ▼
      0. Identify Operating Mode
         (intelligence/USER_MODES.md)
                  │
                  ▼
      1. Project Analysis (9 Dimensions)
         (intelligence/PROJECT_ANALYSIS.md)
                  │
                  ▼
      2. Candidate Style Matching
         (compare profile against styles/*/style.json)
                  │
                  ▼
      3. Primary Style + Optional Secondary Blend
         (SELECTION_FRAMEWORK.md + COMBINATION_MATRIX.md)
                  │
                  ▼
      4. Reasoning & Creative Thesis
         (explain why this direction beats industry clichés)
                  │
                  ▼
      5. Project-Specific Design Instructions
         (tokens, type, layout blueprint, motion, a11y)
                  │
                  ▼
      6. Load Style Module(s) → Build → Anti-Generic QA
         (styles/<slug>/STYLE.md + core/ANTI_GENERIC.md + core/QA_CHECKLIST.md)
```

---

## Files in This Module

| Document | Purpose |
| :--- | :--- |
| [PROJECT_ANALYSIS.md](PROJECT_ANALYSIS.md) | 9-dimension project analysis protocol & compact Brief Profile template |
| [SELECTION_FRAMEWORK.md](SELECTION_FRAMEWORK.md) | Structured 7-step style selection workflow & build-brief template |
| [COMBINATION_MATRIX.md](COMBINATION_MATRIX.md) | 12×12 directional compatibility matrix (derived from `styles/*/style.json`), coherence rules & illustrative blends |
| [USER_MODES.md](USER_MODES.md) | 6 user control modes & explicit-preference override policy |

## Design Constraints

1. **Zero external runtime required.** Pure structured Markdown and JSON metadata readable directly by any capable AI coding agent.
2. **Explainable reasoning.** Every recommendation traces back to concrete project dimensions—never arbitrary picks.
3. **Graceful with partial libraries.** Selection only considers styles with `status` of `draft` or `stable` (never `planned` or `deprecated`).
4. **User sovereignty.** Explicit user preferences are never silently overridden.
