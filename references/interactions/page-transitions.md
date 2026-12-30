# Page Transitions

Page and view transitions should feel like a natural extension of the site's physical material—**never a slow theatrical barrier** between the user and the next page.

---

## Timing & Restraint Budget

- **Keep transitions fast:** `180ms–400ms` total. Anything slower than `500ms` feels sluggish on repeat navigation.
- **Default to instant native navigation** for content-heavy sites, documentation, and utility apps unless a subtle transition genuinely clarifies continuity (e.g., View Transitions API cross-fade or shared thumbnail morph).
- **Never block the Back button** or break native browser scroll restoration.

---

## Style-Matched Transition Concepts

- **Swiss / Minimalist:** Clean instant swap or ultra-short `150ms` opacity cross-fade.
- **Editorial / Magazine:** Calm paper cross-fade (`250ms–350ms`) with persistent masthead staying anchored.
- **Dark / Atmospheric:** Smooth dissolve through deep obsidian (`300ms–450ms`).
- **Brutalist:** Zero-fade instantaneous cut (feels sharp, fast, unapologetic).
- **Doodle / Collage:** Short crisp slide/fade with zero dizzying spin or flip.
- **Storybook / Illustrated:** Gentle chapter veil dissolve (`350ms–450ms`).
- **Neo-futuristic:** Crisp directional `clip-path` or hairline scan wipe (`200ms–300ms`).
- **Experimental:** Shared-element morph between index row and full project plate (`350ms–500ms`, graceful fallback to normal navigation).

---

## Accessibility & Reduced Motion

- **Progressive enhancement:** Use the native CSS/JS View Transitions API (`@view-transition { navigation: auto; }` or `document.startViewTransition`) with clean fallback to standard navigation.
- **Focus management (SPAs):** After an in-app route change, announce the new page title and move focus to the main heading (`<h1>` or `<main tabindex="-1">`) so screen-reader and keyboard users know navigation occurred.
- **Reduced motion:** Disable wipes, slides, and morphs cleanly—use instant swap or `≤ 100ms` gentle opacity cross-fade.

---

## Appropriate vs. Inappropriate

- **Appropriate:** Using a crisp `220ms` cross-fade on an editorial portfolio while keeping normal native browser navigation intact for browsers without View Transitions.
- **Inappropriate:** Locking every link behind a `1.5s` full-screen animated curtain logo loader before users can read the next page.
