# Code review: StudySprint (stretch goal)

Run with the `code-review` skill's two-axis method on `3d94e82...main` (every change since the tickets). A **Standards** sub-agent and a **Spec** sub-agent ran in parallel; their findings are kept separate below. All fixes are on branch `review-fixes`, tests first where the finding was a bug.

## Standards (CLAUDE.md, AGENTS.md, smell baseline)

| # | Finding | Kind | Outcome |
|---|---------|------|---------|
| 1 | `cardCountLabel` ("0 cards / 1 card") had no test | HARD | **Fixed:** `lib/format.test.ts` |
| 2 | Focus-after-error and stay-on-card-on-failure live in components with no unit test | HARD | **Accepted:** component behaviour, checked in browser runs; the logic they rely on is tested |
| 3 | Ticket status `done` isn't a documented tracker word | HARD | **Fixed:** `resolved`, and `claimed` for 05 |
| 4 | Study page ignored the box the server saved, so a retry or a second tab could drift from the DB | BUG | **Fixed:** `gradeCurrentCard(session, correct, savedBox)` + test |
| 5 | Deck page and study page repeated the deck-loading code | Duplicated Code | **Fixed:** shared deck loader |
| 6 | `{ front, back }` and `"front" \| "back"` repeated; `StudyCard` copied `Card` | Data Clumps | **Fixed:** `CardText`, `CardSide`, `StudyCard = Omit<Card, "deckId">` |
| 7 | `Studyable.box` typed as `number` | Primitive Obsession | **Fixed:** `Box` |
| 8 | `fail`, `face/label/text`, `cancelled` | Mysterious Name | **Fixed:** `throwDbError`, `*Class`, `focusDeleteButton` |
| 9 | Study page had its own copy of an error message | Divergent Change | **Fixed:** moved into the shared messages |
| 10 | Repeated `catch → console.error → SAVE_FAILED`, alert markup, `revalidatePath` pairs | Duplicated Code / Shotgun Surgery | **Accepted:** a few explicit lines read more clearly than a helper |
| 11 | `pickNextCard` only used by tests; `restartSession` only calls `startSession` | Speculative Generality | **Accepted:** `pickNextCard` is the assignment's required "next card" seam; `restartSession` names the "Study again" intent |

## Spec (PRD + tickets)

| # | Finding | Outcome |
|---|---------|---------|
| 1 | **Line breaks:** browsers submit textarea line breaks as `\r\n` (verified: typing "a↵b" sends `"a\r\nb"`). A two-line card showing 200/200 was rejected as 201 characters (stories 13 and 18) | **Fixed:** the server normalises `\r\n` to `\n` before counting and saving; red test first; checked in the browser (200/200 saves, stored length 200) |
| 2 | **Delete:** after a successful delete, a false "Something went wrong" flashed, because the redirect rejection was swallowed (AC-31) | **Fixed:** the redirect is left to Next's RedirectBoundary; the browser check saw no alert |
| 3 | **Study:** ignored the server's result; a deleted card left you stuck on "try again" (rule 8, AC-23) | **Fixed:** uses `result.box`; "Card not found" now shows that the card no longer exists |
| 4 | AC-32: box counts were hidden for decks with no cards | **Fixed:** shown for every deck |
| 5 | Ticket 02 claimed a unit test for "saved in box 1" | **Fixed:** wording corrected; box 1 is the DB default, checked in the browser |

Scope creep: nothing significant.

**Summary:** Standards had 11 findings; the worst was the study page ignoring the server's box (a bug). Spec had 5 findings; the worst was multi-line cards being rejected at a displayed 200/200.
