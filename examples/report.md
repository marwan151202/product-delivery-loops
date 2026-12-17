# Example done report

> **This is an example.** It shows the shape of the report that `deliver-epic` prints and saves at the end of a run. The project, the tickets, the commit hashes, the links and the numbers are all invented.

---

# Done report: epic-4-saved-searches

- **Epic:** `.scratch/epic-4-saved-searches/`
- **Branch:** `feature/epic-4-saved-searches`
- **Pull request:** https://github.com/example-org/example-shop/pull/128, ready for review, targets `main`
- **CI:** passed on commit `9c41e7a`, after 1 fix
- **Default branch:** merges cleanly, 3 commits behind `main`
- **Tickets:** 4 landed, 1 left for a human, 1 held, 0 not ready, 0 still open behind the budget
- **Implementer:** Opus 5.5 at high effort (session default)
- **Reviewer:** Fable 5.2 at max effort
- **Versions:** product-delivery 0.4.0, mattpocock-skills 1.3.1, Claude Code 2.1.341
- **Deployed:** Nothing. This run is done when the pull request is open and its CI is green: reached. A person reviews it, merges it and deploys it.

## Tickets landed

| Ticket | Commit | Reviews | Left to check |
| --- | --- | --- | --- |
| 01: Save a search from the results page | `3f2a9c1` | clean after 2 reviews, 3 findings fixed | Nothing |
| 02: List and delete saved searches | `b81d0e4` | clean after 1 review | Nothing |
| 03: Match new items against saved searches | `5ae7c20` | clean after 3 reviews, 4 findings fixed | Nothing |
| 04: Email a daily digest of new matches | `d09b6f3` | clean after 2 reviews, 2 findings fixed | That a digest reaches a real inbox: the run cannot reach the mail provider. The ticket is `ready-for-human` until someone confirms it. |

## Left for a human

| Ticket | Why | What a person must do | Where the work is |
| --- | --- | --- | --- |
| 05: Choose how often each search notifies | Still not clean after 5 reviews. F4 kept coming back: the frequency is stored on the shopper, and the spec asks for it per search. | Decide whether the frequency belongs to the search or to the shopper, then set the ticket back to `ready-for-agent`. | `feature/epic-4-saved-searches--ticket-05` (local, not pushed) |

Held behind them: 06 (Pause all notifications) waits for 05.

Not ready, so not built: None.

## What the reviews found and fixed

### Per ticket

- **01:** F1 the save button had no accessible name: fixed. F2 the query was parsed in two components: extracted into one. F3 a search with no filters could be saved, against the spec: fixed, with a failing test first.
- **02:** nothing found.
- **03:** F1 to F4 fixed: two spec cases for sold-out items were missing, one query ran once per item, one function had a name that hid what it did. F5 was disputed with the spec line "matching ignores letter case", and the reviewer withdrew it.
- **04:** F1 a digest was sent when there were no matches: fixed. F2 the sender address was hard-coded: moved to configuration.
- **05:** F1 to F3 fixed. F4 is still open (see above).

### Epic-wide

Clean after 2 reviews. Fix commit `7d3e55b`, reviewed through `7d3e55b`.

- F1 tickets 01 and 03 each had their own definition of an active search: merged into one.
- F2 the limit of 20 saved searches was enforced in the page only: now enforced in the API as well.

### Fixes to failing checks

- CI, lint (a rule that runs only in CI): fix commit `9c41e7a`, clean after 1 review. Nothing found.

**Still open:** None.

## Decisions

### Answered in the grill

- Who can save a search: signed-in shoppers only.
- The limit: 20 saved searches per shopper.
- The empty state, where the requirements and the design disagreed: the design wins.

### Assumed

- Emails go through the existing notification service. Source: ADR 0007, "One outbound mail path".
- A "search" is a query together with its filters. Source: `GLOSSARY.md`, "Search".
- Tests sit at the HTTP API and at the results page. Source: `docs/testing.md`, "Where tests go".

### Assumed while building

- 04: a digest lists at most ten matches for each search and links to the rest. The design shows a list and no length, and the number is one constant.

## New ADRs

- 0012: Match saved searches when an item is listed, not on a schedule (`docs/adr/0012-match-on-listing.md`)

## Release notes

Written to `docs/release-notes/saved-searches.md`.

## Final checks

| Check | Command | Result |
| --- | --- | --- |
| Tests | `pnpm test` | passed (412 tests) |
| Lint | `pnpm lint` | passed |
| Typecheck | `pnpm typecheck` | passed |
| Build | `pnpm build` | passed |

## Notes

- The first CI run failed on a lint rule that runs only in CI. The fix went through its own review and landed as `9c41e7a`, and the second run passed.
- Ticket 05's unfinished work is on a local branch. It was not pushed.
- Cost estimate after the tickets: 6 tickets to build, at least 7 reviews on fable at max effort, at most 35. The run took 11.
