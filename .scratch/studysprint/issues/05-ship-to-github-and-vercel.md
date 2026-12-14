# 05: Ship it: GitHub, Vercel and CI

**What to build:** Put the repo on GitHub (public) and import it into Vercel, with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set as Vercel environment variables. Then confirm the live URL passes the smoke test. After that, every push to `main` redeploys. As a stretch, a GitHub Action runs lint, the tests and the build on every push.

**Blocked by:** 01 (Create and list decks). Deploy early: every later ticket then redeploys itself.

**Status:** claimed (only step left: switch the GitHub repo to Public)

- [ ] A public GitHub repo holds every commit and the ticket branches. There's no `.env` file or key anywhere in its history (AC-30).
- [x] The Vercel project is imported from GitHub, both environment variables are set (Production and Preview), and the deploy succeeds.
- [x] The smoke test passes on the live URL: create a deck, add 3 cards, study them, and see the boxes change on the deck page (AC-29).
- [x] A push to `main` triggers a new production deploy automatically.
- [x] The README explains local setup, the schema step, the environment variable names (never their values) and the live URL.
- [x] (Stretch) A GitHub Action runs lint, test and build on every push and pull request, and it's green on `main` (AC-33).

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

**Deployed.** Live at https://studysprint-gilt.vercel.app.

- **Supabase:** project `studysprint` in West Europe (London), on the free plan; `supabase/schema.sql` ran with "Success. No rows returned". The new project had "Grant API access to new tables automatically" **off**, so the explicit grants to `service_role` in the schema are what make the secret key work. The public (publishable) key gets `permission denied` on both tables (AC-27 checked against the real project).
- **Vercel:** imported from GitHub (`main`, Next.js preset), with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set for Production and Preview. The first build took 33 s. Its 2 build warnings are npm notices: Vercel's own `cache-dir` config, and the scaffold's ESLint 10 vs `eslint-plugin-import` peer range. Neither affects the app.
- **Smoke test on the live URL (AC-29) passed in a headless browser:**
  - the "Biology basics" demo deck is visible
  - "Deck name is required" / "Front is required" / "Back must be 200 characters or fewer" appear
  - 3 cards were added and studied (Got it, Missed it, Got it), giving boxes 2, 1, 2 and "You got 2 of 3"
  - the test deck was deleted through "Are you sure?"
- **CI:** all 5 GitHub Actions runs are green so far.
- **Region:** responses came from `sin1::iad1`, meaning Vercel's Singapore edge, functions in Washington, and the database in London. `vercel.json` now pins the functions to `lhr1` (London) next to the database. This push also checks that a push to `main` redeploys by itself.
- **Still open:** the repo is **private**. The brief needs it public, so the owner switches it in Settings → General → Danger Zone.
