# 05: Ship it: GitHub, Vercel and CI

**What to build:** Put the repo on GitHub (public) and import it into Vercel, with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set as Vercel environment variables. Then confirm the live URL passes the smoke test. After that, every push to `main` redeploys. As a stretch, a GitHub Action runs lint, the tests and the build on every push.

**Blocked by:** 01 (Create and list decks). Deploy early: every later ticket then redeploys itself.

**Status:** ready-for-agent

- [ ] A public GitHub repo holds every commit and the ticket branches. There's no `.env` file or key anywhere in its history (AC-30).
- [ ] The Vercel project is imported from GitHub, both environment variables are set (Production and Preview), and the deploy succeeds.
- [ ] The smoke test passes on the live URL: create a deck, add 3 cards, study them, and see the boxes change on the deck page (AC-29).
- [ ] A push to `main` triggers a new production deploy automatically.
- [ ] The README explains local setup, the schema step, the environment variable names (never their values) and the live URL.
- [ ] (Stretch) A GitHub Action runs lint, test and build on every push and pull request, and it's green on `main` (AC-33).
