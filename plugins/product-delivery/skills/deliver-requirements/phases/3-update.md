# Phase 3: Update and review

Write each request into the documents and review it, one request at a time, in the order R1, R2 and so on. Each request gets a fresh **writer** and a fresh **reviewer**: no subagent carries one request's context into the next.

## For each request

1. **Snapshot.** Copy every document the run changes into `<run temp>/R<n>-before/`, under its live file name. The request's diff is measured from here. For an Excel backlog, also write its text there: `node "<sheet script>" text "<backlog>" "<run temp>/R<n>-before/<file>.txt"`.
2. **Write.** Start the writer (see **The cast**) and wait for its report.
   - `DONE`: go on to the review.
   - Whenever the writer has changed an Excel backlog, here or in the loop, write its new text to `<run temp>/R<n>-after/<file>.txt` the same way before the reviewer looks.
   - `BLOCKED` because the backlog is open in Excel: pause, ask the user to save and close it, and have the same writer finish.
   - `BLOCKED` for any other reason: the request goes to the report's **Still open** with the writer's reason, its edits stay as they are, and the run moves to the next request. A writer blocks only on a change it cannot make without a decision phase 1 did not settle.
3. **Review.** Run **the review loop** below until it ends.
4. **Record.** In the report's section for this request: the IDs added, changed and removed in each document (from the writer's last report), how the loop ended and how many reviews ran, each finding and how it closed, the choices the writer listed as `Assumed`, the started tasks it listed as `Check again`, and anything still open. Then start the next request.

## The cast

Both are fresh subagents: start each with the Agent tool as `subagent_type: "general-purpose"`, never as a fork (a fork would bring this conversation and drop the model and effort you set). Each prompt is one line, `Read <absolute path of the brief> and follow it.`, followed by the inputs that brief's **Inputs** section lists.

- **Writer**: [../briefs/writer.md](../briefs/writer.md), started with the writer's model and effort that Setup settled. `Session default` means no `model` (or no `effort`) on the call.
- **Reviewer**: [../briefs/reviewer.md](../briefs/reviewer.md), started with the reviewer's model and effort that Setup settled.

One writer and one reviewer serve a request's whole loop. Continue each with SendMessage, so that it keeps what it read in earlier rounds; if one can no longer be continued, start a fresh one from its brief and add the findings so far to its inputs.

## The review loop

1. **Review.** Ask the reviewer for a review and wait for its report, which opens with a verdict.
2. **Act on the verdict.**
   - `CLEAN`: the loop ends **clean**.
   - `NEEDS-HUMAN`: a finding needs a decision the grill did not settle. Pause, and ask the user that one question with AskUserQuestion: the finding, the options, your recommendation. Send the answer to the writer with the findings, and go on from step 3.
   - `FINDINGS`, and this was the fifth review: the loop ends **not clean**, with the open findings as the reason.
   - `FINDINGS` otherwise: go on to step 3.
3. **Fix.** Send the writer the findings exactly as the reviewer wrote them. It fixes every one and reports. Send its `Findings` lines to the reviewer with the next review request, and start the next round.

**Disputes.** The writer fixes every finding, except one it can prove wrong by quoting the line of a decision, the change plan, a document or a format rule that contradicts it: that finding is **disputed**, and the reviewer rules on it in the next review. A withdrawn finding is closed. An upheld finding is fixed in the next round.

**A finding that comes back.** If the reviewer reopens a finding that the writer has already fixed twice, the two are going round in circles. Pause, and ask the user that one question with AskUserQuestion: the finding, what the writer did each time, and your recommendation. Send the answer to both, and go on. This, `NEEDS-HUMAN` and a backlog that is open in Excel are the only pauses after the grill.

## Done when

Every request has been written and its loop has ended (clean, or not clean after five reviews), or its writer blocked; and each request's section of the report is filled.
