# Phase 5: Implement

Build the tickets one at a time. Each goes through its own review loop and lands as one commit on the epic branch.

Read Matt's `implement-spec` skill for the way to think about this phase: the tickets are a **task graph**, there is always a **frontier**, and subagents are steered with **context pointers**. This run departs from its steps in four ways: one ticket at a time on this checkout (no worktrees, no merger), a review loop for every ticket, the epic-wide review as phase 6, and the PR as phase 8.

Then read [../review-loop.md](../review-loop.md).

## The task graph

Read every ticket's state from the tracker, now and again after each ticket:

- **landed**: it is in the done state, or it carries a landed record;
- **left for a human**: it has not landed and carries the `ready-for-human` label;
- **not ready**: it has not landed and carries a triage label other than `ready-for-agent` and `ready-for-human` (`needs-triage`, `needs-info`, `wontfix`); this run leaves it as it is;
- **open**: everything else.

The **frontier** is every open ticket whose blockers have all landed. An open ticket that depends, directly or through other tickets, on one that is left for a human or not ready is **held**: it stays open, its comments name that blocker, and it waits for a later run.

## One ticket

Before you take a ticket, check the budget: if the add-on's `max-reviews` or `max-tickets` is reached, take none, write in the report's **Notes** which cap stopped the run and which tickets are still open, and go to phase 6.

Take the lowest-numbered ticket on the frontier.

1. **Open the work branch** `<epic branch>--ticket-<ticket id>`.
2. **Build.** Start a fresh implementer with the ticket as its assignment. If its report says `BLOCKED`, go to step 5.
3. **Review.** Run the review loop. The fixed point is the epic branch. The requirement source is the ticket, with the spec as background. Every other ticket's work is outside this diff. On any ending other than clean, go to step 5.
4. **Land** the work branch's tip, with the ticket's id in the commit's subject. On a local tracker, write the **landed record** into the ticket file after the squash and before the commit, so that the ticket's code and its record are one commit. On an issue tracker, post the record once the commit exists, with its hash. The ticket is finished: skip step 5.
5. **Leave for a human.** Park the work branch. Set the `ready-for-human` label in place of `ready-for-agent`, and append under `## Comments` the reason (the open findings, the question, the failing tests), what a person must decide or do, and where the work is parked. Each ticket that this one now holds gets a comment naming it as the blocker. On a local tracker, commit these records as one `docs` commit. Send the user a notification: the ticket's id and title, and what a person must decide or do.

After each ticket, print one line: its id, its outcome, and its commit. Repeat until the frontier is empty or the budget stops the run.

## The landed record

- Tick each acceptance criterion the implementer reported met.
- Set the done state: the add-on's word for it, else `Status: done` on a local tracker. An issue tracker closes the ticket when the PR merges, which phase 8 arranges with a closing reference.
- Append under `## Comments` an entry that opens with `Landed by deliver-epic`, and gives what was built, the reviews (the reviewer's model, how many ran, each finding and how it closed) and the choices the implementer listed as `Assumed`.

A criterion reported as unverifiable here stays unticked, with a note under it saying what a person must check. Its ticket gets the `ready-for-human` label in place of the done state and still counts as landed: its dependents go ahead.

On an issue tracker the record follows the commit, so a run can be cut off between the two. A ticket whose commit is on the epic branch while its record is missing gets its record before anything else.

## Done when

The frontier is empty, or a budget cap stopped the run and the report names it; every ticket is landed, left for a human with its reason, not ready, held with its blocker named, or still open behind the budget; the epic branch has one commit for each ticket that landed in this run; and the tree is clean on the epic branch.
