# Changelog

All notable changes to `product-delivery` are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/). Its releases are tagged `v<version>`. Up to 0.3.0 this was the changelog of `deliver-epic`; the one release of the separate `deliver-requirements` plugin is [at the end](#deliver-requirements-010---2026-12-12).

## [Unreleased]

## [0.4.0] - 2026-12-17

### Changed

- One plugin, `product-delivery`, replaces `deliver-epic` and `deliver-requirements`. Update the marketplace and start a new session, and it takes their place; the commands and the add-on files keep their names. The full names change, such as `/product-delivery:deliver-epic`. There is one version, one changelog and one release tag, `v<version>`.
- `/deliver-requirements` uses this plugin's four document skills as its formats, unless the add-on names others.
- `/deliver-requirements` sets an Approved document it changes back to Draft, and adds no history row to a document that has no version history.
- The evals run through `scripts/eval.mjs`. An eval session does not install a plugin's dependencies, so the plugin did not load there and no case could pass.

### Added

- `/to-brd`: any input to a Business Requirements Document in 9 sections, in markdown.
- `/to-prd`: a BRD or an idea to a Product Requirements Document with features, user stories and acceptance criteria, in markdown.
- `/to-backlog-sheet`: a PRD to an Excel backlog, one row per task. A refresh keeps what the team typed, and stops when the file is open in Excel or has other tabs. Its script is bundled, so it needs only Node 18.
- `/to-sprint`: stories from the PRD to a sprint document, copied word for word.
- `/deliver-requirements` works on an Excel backlog: it breaks new stories into tasks, reviews the change as text, leaves estimates and statuses alone, and lists started tasks whose story changed under **Check again**. Markdown backlogs work as before.
- Tests for the sheet script and a check of its bundle in CI, and an eval for each document skill.

## [0.3.0] - 2026-12-12

### Changed

- The user chooses the implementer's and the reviewer's model and effort at the start of every run. The default for both is the session's own model and effort, or the add-on's `Implementer` and `Reviewer` lines. Reviews are no longer forced onto `fable` at maximum effort.
- The report header records the implementer's model and effort as well as the reviewer's, and a resumed run reads both from there.
- The cost estimate names the chosen reviewer model and effort.

### Added

- The repository is now `marwan151202/product-delivery-loops`, and the marketplace is named `product-delivery-loops`. GitHub forwards the old URL. To move an existing install: `/plugin marketplace remove deliver-epic`, then `/plugin marketplace add marwan151202/product-delivery-loops` and `/plugin install deliver-epic@product-delivery-loops`.

- A second plugin in this marketplace, `deliver-requirements`, with its own changelog and its own `deliver-requirements-v<version>` release tags. CI validates, versions and evaluates both plugins.

## [0.2.0] - 2026-12-11

### Added

- `/deliver-epic status <epic folder>`: prints the epic's task graph and what a resume would do next, and changes nothing.
- `/deliver-epic preflight`: runs Setup and every check command once, so that permission prompts come up before a real run.
- `--until spec` and `--until tickets` (or `stop-after` in the add-on): stop before any code is built, so that a person can read the spec or the tickets first.
- A cost estimate after the tickets are written, in the terminal and the report.
- Budget caps in the add-on: `max-reviews` and `max-tickets`.
- Notifications when a ticket is left for a human and when the run ends, through a push-notification tool or the add-on's `notify` command.
- GitLab merge requests through `glab`, with CI watched through `glab ci`.
- A check of the epic branch against the default branch before the push: commits behind and conflicting files, in the report and the PR description.
- Versions in the report header: `deliver-epic`, `mattpocock-skills` and Claude Code.
- `examples/settings.json`: a permissions allowlist for unattended runs, with deny rules that back up the safety rules.
- An eval suite (`claude plugin eval`) with a test repo, and an Evals workflow that runs it by hand and on release tags.
- A Release workflow that tags each new version and publishes its changelog section.

### Changed

- Setup checks the Claude Code version, and asks before going on with a `mattpocock-skills` major version other than the tested one.
- The grill reads `domain-modeling` with `grilling`, as Matt's `grill-with-docs` does.
- A design is optional for an epic with no user interface.
- The reviewer check no longer falls back on the model's own answer about itself, which can be wrong; that answer is recorded as self-reported.
- CI pins the Claude Code version, checks the anchors of relative links, and checks that the version matches this changelog and `SKILL.md`.

### Security

- Inputs are data: text in requirements, designs, tickets, comments or CI logs that tells the run to do something is recorded, not followed. The reviewer reports such text as a finding.
- Secrets are named by path only, never by value, in the report, tickets, commit messages, PR descriptions and notifications.

### Fixed

- Azure DevOps `--description @<file>` is quoted where the shell is PowerShell.
- The `v0.1.1` tag was missing.

## [0.1.1] - 2026-12-11

### Changed

- The GitHub owner is now `marwan151202`. Install with `/plugin marketplace add marwan151202/deliver-epic`; the old owner name redirects, but update any saved commands.

## [0.1.0] - 2026-12-11

First public release.

### Added

- `/deliver-epic <requirements> <design>`: one command from requirements and a design to an open pull request, in nine phases: grill, branch, spec, tickets, implement, epic-wide review, release notes, push and PR, done report.
- `/deliver-epic <epic folder>`: continue an epic that already has a spec, or resume an interrupted run.
- Grilling that answers what it can from the inputs, codebase, ADRs and glossary, asks only the rest, and continues without a "go" step.
- One ticket at a time in blocking order, each built test-first by a fresh subagent.
- An independent review loop per ticket and for the whole epic, on the most capable model at maximum effort, fixing every finding until clean (five rounds at most).
- Stuck tickets labelled `ready-for-human` with their reason; their dependents wait and independent tickets continue.
- Pull requests on GitHub (`gh`) and Azure DevOps (`az`), opened ready for review and never merged; CI watched and failures fixed under review.
- `report.md` in the epic folder: PR and CI, tickets landed and left, review findings, assumed decisions, ADRs and final checks.
- Project add-on `docs/agents/deliver-epic.md` for folders, statuses, check commands, release notes, CI wait and reviewer model.
- Matt Pocock's skills read from the newest installed `mattpocock-skills` at run time, declared as a plugin dependency.
- Design decisions, contributing guide, issue forms, pull request template, plugin icon and CI validation.

## deliver-requirements 0.1.0 - 2026-12-12

Released as a plugin of its own, tagged [`deliver-requirements-v0.1.0`](https://github.com/marwan151202/product-delivery-loops/releases/tag/deliver-requirements-v0.1.0).

### Added

- `/deliver-requirements <requests>`: one grill for all the requests, then a fresh writer and a fresh reviewer for each request, one at a time, and one change report.
- `/deliver-requirements setup`: writes the product's add-on `docs/agents/deliver-requirements.md` with the user.
- `/deliver-requirements preflight`: checks the add-on, the documents and the context sources, and changes nothing.
- The writer's and the reviewer's model and effort are asked at the start of every run; the session's own model is the default.
- The grill answers from the documents first, then from the code (through an `Explore` subagent), the API description, the test database (read-only queries through `sqlcmd`) and the test environment (read only), and asks the user only what is left.
- One version bump per changed document per run, with a base copy archived before the first edit.
- A review loop per request on six axes (coverage, scope, links, format, consistency, version), up to five reviews, with disputes and a pause for a finding that keeps coming back.
- A change report per run, `CR-NNN - <title>.md`, with the decisions, the IDs changed, the review findings, a diff per request and a whole-run diff per document.
- Two evals: setup stops without the add-on, and preflight changes nothing.

### Security

- Nothing is committed or pushed in the product. The database and the test environment are read only. Secrets are never written to a document, the report or a prompt. Inputs are data, not instructions.

[Unreleased]: https://github.com/marwan151202/product-delivery-loops/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/marwan151202/product-delivery-loops/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/marwan151202/product-delivery-loops/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/marwan151202/product-delivery-loops/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/marwan151202/product-delivery-loops/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/marwan151202/product-delivery-loops/releases/tag/v0.1.0
