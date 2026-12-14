# Skills used to build StudySprint

A **skill** is a saved recipe that tells Claude Code how to do one kind of job well. Some are run with a slash command (`/mattpocock-skills:grill-me`). Others apply on their own when the job fits (tdd when writing code, frontend-design when building a screen).

The project rules in [`CLAUDE.md`](CLAUDE.md) apply to every task in this repo. Each skill below brings a step-by-step method for one stage of the work.

## Installed plugins

| Plugin | Source | Install command |
| ------ | ------ | --------------- |
| `mattpocock-skills` (v1.3.1) | `claude-plugins-official` marketplace, from github.com/mattpocock/skills | `/plugin install mattpocock-skills@claude-plugins-official` |
| `frontend-design` | `claude-plugins-official` marketplace (Anthropic) | `/plugin install frontend-design@claude-plugins-official` |

In this build, Claude Code carried out each step below by following that skill's instructions. The outputs are linked so you can check them.

## The skills, in the order they were used

| # | Skill | What it does | How it was used here | Output |
| - | ----- | ------------ | -------------------- | ------ |
| 1 | `setup-matt-pocock-skills` | One-time setup: where issues live, triage labels, layout of the domain docs | Chose a **local markdown** issue tracker (specs and tickets as files under `.scratch/`), the default triage labels and a single-context docs layout | [`docs/agents/`](docs/agents/) and the "Agent skills" section of [`CLAUDE.md`](CLAUDE.md) |
| 2 | `grill-me` (runs `grilling`) | Asks the highest-impact questions in rounds, each with a recommended answer | 8 questions in 2 rounds. Recommendations were overridden where we disagreed: deck names capped at **80** characters, not 200; **server-action tests** added on top of pure-function tests; all field errors shown at once | Decision log in the PRD ("Decisions From the Grilling Session") |
| 3 | `to-spec` | Turns the discussion into a spec (PRD) and agrees the **test seams** before any code | Wrote the PRD: problem and users, 45 user stories, testable acceptance criteria (AC-1 to AC-33), exact Leitner rules, the data model, out of scope. Seams: Leitner rules, validation, study session, and server actions against a fake store | [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md) |
| 4 | `to-tickets` | Splits a spec into vertical-slice tickets, each listing what blocks it | 6 tickets, each working end to end. Deploy (05) depends only on 01, so it can ship early | [`.scratch/studysprint/issues/`](.scratch/studysprint/issues/) |
| 5 | `implement` | Builds one ticket at a time, test-first, then reviews it | Each ticket on its own branch (`ticket-1` … `ticket-6`), merged into `main` with a merge commit | Branches and merge commits in `git log` |
| 6 | `tdd` | Red → green loop: write a failing test, then just enough code to pass it; test at the agreed seams; no tautological tests | Every feature has a **red test commit before its feature commit**. 55 tests, including the assignment's six required ones word for word | `*.test.ts` files; commits marked `(red)` |
| 7 | `frontend-design` | Commit to one clear, intentional visual direction instead of generic defaults | Ticket 04's direction is "an index card on a warm paper desk": warm paper background, one vermilion accent (`#b93c14`, WCAG AA), Newsreader with Atkinson Hyperlegible Next, a ruled study card that flips in 3D, and reduced-motion support | Design note in [ticket 04](.scratch/studysprint/issues/04-calm-phone-friendly-design.md); theme tokens in [`app/globals.css`](app/globals.css) |
| 8 | `code-review` | Two reviewers run in parallel: **Standards** (does the code follow the repo's rules?) and **Spec** (does it do what the PRD asked?) | Reviewed everything since the tickets. It found 3 real bugs, each fixed with a failing test first: multi-line cards rejected because browsers send line breaks as `\r\n`, the study page ignoring the box the server saved, and a false error flashing after a successful delete | [`.scratch/studysprint/code-review.md`](.scratch/studysprint/code-review.md); branch `review-fixes` |

## Skills available but not needed

- `diagnosing-bugs` is for hard-to-find failures. Every problem in this build was caught earlier by tests, browser checks or the code review, so it never had to run.

## Reusing these skills

After installing the two plugins, start Claude Code in this folder and type `/` to see the skills. Names from the plugin start with `mattpocock-skills:`.
