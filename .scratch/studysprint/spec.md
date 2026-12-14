# StudySprint: Product Requirements Document (spec)

**Status:** ready-for-agent
**Tickets:** one file per ticket in [`issues/`](./issues/), next to this file
**Process:** decisions below came out of a `/grill-me` session, then `/to-spec`

## Problem Statement

Students who have to memorise lots of small facts (definitions, dates, vocabulary, formulas) usually re-read their notes, which is slow and passive. Or they flip through a pile of flashcards in the same order every time, which spends most of the session on cards they already know. They want a tiny, free tool with no sign-up. They type questions and answers into decks and study them so that the cards they keep getting wrong come up first and the ones they know come up last.

**Users.** The primary user is a student studying alone, on a laptop or a phone, a few minutes at a time. There are no accounts. The app is one shared space: anyone with the URL sees and studies the same decks. The secondary user is the course instructor, who opens the live URL to check that creating decks, adding cards and studying all work.

## Solution

StudySprint is a web app with three screens:

1. **Decks (home):** create a deck by name and see every deck with its card count.
2. **Deck:** add cards (front = question, back = answer) with clear validation messages, and see the deck's cards with the Leitner box each one is in.
3. **Study:** one card at a time, front first. Reveal the answer, then mark **Got it** or **Missed it**. Got it moves the card up one Leitner box (max 5). Missed it sends it back to box 1. Cards in lower boxes are shown first. Each answer is saved straight away, and a summary appears at the end.

Data lives in Supabase Postgres. Only server code touches it, using a secret key; the browser never talks to the database. The app is deployed on Vercel and redeploys on every push to `main`.

## User Stories

**Decks**

1. As a student, I want to create a deck by typing a name, so that I can group cards by subject.
2. As a student, I want spaces at the start and end of a deck name removed, so that " Biology " and "Biology" are the same name.
3. As a student, I want to see "Deck name is required" when I submit an empty name, so that I don't create a nameless deck.
4. As a student, I want to be told when a deck name is longer than 80 characters, so that names stay short enough to read on a phone.
5. As a student, I want to see all decks on the home page, newest first, so that the deck I just made is easy to find.
6. As a student, I want each deck to show how many cards it holds, so that I know which decks are ready to study.
7. As a student, I want to open a deck from the list, so that I can add cards to it or study it.
8. As a student, I want a clear "Deck not found" page when a deck link is wrong or the deck is gone, so that I don't see a crash.

**Cards**

9. As a student, I want to add a card with a front (question) and a back (answer), so that I can quiz myself later.
10. As a student, I want to see "Front is required" when the front is empty, so that I never save a card with no question.
11. As a student, I want to see "Back is required" when the back is empty, so that every card has an answer.
12. As a student, I want to be told when the front or back is longer than 200 characters, so that cards stay readable at a glance.
13. As a student, I want a live character count while I type, so that I can see how close I am to the limit.
14. As a student, I want what I typed to stay in the form when saving fails, so that I can fix it instead of retyping it.
15. As a student, I want the form to clear after a successful save and be ready for the next card, so that I can add many cards quickly.
16. As a student, I want a new card to appear in the deck straight away, in box 1, so that I can see it was saved.
17. As a student, I want to see each card's front, back and current box on the deck page, so that I can check my cards and my progress.
18. As a student, I want length counted the same way the database counts it (a simple emoji such as 😀 is one character), so that the app and the database never disagree about the limit.

**Study**

19. As a student, I want to start studying a deck with one tap, so that I can begin quickly.
20. As a student, I want to see one card at a time with only the front showing, so that I try to recall the answer first.
21. As a student, I want to flip the card to reveal the answer, so that I can check myself.
22. As a student, I want the Got it and Missed it buttons to appear only after I have seen the answer, so that I grade myself honestly.
23. As a student, I want Got it to move the card up one box (up to box 5), so that cards I know come back later.
24. As a student, I want Missed it to send the card back to box 1, so that the cards I don't know get practised first next time.
25. As a student, I want cards in lower boxes shown first, so that each session starts with what I know least.
26. As a student, I want cards in the same box shown oldest first, so that the order is predictable.
27. As a student, I want to see the current card's box and how far through the session I am, so that I can see my progress.
28. As a student, I want every answer saved straight away, so that leaving in the middle of a session loses nothing.
29. As a student, I want each card shown only once per session, so that a session has a clear end.
30. As a student, I want a summary at the end (how many I got and how many I missed) and a "Study again" button, so that I can go round again.
31. As a student, I want to be told when a deck has no cards yet, with a way to add some, so that I'm not dropped onto an empty study screen.
32. As a student, I want a clear message if an answer couldn't be saved, so that I know to try again.

**Everywhere**

33. As a student, I want the app to work well on my phone, with big tap targets and nothing cut off, so that I can study anywhere.
34. As a student, I want a calm, readable design, so that studying feels focused rather than noisy.
35. As a student, I want a friendly error page if the database can't be reached, so that I know it isn't my fault and can try again.
36. As a keyboard user, I want every action reachable and visibly focused, so that I can use the app without a mouse.
37. As a screen-reader user, I want validation errors announced and linked to their fields, so that I know what to fix.

**Owner, developer and instructor**

38. As the owner, I want the database reachable only by our server with a secret key, so that nobody can read or wipe the data from a browser.
39. As the owner, I want no API key or `.env` file in the GitHub repo, so that secrets can't leak.
40. As the instructor, I want the app live on a public Vercel URL, so that I can try it myself.
41. As the developer, I want every push to `main` to redeploy automatically, so that the live site always matches `main`.
42. As the developer, I want automated tests for the Leitner rules and the validation, so that I can change code without breaking the core behaviour.

**Stretch (only after the MVP works end to end)**

43. As a student, I want to delete a deck after an "Are you sure?" step, so that I can remove decks I no longer need without deleting one by accident.
44. As a student, I want to see how many cards are in each box for every deck, so that I can tell how well I know a deck at a glance.
45. As the developer, I want a GitHub Action to run lint, tests and a build on every push, so that broken code is caught before it is deployed.

## Acceptance Criteria

Each criterion is a concrete check that a person or an automated test can perform.

### Decks

- **AC-1** Submitting "Biology" creates a deck called "Biology", which appears at the top of the deck list without a manual reload.
- **AC-2** Submitting an empty or spaces-only name shows "Deck name is required" and creates nothing.
- **AC-3** An 81-character name shows "Deck name must be 80 characters or fewer" and creates nothing. An 80-character name is accepted.
- **AC-4** " Biology " is saved as "Biology".
- **AC-5** Decks are listed newest first. Each shows its card count as "0 cards", "1 card" or "N cards".
- **AC-6** Opening a deck link for a deck that doesn't exist, or one with a malformed id, shows a "Deck not found" page with a link back home. The page is marked `noindex`, never a crash or a blank screen.

### Cards

- **AC-7** Saving a card with an empty front shows "Front is required" and saves nothing.
- **AC-8** Saving a card with an empty back shows "Back is required" and saves nothing.
- **AC-9** A 201-character front or back is rejected with "Front must be 200 characters or fewer" or "Back must be 200 characters or fewer". Exactly 200 characters is accepted.
- **AC-10** A spaces-only side counts as empty. Spaces at the start and end are trimmed before saving. If both sides are invalid, both messages show at once.
- **AC-11** Length is counted in Unicode characters (code points), exactly like Postgres `char_length`, so a front made of 200 "😀" is accepted and 201 is rejected.
- **AC-12** After a failed save, the typed front and back are still in the form. After a successful save, the form is empty and the cursor is back in the front field.
- **AC-13** A new card is saved in box 1 and appears in the deck's card list immediately. The deck's card count on the home page goes up by one.
- **AC-14** The server rejects invalid input even when the browser is bypassed, because validation runs inside the server action.

### Study

- **AC-15** The deck page has a Study button. For a deck with no cards, the study screen says "No cards to study yet" and links back to the deck.
- **AC-16** Given cards in boxes 3, 1 and 2, the first card shown is the box-1 card, then the box-2 card, then the box-3 card.
- **AC-17** Cards in the same box are shown oldest first.
- **AC-18** Only the front is visible at first. After "Show answer", the back is visible, and only then can the card be graded.
- **AC-19** Got it on a box-2 card stores box 3. Reloading the deck page shows "Box 3" for that card.
- **AC-20** Got it on a box-5 card keeps it in box 5.
- **AC-21** Missed it on a box-4 card stores box 1.
- **AC-22** Each card appears at most once per session. After the last card, a summary shows how many were got and how many were missed, with "Study again" and "Back to deck".
- **AC-23** If saving an answer fails, the student sees "Couldn't save your answer. Try again." and stays on the same card.
- **AC-24** The study screen shows the current card's box (e.g. "Box 2") and the progress (e.g. "3 of 10").

### Quality, security and delivery

- **AC-25** At 375 px wide (a phone), every screen works with no sideways scrolling, and every button is at least 44 px tall.
- **AC-26** The secret key is read only on the server. It is never sent to the browser, never prefixed `NEXT_PUBLIC_`, and never printed in logs or error messages.
- **AC-27** With RLS on and no policies, the publishable (anon) key can't read or write either table.
- **AC-28** `npm test` passes with at least 6 tests, including every required test listed under Testing Decisions.
- **AC-29** On the live Vercel URL, the instructor can create a deck, add cards and study, and the data survives a reload.
- **AC-30** The GitHub repo contains no `.env` file and no API key.

### Stretch (only after the MVP works end to end)

- **AC-31** "Delete deck" first asks "Are you sure?". Confirming deletes the deck and all its cards, then returns to the home page. Cancelling keeps everything.
- **AC-32** Each deck on the home page shows how many of its cards are in each of boxes 1 to 5.
- **AC-33** A GitHub Action runs lint, the tests and the production build on every push and pull request.

## Leitner Rules (exact)

1. There are exactly **5 boxes**, numbered 1 to 5. Box 1 holds the cards you know least, box 5 the cards you know best.
2. A **new card starts in box 1**.
3. **Correct (Got it):** the card moves up exactly one box, so new box = box + 1, capped at 5. A card in box 5 stays in box 5.
4. **Wrong (Missed it):** the card goes back to box 1, whatever box it was in.
5. **Order:** in a study session, the next card is the one in the **lowest box** among cards not yet shown in this session. Within a box, the **oldest card comes first** (earliest created), then the card id breaks any remaining tie. The same data always gives the same order.
6. **Session:** a session is one pass over the whole deck. Every card is shown at most once, even one that was just sent back to box 1. The session ends when every card has been shown. Leaving early is fine because each answer is already saved.
7. **Why known cards come back less often:** every session starts from box 1. A student who stops early, or has little time, always practises the cards they know least, and well-known cards in high boxes are reached last.
8. The **server** works out the new box from the box stored in the database and saves it straight away. The browser never sends a box number.
9. There are **no dates, timers or due schedules** in this MVP.

| Box now | After Got it | After Missed it |
| ------- | ------------ | --------------- |
| 1       | 2            | 1               |
| 2       | 3            | 1               |
| 3       | 4            | 1               |
| 4       | 5            | 1               |
| 5       | 5            | 1               |

## Data Model

Two tables in Supabase Postgres (schema `public`). The SQL is committed to the repo and run once in the Supabase SQL editor.

**decks**

| Column     | Type        | Rules                                           |
| ---------- | ----------- | ----------------------------------------------- |
| id         | uuid        | primary key, default `gen_random_uuid()`        |
| name       | text        | not null, 1 to 80 characters (trimmed by the app) |
| created_at | timestamptz | not null, default `now()`                       |

**cards**

| Column     | Type        | Rules                                                |
| ---------- | ----------- | ---------------------------------------------------- |
| id         | uuid        | primary key, default `gen_random_uuid()`             |
| deck_id    | uuid        | not null, references `decks(id)` **on delete cascade** |
| front      | text        | not null, 1 to 200 characters                        |
| back       | text        | not null, 1 to 200 characters                        |
| box        | int         | not null, default 1, between 1 and 5                 |
| created_at | timestamptz | not null, default `now()`                            |

- An index on `cards(deck_id)` keeps "all cards in a deck" fast.
- **Row level security** is enabled on both tables with **no policies**, so the publishable (anon) key gets nothing. The server uses the secret key (the service role), which bypasses RLS, and the SQL grants it table access explicitly.
- There's no review-history table: a card's box is the only progress stored.
- The database check constraints repeat the app's validation as a second line of defence.

## Implementation Decisions

- **Architecture:** Next.js App Router (TypeScript) on Vercel. Server Components read data and Server Actions write it. There are no API routes and no database access from the browser.
- **Modules:**
  - **Leitner rules** (pure): the box a card moves to after an answer, and the study order (which card comes next). No I/O.
  - **Validation** (pure): checks and cleans a deck name and a card (trim, required, max length in characters). It returns either the clean values or one error message per field, using exactly the messages in the acceptance criteria.
  - **Study session** (pure): the state of one session (current card, whether the answer is showing, which cards were shown, got and missed counts), driven by the Leitner order.
  - **Store** (data access): a small interface to list decks with card and box counts, get a deck, create a deck, list a deck's cards, create a card, get a card, set a card's box, and delete a deck. One implementation talks to Supabase with the secret key and is server-only. An in-memory implementation stands in for it in tests.
  - **Server actions:** create deck, add card, record answer, and delete deck (stretch). Each one checks its input on the server: ids must be UUIDs, text goes through the validation module, and the box is computed with the Leitner module. It then calls the store, refreshes the affected pages and returns a typed result. Validation problems are returned as field errors, never thrown, so the form can show them.
- **Server action contracts:**
  - *Create deck:* takes a name. Returns success, or a `name` error plus the typed value.
  - *Add card:* takes a deck id, front and back. Returns success, or `front`/`back` errors (both at once when both are wrong) plus the typed values. An unknown or malformed deck id returns "Deck not found".
  - *Record answer:* takes a card id and whether it was correct. Returns the card's new box, computed on the server from the stored box, or an error message. An unknown or malformed card id returns "Card not found".
  - *Delete deck (stretch):* takes a deck id, deletes the deck (its cards go with it) and returns to the home page.
- **Freshness:** pages are rendered per request and refreshed after each change, so lists are never stale.
- **Forms:** the deck name is a single-line input, and front and back are multi-line text areas. Card text is shown as plain text with its line breaks kept. Submit and grade buttons are disabled while their action runs, so double clicks can't save twice. If the database fails during a save, the form shows "Something went wrong. Try again." and keeps the input.
- **Validation UX:** the server is the source of truth. The browser shows a live character counter but doesn't block typing with `maxlength` or `required`, so the server's messages (e.g. "Front is required") are what the user sees.
- **Errors:** an unknown or malformed deck id shows the 404 page. A database failure while loading a page shows a friendly error page with "Try again". A database failure inside an action shows a short message in the form and keeps the user's input. Error messages never include keys or raw database details.
- **Security:** `SUPABASE_URL` and `SUPABASE_SECRET_KEY` come only from `process.env` and are read only in server-only code. Locally they live in `.env.local`, which git ignores. In production they live in Vercel's Environment Variables.
- **Packages:** only Next.js, React, Tailwind, `@supabase/supabase-js` and Vitest, plus the scaffold's TypeScript and ESLint tooling. No ORM, form library, UI kit or testing library.
- **UI direction (ticket 04):** a calm study app with a warm off-white background and one strong accent colour. Study mode has a big readable card in the centre that flips to show the answer, plus clear Got it and Missed it buttons. The layout is phone-first and respects reduced-motion settings.

## Testing Decisions

- **What a good test is:** it checks behaviour through a module's public interface, with the expected value written out from this spec (e.g. "box 2 + Got it → 3"), never recomputed the way the code computes it. Tests survive refactors because they don't look inside.
- **Seams under test (agreed in the grilling session):**
  1. **Leitner rules** (main seam): the box after an answer, and the next card / study order.
  2. **Validation** (main seam): the deck name and card rules, with their exact messages.
  3. **Study session:** the order through a session, each card shown once, the summary counts.
  4. **Server actions** (thin integration seam): the exported actions are called directly. The store module (the only code that imports supabase-js) is swapped for an in-memory fake, which is a fake at the database boundary, and the framework's refresh and redirect calls are stubbed. These tests prove the server really validates and really stores the computed box. The real Supabase store is checked by the smoke test on the live URL.
- **Not tested automatically:** React components and pages (checked by hand on localhost and on the live URL), and Supabase itself.
- **Required tests** (from the assignment; all must exist and pass):

  | Area           | Test                                                              |
  | -------------- | ----------------------------------------------------------------- |
  | Correct answer | A card in box 2 answered correctly moves to box 3                 |
  | Top box        | A card in box 5 answered correctly stays in box 5                 |
  | Wrong answer   | A card in box 4 answered wrong goes to box 1                      |
  | Study order    | Given cards in boxes 3, 1, 2, the next card is the box-1 card     |
  | Validation     | A card with an empty front is rejected with "Front is required"   |
  | Validation     | A card with a 201-character back is rejected                      |

- **Prior art:** none yet (new repo). These tests set the pattern.
- **Process:** each test is written first and seen failing (red), then the code that makes it pass is written (green), one behaviour at a time. A test is never deleted or weakened to make it pass.

## Out of Scope

- Login, accounts, per-user data, or sharing between users. It's one shared space: anyone with the URL can see and change everything, which is accepted for this assignment.
- Editing decks or cards, deleting cards, renaming decks. Deleting a deck is a stretch goal only.
- Images, rich text, markdown, import/export, search.
- Statistics pages, charts, streaks, reminders, notifications.
- Spaced-repetition scheduling by date, timers, shuffling, typed-answer checking, multiple choice.
- Review history or analytics tables.
- Anything that needs a paid service or an API key besides Supabase. No AI features.
- Offline mode, PWA install, dark mode, languages other than English.

## Stretch Goals (only after the MVP works end to end)

1. Delete a deck, with an "Are you sure?" step (AC-31).
2. Show how many cards are in each box, per deck (AC-32).
3. A GitHub Action that runs lint, tests and the build on every push (AC-33).
4. Run the code-review skill on the finished work and fix what it finds.

## Decisions From the Grilling Session

| #   | Question                        | Recommendation                                                         | Decision |
| --- | ------------------------------- | ---------------------------------------------------------------------- | -------- |
| 1   | Data ownership without login    | One shared space; the box is a column on the card                      | Accepted |
| 2   | How an answer is graded         | Self-graded after revealing the back                                   | Accepted |
| 3   | Shape of a study session        | One pass, lowest box first, oldest first within a box, save each answer | Accepted |
| 4   | Operations in the MVP           | Only create deck, add card, study; deck name up to 200 characters      | **Changed:** deck names are capped at **80** characters (a name is a short title, 80 matches the schema in the brief, and it fits on a phone). Delete deck and per-box counts go on the stretch list |
| 5   | Engineering setup and tests     | Pure-function tests only; only vitest and supabase-js added            | **Changed:** also test the server actions against an in-memory fake, because a pure validation test still passes if an action forgets to validate. The packages are accepted |
| 6   | Where the test fake plugs in    | Own store module, faked with `vi.mock`; only the first error returned; creating a deck jumps to its page | **Accepted with changes:** show every field's error at once; keep "Deck name is required" wording; stay on the deck list after creating a deck (so ticket 01 works alone and several decks can be made in a row) |
| 7   | Schema                          | The schema above                                                        | **Accepted**, plus a named index, `if not exists` (safe to re-run) and explicit grants to the service role |
| 8   | What "live" means               | Deploy right after ticket 01; live = smoke test passes on production   | **Accepted.** Ticket 01 is the full create-and-list slice (not a bare scaffold), so the first deploy already proves the database path |

The grilling ended with "list every decision and the open questions with defaults; I accept all the defaults". These defaults are part of this spec: stay on the deck page after adding a card; the 404 page for unknown or malformed ids; "Something went wrong. Try again." on database failures; buttons disabled while saving; the server never trusts a box number from the browser; `revalidatePath` for every changed page; "Study again" uses the updated boxes; the Study button is always visible; plain text with line breaks kept; no extra `revoke`s; the README lists variable names (no `.env.example`, because `.gitignore` ignores `.env*`).

Three small refinements made while writing this spec, on purpose:

1. The home list also shows each deck's **card count** (the default showed names only). It comes from the same query and tells you which decks are ready to study.
2. Study mode shows the current card's **box** (the default hid it), so the Leitner rules can be seen working.
3. Length is counted in **code points like Postgres `char_length`**, not with JavaScript `.length` (the default). Both are safe, but code points mean the app and the database count the same way, so an emoji counts as one character.

**Smoke test (definition of live):** on the production URL, create a deck, add 3 cards, study them, then check that the boxes changed on the deck page.

## Further Notes

- The time budget is about 2 hours. If time runs short, cut features (stretch goals first), not steps (tests, commits, deploy).
- Supabase's free plan pauses a project after a period of inactivity. If the live app stops loading data weeks later, restore the project from the Supabase dashboard.
- Known limitation: with no accounts, two people studying the same deck move the same cards.
