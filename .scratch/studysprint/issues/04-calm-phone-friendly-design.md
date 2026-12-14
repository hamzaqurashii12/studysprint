# 04: Calm, phone-friendly design (frontend-design)

**What to build:** Give the three screens a calm study-app design: a warm off-white background, one strong accent colour, and distinctive but readable type. Study mode gets a big card in the centre that flips to show the answer, with clear Got it and Missed it buttons. Everything works on a phone. Behaviour doesn't change.

**Blocked by:** 03 (Study a deck with Leitner boxes)

**Status:** ready-for-agent

- [ ] The design direction (palette, fonts, motion) is written down in a short note and applied consistently through shared theme tokens.
- [ ] The study card is large, readable and centred. It flips with a 3D turn to show the answer; with reduced motion it cross-fades instead.
- [ ] Got it (filled, accent) and Missed it (outlined) are clearly different without relying on colour alone. On a phone they're within thumb reach.
- [ ] Every screen works at 375 px wide with no sideways scrolling, and every button is at least 44 px tall (AC-25).
- [ ] Keyboard focus is always visible. Form errors are linked to their fields and announced (stories 36, 37). Text contrast meets WCAG AA.
- [ ] All existing tests still pass, and no logic changes.
