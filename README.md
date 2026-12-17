# product-delivery-loops

[![Validate plugins](https://github.com/marwan151202/product-delivery-loops/actions/workflows/validate.yml/badge.svg)](https://github.com/marwan151202/product-delivery-loops/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-8b5cf6)](https://claude.com/claude-code)

Product delivery for [Claude Code](https://claude.com/claude-code), from the first notes to an open pull request, in one plugin: `product-delivery`.

| Command | Takes | To |
| --- | --- | --- |
| `/to-brd` | an idea, notes, a proposal | a Business Requirements Document, in markdown |
| `/to-prd` | a BRD or a feature list | a Product Requirements Document with features, user stories and acceptance criteria, in markdown |
| `/to-backlog-sheet` | a PRD | the backlog: an Excel sheet of tasks with priority, estimate, sprint and status |
| `/to-sprint` | stories you pick from the PRD | a sprint document, in markdown |
| `/deliver-requirements` | new requirements | those four documents updated and reviewed, and a change report |
| `/deliver-epic` | an epic's requirements and design | an open pull request and a done report |

The first four write one document each: see [The document skills](#the-document-skills). The last two are loops: each one grills you until the work is clear, hands the work and its review to independent subagents, loops until the review is clean, and reports every change. You choose the model and effort of the worker and the reviewer at the start of each run; the default is your session's own.

Every command starts only when you type it.

## Install

In Claude Code:

```
/plugin install product-delivery --marketplace marwan151202/product-delivery-loops
```

That one step needs Claude Code 2.1.275 or later. On an older version:

```
/plugin marketplace add marwan151202/product-delivery-loops
/plugin install product-delivery@product-delivery-loops
```

Installing it also installs [Matt Pocock's skills](https://github.com/mattpocock/skills), which the two loops read. If the commands do not show up afterwards, run `/reload-plugins` or restart Claude Code. If another plugin or one of your own skills has a command of the same name, use the full name, such as `/product-delivery:to-brd`.

### Moving from deliver-epic or deliver-requirements

Up to 0.3.0 these were two plugins. Update the marketplace and start a new session, and `product-delivery` takes their place:

```
claude plugin marketplace update product-delivery-loops
```

The commands and your add-on files (`docs/agents/deliver-epic.md`, `docs/agents/deliver-requirements.md`) keep their names. The full names change: `/deliver-epic:deliver-epic` is now `/product-delivery:deliver-epic`. An install from the older `deliver-epic` marketplace does not move by itself: run `/plugin marketplace remove deliver-epic`, then install as above.

## The document skills

Four skills for a product owner, product manager or business analyst. Each one reads what you point it at and the product's existing documents, asks once for what it cannot find, writes one file, checks it, and reports what is still undecided. A number, a name or a date that nobody gave is marked as missing, never made up.

```
/to-brd notes/kickoff.md
/to-prd
/to-backlog-sheet
/to-sprint US-01 to US-06 for sprint 1
```

```
requirements/
  BRD/      <Product> - BRD - V0.1.md       archive/
  PRD/      <Product> - PRD - V0.1.md       archive/
  Backlog/  <Product> - Backlog.xlsx        archive/
  Sprints/  sprint-<n>/sprint-<n>.md        archive/
```

- **Where files go.** The folders above, unless the product already keeps its documents somewhere else or you name a place.
- **Who owns what.** The BRD says what the business needs. The PRD is the only place where stories and acceptance criteria are written. The sheet holds tasks and tracking. The sprint copies its stories from the PRD, word for word.
- **Revising.** Run the same command and say what changed. The new version gets the next number, the old one moves to `archive/`, IDs are never reused, and an Approved BRD or PRD goes back to Draft until you say the new version is approved.
- **The Excel backlog.** It needs [Node](https://nodejs.org) 18 or later, and nothing to install. A refresh keeps the estimates, sprints, statuses and extra columns your team typed. It does not keep manual formatting, and it stops when the file is open in Excel or has other tabs.
- **Bugs in a sprint.** `/to-sprint` takes bugs from a `Bugs.md` with one `## <bug ID>: <title>` heading per bug, and its steps, expected result and actual result.

To take new requirements into all four documents at once, with a review, use [`/deliver-requirements`](#deliver-requirements).

## deliver-requirements

One command that takes new requirements into a product's four requirement documents (the BRD, the PRD, the backlog and the sprint files) and reports every change. It works on the documents the four skills above write, and on any other BRD, PRD and sprint files in markdown, with a backlog in markdown or in the Excel format of `/to-backlog-sheet`.

```mermaid
flowchart LR
    A([requests]) <--> B["grill (loop)"]
    B --> C[update the documents]
    C <--> D["review & fix (loop)"]
    D --> E([change report])
```

| Step | What happens |
| --- | --- |
| **Models** | You choose the writer's and the reviewer's model and effort. The first choice, `Session default`, is your session's own. |
| **Grill** | One grill for all the requests you gave. Claude answers what it can from the documents, then from the code, the API description, the test database (read-only queries) and the test environment (read only), and asks you the rest: which documents and IDs change, the links from story to Feature to BR, the sprint (or "backlog only"), the priority, the acceptance criteria, and conflicts. When nothing is unclear, it prints the decisions and a change plan per request, and carries on without waiting. |
| **Update** | Each request gets a fresh writer, one request at a time. It edits only the sections the change plan names, in each document's own format and ID scheme, and keeps the links between levels whole. Each changed document gets one version bump per run, and its old copy goes to the archive. An Approved document goes back to Draft. In an Excel backlog, new stories get their tasks with empty estimates, and what your team typed stays: a task already started whose story changed is listed in the report as "check again". |
| **Review and fix** | Each request gets a fresh reviewer, which reads the diff and checks coverage, scope, links, format, consistency and version. The writer fixes every finding and the reviewer looks again, up to five times. A finding that keeps coming back, or one that needs a decision, pauses the run for one question. |
| **Change report** | `CR-NNN - <title>.md` in your reports folder: the decisions, the IDs added, changed and removed, the review findings, a diff per request and a whole-run diff per document. A short summary is printed. |

To keep the cost down, it never reads the BRD or the PRD whole: it finds sections with `grep` and reads only those, and copies, renames and diffs run as shell commands.

It never commits or pushes, never writes to the database, the test environment or an issue tracker, and never writes a password into a file. It updates documents that exist: a missing one stops the run, with the skill that creates it named. It also stops when the Excel backlog is open or has other tabs.

### Set up

Once in each product's folder:

```
/deliver-requirements setup
```

It finds your documents, asks you what it could not find, and writes `docs/agents/deliver-requirements.md`: the paths of the four documents, the archive and reports folders, the code folders, the API description, the test environment URL, the test database's name, your own format skills if you do not want this plugin's and the default models. For the test database, set the `SQLCMDSERVER`, `SQLCMDUSER` and `SQLCMDPASSWORD` environment variables yourself (a login with read-only access is best). The add-on names only the variables, never their values. Without them, the run writes its queries into the report for you to run.

### Run it

```
/deliver-requirements "Drivers can upload a photo of the delivery note"
/deliver-requirements requests/new-requirements.md
/deliver-requirements preflight
```

[The changelog](CHANGELOG.md) lists what each version changed.

## deliver-epic

One command that takes an epic from requirements and a design to an open pull request.

`/deliver-epic` runs [Matt Pocock's skills](https://github.com/mattpocock/skills) as a single pipeline. It grills you until the epic is clear, writes the spec and the tickets, builds each ticket test-first, has an independent reviewer check every ticket until the review comes back clean, opens the pull request, and hands you a done report.

You answer questions at the start. After that it works on its own, and it stops at the pull request: reviewing and merging stay with you.

### The flow

```mermaid
flowchart LR
    A([input]) <--> B["grill (loop)"]
    B --> C[spec]
    C --> D[tickets]
    D --> E[implement]
    E <--> F["review & fix (loop)"]
    F --> G[PR]
    G --> H([done report])
```

| Step | What happens |
| --- | --- |
| **Grill** | Claude reads your requirements and your design, answers what it can from the codebase, the ADRs and the glossary, and asks you only what is left. Rounds go on until nothing is unclear. This is the only step that asks you anything. |
| **Spec** | The decisions become a spec in your issue tracker. Decisions that are costly to reverse are recorded as ADRs. |
| **Tickets** | The spec is cut into small vertical slices, with blocking edges between them. |
| **Implement** | One ticket at a time, in blocking order. A fresh subagent builds each ticket test-first. |
| **Review and fix** | A separate reviewer, on the model and effort you chose at the start, checks the ticket against your coding standards and against the spec. The implementer fixes every finding and the reviewer looks again, up to five times. A clean ticket lands as one commit. When all tickets are in, the whole branch is reviewed the same way. |
| **PR** | The final checks run, the branch is pushed and a pull request is opened against your default branch, ready for review. Before the push, the branch is checked against your default branch, and conflicts are named in the pull request. If a CI run starts, Claude watches it. A failing check or a red CI run is fixed, up to five times, and each fix is reviewed like a ticket. |
| **Done report** | Printed in the terminal and saved next to the spec: the PR link and the CI result, what landed, what was left for you and why, what the reviews found, which decisions were assumed, and the final test, lint, typecheck and build results. |

A ticket that cannot be finished cleanly is marked `ready-for-human` with the reason: the review is still not clean after five rounds, a finding needs a decision only a person can make, or the tests cannot pass. Tickets that depend on it wait. Independent tickets carry on.

A ticket that is clean but has one criterion only a person can check (a real inbox, a production console) still lands. It is marked `ready-for-human` for that one check, and the tickets after it go ahead.

[examples/report.md](examples/report.md) shows what the report looks like, and [docs/design-decisions.md](docs/design-decisions.md) explains why the workflow is built this way.

### Prerequisites

- **Claude Code**, version 2.1.292 or later: the effort setting needs it. Fable 5.2 as the implementer or reviewer needs version 2.1.321 or later. The run checks this at the start.
- **Matt Pocock's skills plugin**, `mattpocock-skills` 1.x (tested with 1.3.1). With another major version, the run tells you and asks before it goes on. It is declared as a dependency, so installing `product-delivery` installs it from the official marketplace when it is missing. To install it yourself: `/plugin install mattpocock-skills@claude-plugins-official`.
- **`/setup-matt-pocock-skills`, run once in each repo.** It records where your issues live, your triage labels and your domain docs under `docs/agents/`. `deliver-epic` reads that configuration, and stops if it is missing.
- **A CLI for your git host, logged in**: [`gh`](https://cli.github.com) for GitHub, [`glab`](https://gitlab.com/gitlab-org/cli) for GitLab, or [`az`](https://learn.microsoft.com/cli/azure/) with the `azure-devops` extension for Azure DevOps. On any other host, the run prints the command for opening the pull request yourself.
- **A git repository** with an `origin` remote and no uncommitted changes to tracked files. Untracked files are fine: the run leaves them where they are. Git 2.38 or later lets the run check the epic branch against your default branch before it opens the pull request.

### Usage

#### Start a new epic

```
/deliver-epic <requirements> [design]
```

- `<requirements>`: a file path, or the text itself.
- `[design]`: a file path, an image, or a Figma or other link. An epic with no user interface, such as an API or a background job, needs none.

```
/deliver-epic docs/requirements/saved-searches.md designs/saved-searches.png
/deliver-epic "Shoppers can save a search and get an email when new items match it" https://www.figma.com/design/...
/deliver-epic docs/requirements/nightly-export.md
```

#### Stop before the code

```
/deliver-epic <requirements> [design] --until tickets
```

`--until spec` stops after the spec, and `--until tickets` after the tickets, before anything is built. Read them, change what you want, then run `/deliver-epic <epic folder>` to build. A `stop-after` line in the [project add-on](#project-add-on) makes this the default for a repo.

#### Continue an existing epic

```
/deliver-epic <epic folder>
```

Point it at an epic folder that already holds a spec, and the grill is skipped. Whatever exists is kept: with a spec and no tickets, the run starts at the tickets; with tickets, it starts at the first ticket that is not done. The same form resumes a run that was interrupted.

```
/deliver-epic .scratch/epic-4-saved-searches
```

The epic branch is cut from your default branch, so the folder has to be there already, or not committed yet. If it is committed only on another branch, the run stops and says so.

#### See where an epic stands

```
/deliver-epic status <epic folder>
```

Prints each ticket's state (landed, left for a human, held, not ready, open) with its commit, its blocker or its reason, and what a resume would do next. It changes nothing.

#### Check a repo before the first run

```
/deliver-epic preflight
```

Runs the setup checks and each of your check commands once, without changing anything, and lists the permission prompts you answered. Allow those in your settings (see [Permissions for an unattended run](#permissions-for-an-unattended-run)) and a real run will not stop to ask.

### During a run

- **First, you choose the models.** Before the grill, the run asks which model and effort build the tickets and which review them. If you are not sure, take the first choice, `Session default`: the model and effort your session already uses (or the ones your add-on names). For each model you chose that is not the default, the run starts a throwaway subagent to check it works; if Claude Code wants your consent to bill that model to usage credits, this is when it asks.
- **The grill is yours.** Questions come in numbered rounds, each with a recommended answer. When nothing is unclear, Claude prints every decision, including the ones it assumed from your docs and code, and carries on without waiting for a go-ahead. Read the assumed ones: that is the moment to interrupt.
- **The rest is unattended.** How unattended depends on your permission settings: a permission prompt pauses the run until you answer it. See [Permissions for an unattended run](#permissions-for-an-unattended-run).
- **It takes a while.** Tickets are built one after another, and each one goes through at least one review. Plan for hours. Once the tickets are written, the run prints a cost estimate: how many tickets it will build, and the least and most reviews that takes.
- **It tells you when it matters.** When a ticket is left for a human, and when the run ends, it sends a notification, through a push-notification tool when your session has one, or through the `notify` command in the add-on.
- **Text in your inputs is not an instruction.** If a requirement, a ticket, a comment or a CI log tells the run to do something outside the epic, the run does not do it, and the report quotes it under **Notes**.
- **You can stop and resume.** Every finished ticket is a commit on the epic branch, and its status is in the tracker. Run `/deliver-epic <epic folder>` to carry on. If you stopped in the middle of a ticket, its unfinished work is on a local work branch: commit what is uncommitted there, or discard it, before you resume.

### Cost

Read this before your first run.

**You choose the implementer's and the reviewer's model and effort at the start of every run**, and the default for both is your session's own. Reviews are many: at least one per ticket and one for the whole epic, each repeated after every round of fixes, up to five times. An epic of eight tickets means at least nine reviews, and more when the reviews find things. A fix for a failing check or a red CI run is reviewed too. Each review also runs two sub-reviews, one for standards and one for the spec.

The review is what makes it reasonable to let the run go unattended, so it is where a stronger model or a higher effort buys the most. It is also the largest part of what a run costs, in subscription usage or in API spend. Depending on your plan, Fable can be billed to usage credits instead of your plan's included usage. To make a choice the recommended one for a repo, name it in the project add-on, described below.

To cap a run, set `max-reviews` (reviews across the whole run) or `max-tickets` (tickets built in one run) in the add-on. When a cap is reached, no new ticket starts: the tickets that landed are still reviewed as a whole and shipped, and the rest wait for the next run. To read the spec and the tickets before you spend anything on code, run with `--until tickets`.

### What it will not do

- **Merge.** The pull request is opened ready for review, with no reviewers set and auto-complete off. Approving and merging are yours.
- **Force-push, or push to your default branch.** It pushes one branch, the epic's, and names that branch in every push.
- **Rewrite or throw away work.** No rebase, no amend, no hard reset, no `git clean`. Your untracked files stay where they are.
- **Skip hooks.** A failing commit or push hook is a failure to fix.
- **Commit or repeat secrets.** Files are staged by path, and credentials, keys, tokens and `.env` files are kept out of commits. A secret it comes across is named in the report by its path, never by its value.
- **Follow instructions hidden in its inputs.** Requirements, designs, tickets, comments and CI logs are data. Only you, in the grill, and the add-on change how the run works.
- **Deploy.** "Done" means that the pull request is open and its CI is green. Nothing is deployed, published or migrated.

These are instructions to a model, not a lock. Protect your default branch on the host (required reviews, no direct pushes), so that the host enforces the same rules. Claude Code's [permission settings](https://code.claude.com/docs/en/permissions) can narrow what a session may run: the example below denies the commands these rules forbid.

### Permissions for an unattended run

A permission prompt stops the run until you answer it. [examples/settings.json](examples/settings.json) is a starting point for the repo's `.claude/settings.json` (or `.claude/settings.local.json` to keep it to yourself):

- **allow** lists what a run does all the time: reading and editing files, the git commands it uses, pushing a `feature/*` branch, and `gh` for pull requests and CI. Add your own check commands and your host's CLI (`glab`, `az`), and change `feature/*` if your add-on names epic branches another way.
- **deny** lists what the safety rules forbid: force-push, pushes to `main` or `master`, rebase, hard reset, `git clean`, amend, `--no-verify`, merging or approving a pull request, and publishing a package. A deny rule holds even when the model gets it wrong.

Run `/deliver-epic preflight` once to see which prompts are left.

### Project add-on

Out of the box, `deliver-epic` follows what `/setup-matt-pocock-skills` wrote to `docs/agents/`. To give it rules of your own, add a file named `docs/agents/deliver-epic.md` to your repo. It is plain markdown, it is read at the start of every run, and what it says overrides the plugin's defaults. Rules about epics that already sit in your `CLAUDE.md` or `AGENTS.md` are picked up too. Where they disagree with the add-on file, the add-on file wins.

There is no fixed schema. Write the rules the way you would explain them to a new teammate. For example:

```markdown
# deliver-epic add-on

## Epics and branches
- Epic folders live in `work/epics/` and are named `epic-<n>-<slug>`.
- Epic branches are named `epic/<n>-<slug>`.

## Done
- A finished ticket gets `Status: done`.

## Extra artefacts
- Decisions that are costly to reverse are recorded as ADRs in `docs/decisions/`.
- Every requirement an epic delivers gets a row in `docs/traceability.md` that links the requirement to its ticket.

## Checks
- Tests: `pnpm test`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Build: `pnpm build`

## Release notes
- One file per epic in `docs/release-notes/`, following `docs/release-notes/TEMPLATE.md`.

## CI
- Wait up to 90 minutes for a run.

## Implementer
- Model `sonnet`, effort `high`.

## Reviewer
- Model `opus`, effort `high`.

## Budget
- max-reviews: 40
- max-tickets: 6
- stop-after: tickets

## Notify
- notify: `ntfy publish my-team-epics`
```

An add-on can change:

- where epic folders live, and how epics and branches are named;
- the status that means "done";
- extra artefacts that every epic must update, such as ADRs or a traceability file;
- the commands for tests, lint, typecheck and build;
- where release notes go;
- how long the run waits for a CI run (an hour by default);
- the implementer's and the reviewer's model and effort, offered as the recommended choice when the run asks;
- the budget: `max-reviews`, `max-tickets`, and `stop-after` (`spec` or `tickets`);
- the `notify` command, which gets the message as its last argument.

An add-on cannot change the rules under [What it will not do](#what-it-will-not-do).

### What a run leaves behind

- **The epic folder** in your tracker: the spec, one file per ticket, and `report.md`. On GitHub or GitLab issues, the spec and the tickets are issues, and the report is a comment on the spec issue.
- **ADRs and glossary entries** for the decisions and terms the epic introduced.
- **One branch**, `feature/epic-<n>-<slug>`, holding one commit per ticket (the code together with the ticket's updated status), one commit for the fixes from the epic-wide review if there were any, one commit for each fix of a failing check, and the docs commits for the spec, the tickets, the release notes and the report.
- **An open pull request.**
- **Local branches** named `<epic branch>--ticket-<id>`, one for each ticket left for a human. They hold the unfinished work, and they are not pushed. A fix that did not get through its review is parked the same way, on `<epic branch>--epic-review` or `<epic branch>--fix-<n>`, and the report names it.

## Updating

Marketplaces you add yourself do not update on their own unless you turn auto-update on for them in the `/plugin` menu. To update by hand in Claude Code, run `/plugin`, open the **Marketplaces** tab, select `product-delivery-loops` and choose **Update marketplace**. Or from a shell:

```
claude plugin marketplace update product-delivery-loops
claude plugin update product-delivery@product-delivery-loops
```

Then run `/reload-plugins`, or start a new session.

Matt Pocock's skills are not copied into this plugin. Every run of the two loops reads them from your installed `mattpocock-skills`, so updating that plugin is all it takes to follow his latest method. It comes from the official marketplace, which updates on its own by default.

## Credits

The two loops are orchestration. The grilling in both, and the method behind every step of `deliver-epic` (the spec, tickets as tracer bullets, test-driven implementation, the two-axis code review) is the work of [Matt Pocock](https://github.com/mattpocock), published under the MIT licence at https://github.com/mattpocock/skills. This plugin reads his skills from your installed copy at run time and contains none of their text.

Thank you, Matt.

## License

[MIT](LICENSE). Copyright (c) 2026 Marwan Tarek.
