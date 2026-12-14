# StudySprint

A small flashcard app. Create decks, add cards (question on the front, answer on the back), then study them with **Leitner boxes**: cards you miss come back first, and cards you know come back less often.

**Live app:** https://studysprint-gilt.vercel.app

Built for the "Build and Ship StudySprint" assignment. The focus is the engineering process: skills in Claude Code → PRD → tickets → test-first build on git branches → GitHub → Vercel + Supabase.

## Features

- Create decks and see them newest first, with card counts and how many cards sit in each box
- Add cards with server-side validation: front and back are required and capped at 200 characters, with all errors shown at once
- Study mode: one card at a time and a card that flips to reveal the answer. You grade yourself with **Got it** or **Missed it**, and every answer is saved straight away
- Delete a deck, after an "Are you sure?" step
- Calm, phone-first design. It works at 375 px wide, has 44 px+ tap targets, and respects reduced-motion settings

## Leitner rules

There are 5 boxes. A new card starts in box 1.

| Box now | Got it | Missed it |
| ------- | ------ | --------- |
| 1       | 2      | 1         |
| 2       | 3      | 1         |
| 3       | 4      | 1         |
| 4       | 5      | 1         |
| 5       | 5      | 1         |

A study session goes through the deck once: **lowest box first**, and the oldest card first within a box. The server computes and saves the new box, so the browser never sends a box number.

## Project documents

| What | Where |
| ---- | ----- |
| PRD (spec) | [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md) |
| Tickets (one per file, with blockers) | [`.scratch/studysprint/issues/`](.scratch/studysprint/issues/) |
| Project rules for Claude Code | [`CLAUDE.md`](CLAUDE.md) |
| Skills used, and how | [`skill.md`](skill.md) |
| Skills setup (local markdown issue tracker) | [`docs/agents/`](docs/agents/) |
| Database schema | [`supabase/schema.sql`](supabase/schema.sql) |

## Tech stack

Next.js 16 (App Router, TypeScript, Cache Components), Tailwind CSS 4, Supabase Postgres via `@supabase/supabase-js`, and Vitest. Deployed on Vercel; npm is the package manager. There's no AI and no paid service.

## Run it locally

1. **Install:** Node.js 22 or newer, then `npm install`.
2. **Database:** in a free [Supabase](https://supabase.com) project, open **SQL Editor → New query**, paste [`supabase/schema.sql`](supabase/schema.sql) and click **Run**. It's safe to run twice.
3. **Keys:** create a file called `.env.local` in the project folder with these two variables. Find the values in Supabase under **Project Settings → API Keys**:

   ```
   SUPABASE_URL=
   SUPABASE_SECRET_KEY=
   ```

   `.env.local` is ignored by git and must never be committed. The secret key starts with `sb_secret_`; on older projects it's the `service_role` key.

4. **Start:** `npm run dev`, then open http://localhost:3000.

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Start the dev server |
| `npm test` | Run the tests (Vitest) |
| `npm run lint` | Run ESLint |
| `npm run build` | Production build (needs no keys) |

## Tests

The tests were written before the code, one red → green step at a time, and cover four seams:

- **Leitner rules** (`lib/leitner.test.ts`): box 2 + correct → 3; box 5 + correct stays 5; box 4 + wrong → 1; for boxes 3, 1, 2 the next card is the box-1 card; the full rules table; the oldest-first tie-break; per-box counts.
- **Validation** (`lib/validation.test.ts`): an empty front gives "Front is required"; a 201-character back is rejected; 200 is accepted; trimming; both errors at once; an emoji counts as one character, as in Postgres.
- **Study session** (`lib/study-session.test.ts`): lowest box first, no grading before the answer is revealed, every card shown once, totals, and "Study again" using the updated boxes.
- **Server actions** (`app/actions.test.ts`): run against an in-memory store that stands in for Supabase. They prove the server validates, saves trimmed text, stores the server-computed box, deletes decks with their cards, and rejects bad ids.

A GitHub Action ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs lint, the tests and a build on every push.

## Deploy (Vercel)

1. Import this GitHub repo in Vercel (**Add New… → Project**). The Next.js preset is detected automatically.
2. Before you deploy, add the environment variables `SUPABASE_URL` and `SUPABASE_SECRET_KEY` with the same values as in `.env.local`.
3. Deploy. After that, every push to `main` redeploys. If you change an environment variable later, redeploy so it takes effect.

[`vercel.json`](vercel.json) runs the server functions in London (`lhr1`), next to the Supabase database (West Europe, London), so each database query is a short local hop.

## Security

- Only server code talks to the database (Server Components read, Server Actions write), using the secret key from `process.env`. The browser never gets the key.
- Row level security is on for both tables with no policies, so the public (anon) key can't read or write anything.
- Every server action validates its input again, because server actions are public endpoints.
- No `.env` file and no key are in this repo.

## Known limitations

- There are no accounts: everyone who has the URL shares the same decks.
- Cards and deck names can't be edited (out of scope for the 2-hour MVP).
- Supabase's free plan pauses a project after a period of no activity. If the app stops loading data, restore the project in the Supabase dashboard.
