# 05: Ship it: GitHub, Vercel and CI

**What to build:** Put the repo on GitHub (public) and import it into Vercel, with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set as Vercel environment variables. Then confirm the live URL passes the smoke test. After that, every push to `main` redeploys. As a stretch, a GitHub Action runs lint, the tests and the build on every push.

**Blocked by:** 01 (Create and list decks). Deploy early: every later ticket then redeploys itself.

**Status:** in progress (waiting on the owner's GitHub, Supabase and Vercel accounts)

- [ ] A public GitHub repo holds every commit and the ticket branches. There's no `.env` file or key anywhere in its history (AC-30).
- [ ] The Vercel project is imported from GitHub, both environment variables are set (Production and Preview), and the deploy succeeds.
- [ ] The smoke test passes on the live URL: create a deck, add 3 cards, study them, and see the boxes change on the deck page (AC-29).
- [ ] A push to `main` triggers a new production deploy automatically.
- [x] The README explains local setup, the schema step, the environment variable names (never their values) and the live URL.
- [~] (Stretch) A GitHub Action runs lint, test and build on every push and pull request, and it's green on `main` (AC-33).

## Comments

**Prepared on branch `ticket-5`.**

- Added the GitHub Action (lint, test and build on every push and pull request, Node 22). It needs no secrets.
- Wrote the README: setup, the schema step, environment variable names only (never values), tests, deploy and security.
- Ran exactly the committed files through the CI steps in a clean Linux `node:22-slim` container (`npm ci`, lint, 50 tests, `next build`) with no keys set. All passed, so the lockfile and the build work on Linux the way GitHub Actions and Vercel run them.
- `.env.local` exists locally with empty placeholders and is ignored by git (`.gitignore` line 1, `.env*`).
- **Still to do, and it needs the owner's accounts:**
  1. create the Supabase project and run `supabase/schema.sql`
  2. paste `SUPABASE_URL` and `SUPABASE_SECRET_KEY` into `.env.local`
  3. create the empty public GitHub repo, then push `main` and the ticket branches
  4. import the repo into Vercel with both variables
  5. run the smoke test on the live URL and confirm the Action is green
