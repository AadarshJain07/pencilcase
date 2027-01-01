# QA Test Walkthrough 03 — Dark / Atmospheric

**Test Subject:** A draft indie film-soundtrack & listening-room site intended to follow `dark-atmospheric` (+ `editorial-magazine` serif accents).

**Summary:** The cinematic hero framing works nicely, but cliché glowing blobs crept into the middle bands and dark-grey captions fall below readable contrast. Cleaning those up restores calm, gallery-grade atmosphere.

---

### Findings

1. **`CRITICAL` — Accessibility issues** (`tracklist` + `footer` muted labels)
   - *Issue:* Album durations and footer credits use `#4F525A` on `#111214` (`~2.4:1` contrast), and long bio paragraphs use glaring pure `#FFFFFF` on pure `#000000`.
   - *Why it weakens the interface:* Muted text vanishes on daylight screens while pure `#FFF` on `#000` causes halation and eye fatigue.
   - *Concrete fix:* Set ground to warm obsidian `#0E0D0C`, elevated surface to `#171614`, primary ink to soft ivory `#ECE8E0`, and muted captions to `#A8A298` (`≥ 6.5:1` contrast).

2. **`HIGH` — Unnecessary gradients & Inconsistent style application** (`sections 2–3`)
   - *Issue:* Massive blurred purple/cyan radial blobs sit behind semi-transparent frosted-glass feature cards.
   - *Why it weakens the interface:* Instantly triggers the generic "AI SaaS dark mode" stereotype, clashing violently with cinema/vinyl editorial warmth.
   - *Concrete fix:* Remove all neon radial blobs and heavy card blur. Separate bands with matte tonal steps, deep shadow breathing room, subtle `1px` rim hairlines (`rgba(236, 232, 224, 0.12)`), and one restrained warm amber light accent (`#D99B52`).

3. **`MEDIUM` — Repetitive section structures** (`discography` + `press` + `shows`)
   - *Issue:* Three consecutive sections reuse the exact same centered heading + 3-column boxed card grid.
   - *Why it weakens the interface:* Flattens dramatic pacing into a monotonous template.
   - *Concrete fix:* Format the discography as an asymmetric framed plate showcase, press quotes as one full-width italicized pull quote, and tour dates as a clean hairline-ruled ledger table.

### What to Keep (Do Not Flatten)
- Subtle directional dark edge scrim beneath the full-bleed hero photograph—**valid and necessary** for crisp hero contrast over moody imagery!
- Faint `3%` film-grain overlay and calm `500ms` luminance-brighten hover states.
- Refined serif display titles paired with crisp `tabular-nums` monospace track timecodes.

### Re-Check Status
- [x] Contrast raised above WCAG AA; halation reduced with warm ivory on obsidian
- [x] Neon purple/cyan blobs removed without stripping atmospheric edge scrims
- [x] Section silhouettes diversified across discography, press, and tour dates
- [x] Swap test passes: feels like a nocturnal listening room, not an AI startup landing page
