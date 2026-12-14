# StudySprint: assignment submission (Build and Ship StudySprint)

Muhammad Hamza · FDE Track, Week 3. The same content as one PDF: [StudySprint-submission.pdf](StudySprint-submission.pdf).

## 1–4. Links

| Item | Link |
| ---- | ---- |
| 1. GitHub repo (public) | https://github.com/hamzaqurashii12/studysprint |
| 2. Live Vercel URL | https://studysprint-gilt.vercel.app (data in Supabase Postgres) |
| 3. PRD file | [`.scratch/studysprint/spec.md`](../../.scratch/studysprint/spec.md) |
| 4. Tickets folder | [`.scratch/studysprint/issues/`](../../.scratch/studysprint/issues/) |

## 5. `npm test` passing (55 tests)

![npm test: 5 test files, 55 tests passed](npm-test.png)

These include the six required: box 2 + correct → 3; box 5 + correct stays 5; box 4 + wrong → 1; for boxes 3, 1, 2 the box-1 card is next; an empty front gives "Front is required"; a 201-character back is rejected.

## 6. `git log --oneline` (29 commits at submission)

![git log --oneline](git-log.png)

## 7. Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
It recommended testing only the pure functions. I disagreed and asked for a few tests that call the server actions directly, using an in-memory fake instead of Supabase. A pure `validateCard` test still passes even if a server action forgets to call it, and CLAUDE.md says validation must happen on the server. I also changed the deck-name limit from 200 to 80 characters, because a deck name is a short title that has to fit on a phone screen (and 80 matches the brief's schema).

**2. What did you cut from scope, and why?**
I cut login and accounts, editing cards or decks, images, rich text, import/export, stats, streaks, reminders and date-based scheduling. Each one adds auth, forms or tables that don't fit a 2-hour build and isn't needed to prove the Leitner loop. Deleting a deck and per-box counts were kept only as stretch goals, built after the core flow worked end to end.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**
The code review (the `code-review` skill) found that browsers submit a line break in a text area as `\r\n` (I confirmed it: typing "a", Enter, "b" arrives at the server as `"a\r\nb"`). So a two-line card showing "200/200" was rejected as 201 characters. I wrote a failing test first ("counts a line break as one character even when the browser sends it as \r\n"), then normalised line breaks on the server. Earlier, reading my own test diff showed a test that only exercised the in-memory fake rather than real code, so I removed it before committing.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md is always-on project context: short rules and facts about this repo (the stack, the commands, "the secret key is server-only", "ask before adding packages") that load into every session. A skill like tdd is a reusable how-to that loads only when the task calls for it. It teaches a way of working (red → green one test at a time, test at agreed seams, avoid tautological tests) that applies in any project.

**5. Why must .env.local never be committed, and where do the keys live in production?**
It holds the Supabase secret key, which bypasses row level security. Anyone who finds it in a public repo, including its git history, can read or wipe the database, and bots scan GitHub for keys within minutes. In production the keys live in Vercel's encrypted Environment Variables (Project → Settings → Environment Variables), injected into the server at runtime. Locally they stay in the git-ignored `.env.local`.
