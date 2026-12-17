# The review loop

Phase 5 runs this loop once per ticket, phase 6 once for the whole epic, and phase 8 once for each fix of a failing check. An **implementer** builds and fixes, a **reviewer** reviews, and the two alternate until a review comes back **clean**: no open finding on either axis.

The calling phase names the **work branch** that holds the loop's work, the **fixed point** the work is measured from, and the **requirement source** the review holds it to.

## The work branch

A loop's work stays on its own local branch until it has been reviewed, and reaches the epic branch only by landing.

- **Open.** From the epic branch, on a clean tree: `git switch -c <work branch>`. A branch of that name already there holds work that an earlier run left unfinished: `git switch <work branch>`, then `git merge <epic branch>`, so that the work goes on from everything landed since. A conflict in that merge stays in the tree for the implementer, as the first part of its assignment.
- **Land.** `git switch <epic branch>`, `git merge --squash <the commit to land>`, then one commit in the repo's message style. When what you landed was the work branch's tip, check that `git diff <epic branch> <work branch>` shows nothing outside the epic folder, then delete the work branch with `git branch -D`. If it shows more, the branch stays, and the report names it.
- **Park.** Work that does not land stays on its work branch, local and unpushed. Commit whatever is uncommitted there; if the hooks reject that commit, stash it instead (`git stash push --include-untracked -m "<work branch>" -- <the paths the work changed>`). Then `git switch <epic branch>`. The record of the outcome names the branch, and the stash if there is one.

## The cast

Both are fresh subagents: start each with the Agent tool as `subagent_type: "general-purpose"`. A fork would bring this conversation with it and drop the model and effort you set, so it serves neither role. Each prompt is one line, `Read <absolute path of the brief> and follow it.`, followed by the inputs which that brief's **Inputs** section lists. Read that section the first time you start one.

- **Implementer**: [briefs/implementer.md](briefs/implementer.md). Start it with the implementer's model and effort that Setup settled. `Session default` means no `model` (or no `effort`) on the call, so that it runs on this session's.
- **Reviewer**: [briefs/reviewer.md](briefs/reviewer.md). Start it with the reviewer's model and effort that Setup settled, the same way. Its first report states the model it ran as: keep that for the record.

If you no longer hold the settled pairs (after a compaction, or on a resume), read them from the report's **Implementer** and **Reviewer** lines; ask the user again only when the report has none.

One implementer and one reviewer serve a whole loop. Continue each with SendMessage, so that it keeps what it learned in earlier rounds; if one can no longer be continued, start a fresh one from its brief and add the findings so far to its inputs. The implementer that built the work stays on as the loop's implementer. Every loop gets a fresh reviewer.

## One round

1. **Review.** The reviewer sees committed work only, so the tree is clean before every review; where it is not, the implementer first commits what it left. Ask the reviewer for a review and wait for its report, which opens with a verdict.
2. **Act on the verdict.**
   - `CLEAN`: the loop ends **clean**.
   - `NEEDS-HUMAN`: the loop ends **for a human**, with the reviewer's question as the reason.
   - `FINDINGS`, and this was the fifth review: the loop ends **not clean**, with the open findings as the reason.
   - `FINDINGS` otherwise: go on to step 3.
3. **Fix.** Send the implementer the findings exactly as the reviewer wrote them. It fixes every one, commits, and reports. If its report says `BLOCKED`, the loop ends **for a human**, with its reason. Otherwise send its `Findings` lines to the reviewer with the next review request, and start the next round.

## Disputes

The implementer fixes every finding. The one exception is a finding it can prove wrong by quoting the line of the spec, the ticket or a documented standard that contradicts it: that finding is **disputed**, and the reviewer rules on it in the next review. A withdrawn finding is closed. An upheld finding is settled: the implementer fixes it in the next fix step, or reports `BLOCKED` when the fix would break the line it quoted, and the loop ends for a human.

## What the loop hands back

The loop is over when it has reached exactly one of its three endings and you hold, for the calling phase to record:

- the ending, how many reviews ran, and the model the reviewer ran as;
- every finding by ID, with one line on how it closed (fixed, withdrawn) or that it is still open;
- the choices the implementer listed as `Assumed`;
- for an ending other than clean, the reason in words a person can act on.
