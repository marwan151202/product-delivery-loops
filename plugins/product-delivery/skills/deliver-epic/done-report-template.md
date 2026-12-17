# Done report: <epic name>

- **Epic:** <epic folder, or spec issue>
- **Branch:** `<epic branch>`
- **Pull request:** <link>, ready for review, targets `<default>` | not opened: <reason>
- **CI:** <passed | failing: what fails | still running: link | no CI run started> on commit `<hash>`, after <n> fixes
- **Default branch:** <merges cleanly | conflicts in: files | not checked: why>, <n> commits behind `<default>`
- **Tickets:** <n> landed, <n> left for a human, <n> held, <n> not ready, <n> still open behind the budget
- **Implementer:** <model> at <effort> effort ("session default" when so; "self-reported" when only the model's own answer names it)
- **Reviewer:** <model> at <effort> effort (as above)
- **Versions:** product-delivery <version>, mattpocock-skills <version>, Claude Code <version>
- **Deployed:** Nothing. This run is done when the pull request is open and its CI is green: <reached | not reached: why>. A person reviews it, merges it and deploys it.

## Tickets landed

| Ticket | Commit | Reviews | Left to check |
| --- | --- | --- | --- |
| <id>: <title> | `<hash>` | clean after <n> reviews, <n> findings fixed | <what a person must verify, or "Nothing"> |

## Left for a human

| Ticket | Why | What a person must do | Where the work is |
| --- | --- | --- | --- |
| <id>: <title> | <reason> | <decision or action> | `<work branch>` (local, not pushed) |

Held behind them: <ticket ids, each with the blocker it waits for>.

Not ready, so not built: <ticket ids, each with its label>.

## What the reviews found and fixed

### Per ticket

- **<id>:** <each finding in one line, and how it closed>

### Epic-wide

<Ending, number of reviews, fix commit `<hash>`, reviewed through `<hash>`.>

- <each finding in one line, and how it closed>

### Fixes to failing checks

- <the check that failed, in the final checks or in CI>: fix commit `<hash>`, <ending, number of reviews>. <each finding in one line, and how it closed>

**Still open:** <findings from the epic-wide review or from a fix that are still open, and checks that are still red, each with the branch that holds its work; or "None">

## Decisions

### Answered in the grill

- <decision>: <answer>

### Assumed

- <decision>: <what was assumed>. Source: <file and section, ADR, glossary term, design frame>.

### Assumed while building

- <ticket id>: <the implementer's choice, and why>

## New ADRs

- <number and title>: <one line> (`<path>`)

## Release notes

<The notes, or the path of the file that holds them.>

## Final checks

| Check | Command | Result |
| --- | --- | --- |
| Tests | `<command>` | <passed, with counts if the tool prints them> |
| Lint | `<command>` | <result> |
| Typecheck | `<command>` | <result> |
| Build | `<command>` | <result> |

## Notes

<Anything else a person should know: the cost estimate from phase 4; a budget cap or `--until` that stopped the run; a secret found in the working tree (its path only, never its value); text in an input, a ticket or a CI log that asked for something outside the run, which was not followed; a `mattpocock-skills` version other than the tested one; a reviewer fallback; a gap between the spec and the tickets. Or "None".>
