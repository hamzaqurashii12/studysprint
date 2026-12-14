# 03: Study a deck with Leitner boxes

**What to build:** From a deck page, the student starts a study session. Cards come one at a time, lowest box first (oldest first within a box), showing only the front. "Show answer" reveals the back. Then **Got it** moves the card up one box (max 5) and **Missed it** sends it back to box 1. The server saves each answer immediately. Each card appears once, and a summary ends the session.

**Blocked by:** 02 (Add cards to a deck, with validation)

**Status:** ready-for-agent

- [ ] The deck page has a Study button. An empty deck shows "No cards to study yet" with a link back to the deck (AC-15).
- [ ] With cards in boxes 3, 1 and 2, the box-1 card comes first, then box 2, then box 3. Within a box, the oldest card comes first (AC-16, AC-17).
- [ ] Only the front shows until "Show answer". The grading buttons appear only after that (AC-18).
- [ ] Got it moves a box-2 card to box 3. A box-5 card stays in box 5. Missed it moves a box-4 card to box 1. Each answer is saved immediately, and the deck page shows the new box after a reload (AC-19, AC-20, AC-21).
- [ ] The server computes the new box from the stored box. The browser never sends a box number.
- [ ] The screen shows the current card's box and the progress, e.g. "3 of 10" (AC-24).
- [ ] Each card is shown once per session. A summary shows how many were got and how many were missed, with "Study again" and "Back to deck" (AC-22).
- [ ] If saving fails, the message is "Couldn't save your answer. Try again." and the student stays on the same card (AC-23).
- [ ] Tests are written first and pass:
  - "A card in box 2 answered correctly moves to box 3"
  - "A card in box 5 answered correctly stays in box 5"
  - "A card in box 4 answered wrong goes to box 1"
  - "Given cards in boxes 3, 1, 2, the next card is the box-1 card"
  - the oldest-first tie-break
  - a session shows each card once and counts got and missed
  - the record-answer action stores the box computed on the server
