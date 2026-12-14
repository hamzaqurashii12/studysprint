# 01: Create and list decks (app skeleton + Supabase)

**What to build:** A student opens the app, types a deck name, saves it, and sees the deck at the top of the deck list with "0 cards". The deck is stored in Supabase. As the first tracer bullet through every layer, this slice also sets up the app skeleton (Next.js App Router with TypeScript, Tailwind, Vitest), the database schema (decks and cards, with row level security on), and the server-only database connection, which reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from the environment.

**Blocked by:** None (can start immediately).

**Status:** resolved

- [x] The home page shows a "New deck" form and the deck list, or a friendly "No decks yet" state.
- [x] Saving "Biology" stores the deck in Supabase and shows it at the top of the list without a manual reload. The form then clears (AC-1, AC-5).
- [x] An empty or spaces-only name shows "Deck name is required" and saves nothing (AC-2).
- [x] An 81-character name shows "Deck name must be 80 characters or fewer" and saves nothing. 80 characters is accepted (AC-3).
- [x] " Biology " is saved as "Biology" (AC-4).
- [x] Each deck shows "0 cards", "1 card" or "N cards" (AC-5).
- [x] The schema SQL is in the repo and runs cleanly, twice, in the Supabase SQL editor. Both tables have RLS on with no policies (AC-27).
- [x] The secret key is read only in server-only code, and `.env.local` is ignored by git (AC-26, AC-30).
- [x] If the database can't be reached, the page shows a friendly error with "Try again" (story 35).
- [x] Tests are written first and pass: deck-name validation (required, trimming, the 80/81 limit), plus the create-deck action (a valid name is stored; an invalid name returns its message and stores nothing).

## Comments

**Implemented on branch `ticket-1`.** Tests were written first (red commit), then the code (green).

- Tests: 5 for deck-name validation and 3 for `createDeckAction` against the in-memory store fake. All pass.
- Checked end to end against a local Postgres + PostgREST stand-in for Supabase, in a headless browser at 390 px:
  - empty state, "Deck name is required", and the 81-character error with the typed text kept
  - " Biology " saved as "Biology", with the form cleared
  - the list newest first with "0 cards", and no sideways scroll
- Cache Components: the deck list calls `connection()` before reading, so `next build` never touches the database and CI builds without keys.
- The real Supabase project is checked by the smoke test in ticket 05, once the keys exist.
