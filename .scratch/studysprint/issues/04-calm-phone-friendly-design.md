# 04: Calm, phone-friendly design (frontend-design)

**What to build:** Give the three screens a calm study-app design: a warm off-white background, one strong accent colour, and distinctive but readable type. Study mode gets a big card in the centre that flips to show the answer, with clear Got it and Missed it buttons. Everything works on a phone. Behaviour doesn't change.

**Blocked by:** 03 (Study a deck with Leitner boxes)

**Status:** resolved

- [x] The design direction (palette, fonts, motion) is written down in a short note and applied consistently through shared theme tokens.
- [x] The study card is large, readable and centred. It flips with a 3D turn to show the answer; with reduced motion it cross-fades instead.
- [x] Got it (filled, accent) and Missed it (outlined) are clearly different without relying on colour alone. On a phone they're within thumb reach.
- [x] Every screen works at 375 px wide with no sideways scrolling, and every button is at least 44 px tall (AC-25).
- [x] Keyboard focus is always visible. Form errors are linked to their fields and announced (stories 36, 37). Text contrast meets WCAG AA.
- [x] All existing tests still pass, and no logic changes.

## Comments

**Implemented on branch `ticket-4`** using the frontend-design skill's guidance (one clear concept, distinctive type, one dominant accent).

**Design note: "an index card on a warm paper desk"**
- Palette: warm paper `#f7f2e8` with a faint grain, card stock `#fffdf8`, ink `#23201b` / `#5f574c`, hairlines `#e2d7c5`. The single accent is vermilion ink `#b93c14`: white on it is 5.6:1, and it is 5.0:1 on the paper (WCAG AA).
- Type: Newsreader for display and card text, Atkinson Hyperlegible Next for the UI (a typeface designed for legibility).
- The study card is a ruled index card with a vermilion header rule. "Show answer" turns it over in 3D (600 ms). With reduced motion it cross-fades instead.
- "Got it" is filled with the accent and has a check mark; "Missed it" is outlined with an arrow. They differ by more than colour. On phones they sit in a bottom bar within thumb reach.
- One staggered rise on page load. Tokens live in the `@theme` block of the global stylesheet.

**Checks (headless browser at 390 px and 1280 px, with and without reduced motion):** no sideways scrolling, no button under 44 px, and focus moves to the revealed answer so it gets read out. All 45 tests still pass.
