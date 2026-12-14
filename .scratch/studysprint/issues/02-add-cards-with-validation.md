# 02: Add cards to a deck, with validation

**What to build:** From the deck list, a student opens a deck and sees its name, its card count and its cards (front, back and current box). They add a card with a front and a back. The server validates both sides: required, at most 200 characters, trimmed. Errors appear next to their fields and the typed text stays. A valid card is saved in box 1 and appears straight away.

**Blocked by:** 01 (Create and list decks)

**Status:** resolved

- [x] Clicking a deck opens its page with the name, the card count and the cards, newest first. Each card shows its front, its back and "Box N" (stories 7, 17).
- [x] An empty front shows "Front is required" and an empty back shows "Back is required". When both are empty, both messages show. Nothing is saved (AC-7, AC-8, AC-10).
- [x] 201 characters on either side shows "Front must be 200 characters or fewer" or "Back must be 200 characters or fewer". 200 is accepted. Length is counted in characters, so 200 emoji is accepted (AC-9, AC-11).
- [x] Both fields show a live character counter. There's no browser `maxlength` or `required` attribute that would hide the server's messages.
- [x] After a failed save, the typed text stays. After a successful save, the form clears and the cursor goes back to Front (AC-12).
- [x] A new card is in box 1 and appears immediately, and the count on the home page goes up (AC-13).
- [x] An unknown or malformed deck id shows the "Deck not found" page (AC-6). Adding a card to a deck that no longer exists returns "Deck not found".
- [x] Tests are written first and pass: "A card with an empty front is rejected with 'Front is required'", "A card with a 201-character back is rejected", 200 characters accepted, trimming, emoji counting, and the add-card action (a valid card is stored, invalid input stores nothing) (AC-14). "New cards start in box 1" comes from the database default and is checked in the browser, not by a unit test.

## Comments

**Implemented on branch `ticket-2`.** Tests came first (red commit), then the code (green).

- Tests: 8 for card validation, including the two the assignment requires, and 4 for `addCardAction`. All 20 tests pass.
- Checked end to end against the local Postgres + PostgREST stand-in, at 390 px:
  - both blank shows both messages at once
  - the counter shows 201/200; a 201-character back is rejected and the front is kept
  - a valid save clears the form and puts focus back on Front; the card shows "Box 1"
  - the counts update on the deck page and the home page
- Unknown or malformed ids show "Deck not found" with `noindex`. The status is 200, not 404: the page streams inside Suspense, and Next 16.5 cannot change the status after streaming starts (documented in the bundled not-found docs). Unknown URLs return a real 404.
