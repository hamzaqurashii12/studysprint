# 06: Stretch: per-box counts and deleting a deck

**What to build:** On the home page, each deck shows how many of its cards sit in each of boxes 1 to 5. On the deck page, "Delete deck" asks "Are you sure?" first. Confirming deletes the deck and all its cards and returns to the home page. Cancelling keeps everything.

**Blocked by:** 02 (Add cards to a deck, with validation). It's a stretch goal, so start it only once tickets 01 to 04 work end to end.

**Status:** ready-for-agent

- [ ] Each deck on the home page shows its per-box counts for boxes 1 to 5 (AC-32).
- [ ] "Delete deck" first shows "Are you sure? This deletes the deck and its N cards." with "Yes, delete deck" and "Cancel" (AC-31).
- [ ] Confirming deletes the deck and its cards (cascade) and returns home, where the deck is gone. Cancelling changes nothing.
- [ ] Deleting a deck that's already gone shows "Deck not found" instead of crashing.
- [ ] Tests are written first and pass: box counts for a mix of boxes, the delete action removing a deck and its cards, and a malformed id returning "Deck not found".
