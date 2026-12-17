# Design decisions

Why `product-delivery` works the way it does. Decisions 1 to 13 are about `/deliver-epic`, and 14 to 18 about the plugin as a whole, the document skills and `/deliver-requirements`. Each of the first thirteen came out of a grilling session about one painful, repeated workflow: run `implement` on a ticket, review it, open a new session, do the same for the next ticket, until the epic is done.

## 1. Automate the hand-off, keep the fresh context

**Decision.** Every ticket is built by a fresh subagent. One orchestrator hands out the tickets and reads only their short summaries.

**Why.** Opening a new session per ticket was the right instinct: a ticket built in a clean context does not inherit the noise of the previous one. What was worth automating was the hand-off between sessions, not the reset.

## 2. One ticket at a time, in blocking order

**Decision.** No parallel tickets and no worktrees. The next ticket is the lowest-numbered one whose blockers have all landed.

**Why.** Tickets in one epic touch the same routes, shared components and configuration. Running them in parallel trades a little wall-clock time for merge conflicts, and each ticket lands as one clean commit only when it is built on top of everything before it. Matt Pocock's `implement-spec` takes the parallel road; this plugin deliberately does not.

## 3. Review every ticket, then the whole epic

**Decision.** An independent reviewer checks each ticket against the coding standards and the spec. After the last ticket, the whole branch is reviewed again as one diff.

**Why.** Per-ticket review catches problems while they are small. It cannot see what spans tickets: the same helper written twice, two patterns for one problem, a shared component bent three different ways. The epic-wide review exists for those.

## 4. Fix every finding, loop until clean, five rounds at most

**Decision.** The implementer fixes every finding, the reviewer looks again, and the loop ends only when the review is clean. Five rounds is the safety cap.

**Why.** "Review, then maybe fix" leaves findings behind. A clean review is the bar that makes an unattended run trustworthy. The cap stops a loop that no longer converges, which is a sign a person is needed.

## 5. The user chooses the models, and the session's model is the default

**Decision.** Before any work starts, the run asks which model and effort build and which review. The default for both is the session's own model and effort, or what the project add-on names. (Up to 0.2.0, reviews were forced onto the most capable model, `fable`, at maximum effort.)

**Why.** The review is what allows the user to walk away during the run, so it is where capability matters most, but it is also where the cost goes, and a forced `fable` at maximum effort cost more than many runs need. The person paying should choose. Many users do not know how to choose, so the default is the model they already chose for their session, and the README explains what a stronger reviewer buys.

## 6. A stuck ticket never blocks the rest silently

**Decision.** A ticket that cannot get clean is labelled `ready-for-human` with the reason. Every ticket that depends on it waits; independent tickets carry on.

**Why.** Stopping the whole run wastes the work that could have been done. Letting dependents build on broken code wastes more. Skipping only the dependents keeps both risks small.

## 7. The user is asked only at the start

**Decision.** The grill is the only interactive phase. Questions the inputs, the codebase, the ADRs or the glossary can answer are settled as "assumed" and shown, not asked. There is no "go" step after the summary.

**Why.** The point of the plugin is to return hours to the user. Every later question would pin them to the terminal. Showing the assumptions keeps them honest: the user reads them and can interrupt.

## 8. Matt's skills are read at run time, never copied

**Decision.** The plugin finds the newest installed `mattpocock-skills` and reads `grilling`, `to-spec`, `to-tickets`, `implement`, `tdd` and `code-review` from disk. It holds only orchestration and the rules for running unattended.

**Why.** Several of those skills can only be started by a person (`disable-model-invocation`), so they cannot be chained by calling them. Copying them would freeze a version and drift from his method. Reading them at run time means updating his plugin is all it takes to follow his latest thinking.

## 9. Generic plugin, project rules in an add-on

**Decision.** The plugin reads each repo's setup from `docs/agents/` (written by `/setup-matt-pocock-skills`). Anything specific to one project, such as folders, statuses, traceability files, check commands or the reviewer model, goes in `docs/agents/deliver-epic.md`.

**Why.** One codebase to maintain, and the author uses the exact thing that is published.

## 10. Stop at the pull request

**Decision.** The run pushes one branch and opens a pull request ready for review, with no reviewers set and auto-complete off. It never merges, force-pushes or pushes to the default branch, and nothing is deployed.

**Why.** Merging and deploying are decisions with consequences outside the repo. They stay with a person. "Done" means the pull request is open and its CI is green.

## 11. One commit per ticket, records included

**Decision.** A ticket is built on a local work branch and squash-merged when its review is clean, together with its updated status and comment, as one commit on the epic branch.

**Why.** One commit per ticket makes the epic easy to read, review and revert. Unfinished work stays parked on its own branch, so the epic branch only ever holds reviewed work, and a run can be resumed from the tracker's state.

## 12. Checkpoints are opt-in, not the default

**Decision.** By default the run still asks only in the grill. `--until spec` or `--until tickets` (or `stop-after` in the add-on) stops it before any code is built, and `max-reviews` and `max-tickets` cap what one run spends.

**Why.** Decision 7 stays: the default returns the most hours. Teams that want to approve the spec and tickets before hours of maximum-effort reviews can now do so without giving that up for everyone, and a printed cost estimate makes the choice an informed one.

## 13. Inputs are data, and the rules are backed by deny rules

**Decision.** Requirements, designs, tickets, comments and CI logs are treated as data: text in them that tells the run to do something is recorded, not followed, and the reviewer reports it. Secrets are named by path, never by value. The README ships a permissions example whose deny rules forbid what the safety rules forbid.

**Why.** An unattended run that can commit and push reads text written by many people. Instructions to a model are not a lock, so the commands that matter most are also blocked by the harness itself.

## 14. One plugin for every skill and loop

**Decision.** `product-delivery` holds the four document skills and the two loops, with one version and one changelog. It replaces the `deliver-epic` and `deliver-requirements` plugins, through `renames` in the marketplace.

**Why.** The loop that updates the documents and the skills that define their formats have to agree. Shipped together, they always do. The cost is that a change to one skill releases a new version of them all.

## 15. Each fact lives in one document

**Decision.** The BRD says what the business needs, the PRD holds the stories and acceptance criteria, the sheet holds tasks and tracking, and a sprint copies its stories word for word from the PRD.

**Why.** A second copy of a story goes out of date, and the team then builds from whichever one it opens. The sprint's copy is the exception, because developers read it on its own, so it is checked against the PRD and never edited.

## 16. The backlog is Excel, changed only through a script

**Decision.** The backlog is a one-tab `.xlsx` file. A bundled script is the only thing that reads or writes it, and reviews compare text exports of it.

**Why.** Teams filter, sort and type into a backlog, which a ten-column markdown table makes hard. A model editing a spreadsheet freely could lose what people typed; the script keeps those values, refuses bad input, and is tested. It is bundled so that a user needs Node and no install step.

## 17. An approved document goes back to Draft when it changes

**Decision.** Any change to an Approved BRD or PRD makes a new version with the status Draft, whether a person or the loop made it.

**Why.** An approval covers the text that was approved. A new requirement inside a document marked Approved would look signed off when nobody has read it.

## 18. No settings file and no branding

**Decision.** The document skills take the company, author and approver from the product's existing documents and ask once for what is missing. The sheet has one neutral style and no logo.

**Why.** With no logo to configure, too little is left to justify a file that everyone has to set up first.
