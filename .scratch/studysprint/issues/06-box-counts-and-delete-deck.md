# 06: Stretch: per-box counts and deleting a deck

**What to build:** On the home page, each deck shows how many of its cards sit in each of boxes 1 to 5. On the deck page, "Delete deck" asks "Are you sure?" first. Confirming deletes the deck and all its cards and returns to the home page. Cancelling keeps everything.

**Blocked by:** 02 (Add cards to a deck, with validation). It's a stretch goal, so start it only once tickets 01 to 04 work end to end.

**Status:** resolved

- [x] Each deck on the home page shows its per-box counts for boxes 1 to 5 (AC-32).
- [x] "Delete deck" first shows "Are you sure? This deletes the deck and its N cards." with "Yes, delete deck" and "Cancel" (AC-31).
- [x] Confirming deletes the deck and its cards (cascade) and returns home, where the deck is gone. Cancelling changes nothing.
- [x] Deleting a deck that's already gone shows "Deck not found" instead of crashing.
- [x] Tests are written first and pass: box counts for a mix of boxes, the delete action removing a deck and its cards, and a malformed id returning "Deck not found".

## Comments

**Implemented on branch `ticket-6`** once tickets 01 to 04 worked end to end. Tests came first (red commit), then the code (green).

- Tests: 2 for `countByBox` and 3 for `deleteDeckAction`; the store fake cascades like the database. All 50 tests pass.
- Checked end to end against Postgres + PostgREST:
  - the deck tile showed B1=1, B2=1, B3=1, B4=0, B5=1
  - "Are you sure? This deletes the deck and its 4 cards." appeared with focus on Cancel, and cancelling deleted nothing
  - confirming redirected home, the deck was gone, and `on delete cascade` removed all 4 cards
  - the old deck URL then showed "Deck not found"
- Timeline note: this stretch ticket was built before the first deploy (ticket 05), because the deploy needs the owner's Supabase, GitHub and Vercel accounts. The rule "MVP works end to end first" was met locally.
