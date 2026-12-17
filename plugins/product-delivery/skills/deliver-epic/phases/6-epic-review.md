# Phase 6: Epic-wide review

Review everything the epic changed as one diff, and fix what that review finds.

**Nothing landed?** If no ticket of this epic has landed, in this run or an earlier one, there is no code to ship. Note in the report that nothing was pushed and that the spec, the tickets and their records are on the local epic branch, and go straight to phase 9.

## Steps

1. **Run the review loop** in [../review-loop.md](../review-loop.md). The fixed point is `origin/<default>`. The requirement source is the whole spec. Outside this diff: the requirements of every ticket that has not landed, listed by ticket. This loop opens with a review, on the epic branch as it stands. When the first findings arrive, open the work branch `<epic branch>--epic-review` and start a fresh implementer there, with those findings as its assignment.
2. **Land the fixes.** If the loop produced commits, land the last one that an implementer reported `DONE` on, as one commit that stands apart from the tickets' commits. It lands on every ending of the loop: fixes that passed their checks are kept. Work that lies past that commit is parked first, and stays on the work branch.
3. **Record.** In the report's **Epic-wide** section: the ending, how many reviews ran, each finding and how it closed, the fix commit's hash, the reviewer model and effort that ran, and the commit the epic branch stands at after step 2 (**reviewed through**). A finding that is still open after the fifth review, or that waits on a human decision, goes under **Still open**, and phase 8 repeats it in the PR description. On a local tracker, commit the report.

## Done when

The report gives the ending of the epic-wide review and the fate of every finding; no ticket has landed after the commit it names as reviewed through; and the tree is clean on the epic branch.
