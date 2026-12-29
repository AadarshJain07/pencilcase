# Forms

Forms are where visual aesthetics meet real user trust. An overly quirky form that obscures labels or breaks error messaging ruins even the most gorgeous site. Always keep **clarity, labels, and contrast** rock-solid while adapting surface craft to the style.

---

## Style Adaptations

| Style Family | Input Field Treatment | Label & Error Style |
| :--- | :--- | :--- |
| **Swiss** | Crisp `0px` rect or bottom-only `1px` rule | Bold uppercase label directly above; crisp red rule + text error |
| **Editorial** | Minimal bottom-only rule on warm paper | Small italic or tracked uppercase label; literary plain-language error |
| **Doodle** | Clean ruled notebook box / fill-in-blank underline | Crisp sans label (never messy cursive!); hand-drawn red check/note hint |
| **Brutalist** | Heavy `2px` black rect, `0px` radius | Bold monospace label `[EMAIL]`; stark inverted error banner |
| **Storybook** | Soft parchment fill + gentle sepia outline | Friendly sans label with serif heading above |
| **Organic** | Rounded `16px` clean field, warm border | Crisp approachable sans label, generous `14px 18px` padding |
| **Minimalist** | Transparent field with hairline bottom border | Subtle readable label (`≥ 4.5:1`); calm clear error text |
| **Dark / Atmospheric** | Recessed obsidian inset + `1px` subtle light border | Soft ivory label; amber/coral legible error border + icon |
| **Neo-futuristic** | Sharp `2px` matte field + monospace prefix | Tracked uppercase mono label; signal-accent active border |
| **Collage** | Clean blank index-card box | Typewriter label + crisp ink stamp confirmation |
| **Retro** | Warm cream rect, `1px–2px` espresso rule | Tracked uppercase ledger label |
| **Experimental** | Stark bottom rule or clean bordered cell | Clear high-contrast label; unmistakable focus shift |

---

## Accessibility, Keyboard & Mobile Rules

- **Never rely on placeholders as labels.** Always render a visible `<label for="...">` linked to each input.
- **Error communication:** Pair color shifts with an icon and clear text (`aria-invalid="true"`, `aria-describedby="err-id"`) explaining *how* to fix the issue.
- **Mobile keyboards:** Use proper `type` (`email`, `tel`, `url`), `inputmode`, and `autocomplete` attributes.
- **Prevent iOS auto-zoom:** Keep input `font-size` at least `16px` (`1rem`) on mobile viewports.
- **Motion restraint:** Avoid shaking/vibrating inputs on error (can feel hostile and trigger vestibular discomfort); shift border color and reveal error message calmly.

---

## Appropriate vs. Inappropriate

- **Appropriate:** An editorial newsletter signup featuring a single bottom-ruled email input, clear visible label above, and a rectangular `Subscribe` button in warm charcoal ink.
- **Inappropriate:** A form using faint grey placeholder text with no visible labels, unreadable cursive input font, or a violent horizontal shake animation when validation fails.
