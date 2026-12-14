# 03: Study a deck with Leitner boxes

**What to build:** From a deck page, the student starts a study session. Cards come one at a time, lowest box first (oldest first within a box), showing only the front. "Show answer" reveals the back. Then **Got it** moves the card up one box (max 5) and **Missed it** sends it back to box 1. The server saves each answer immediately. Each card appears once, and a summary ends the session.

**Blocked by:** 02 (Add cards to a deck, with validation)

**Status:** resolved

- [x] The deck page has a Study button. An empty deck shows "No cards to study yet" with a link back to the deck (AC-15).
- [x] With cards in boxes 3, 1 and 2, the box-1 card comes first, then box 2, then box 3. Within a box, the oldest card comes first (AC-16, AC-17).
- [x] Only the front shows until "Show answer". The grading buttons appear only after that (AC-18).
- [x] Got it moves a box-2 card to box 3. A box-5 card stays in box 5. Missed it moves a box-4 card to box 1. Each answer is saved immediately, and the deck page shows the new box after a reload (AC-19, AC-20, AC-21).
- [x] The server computes the new box from the stored box. The browser never sends a box number.
- [x] The screen shows the current card's box and the progress, e.g. "3 of 10" (AC-24).
- [x] Each card is shown once per session. A summary shows how many were got and how many were missed, with "Study again" and "Back to deck" (AC-22).
- [x] If saving fails, the message is "Couldn't save your answer. Try again." and the student stays on the same card (AC-23).
- [x] Tests are written first and pass:
  - "A card in box 2 answered correctly moves to box 3"
  - "A card in box 5 answered correctly stays in box 5"
  - "A card in box 4 answered wrong goes to box 1"
  - "Given cards in boxes 3, 1, 2, the next card is the box-1 card"
  - the oldest-first tie-break
  - a session shows each card once and counts got and missed
  - the record-answer action stores the box computed on the server

## Comments

**Implemented on branch `ticket-3`.** Tests came first (red commit), then the code (green).

- Tests: 15 for the Leitner rules (including the four the assignment requires, word for word, and the full Got it / Missed it table), 4 for the study session, and 4 for `answerCardAction`. All 45 tests pass.
- Checked end to end in a browser against real Postgres + PostgREST. Cards were seeded in boxes 3, 1, 2 and 5:
  - they were shown in the order box 1, then 2, then 3, then 5
  - after Got it, Got it, Missed it, Got it, the database held A=1, B=2, C=3 and D=5 (box 5 stays 5)
  - the summary read "You got 3 of 4. Missed: 1.", and "Study again" started with the missed card
  - with the database API stopped, grading showed "Couldn't save your answer. Try again." and stayed on the same card
  - an empty deck showed "No cards to study yet."
- Note: Next 16 keeps the previous page in the DOM (hidden) for instant back-navigation, so browser checks must count only visible elements.
