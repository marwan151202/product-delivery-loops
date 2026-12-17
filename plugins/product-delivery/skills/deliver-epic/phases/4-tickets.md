# Phase 4: Tickets

Break the spec into tickets that an agent can build unattended.

**Already there?** If the epic has tickets, start at step 2.

## Steps

1. **Read Matt's `to-tickets` skill and follow it**, with the spec as the reference it works from. In this run:
   - its quiz is yours to answer: put its questions to your own draft, revise until none of them calls for a change, then publish;
   - each acceptance criterion is something an agent can show to be true in this repo (a test, a command, an observable behaviour), and a criterion that only a person or another environment can confirm says so in its own wording;
   - every ticket carries the `ready-for-agent` label;
   - on a local tracker the tickets go into the epic folder, laid out as the tracker doc says.
2. **Check the graph.** Every user story in the spec is delivered by at least one ticket, and the blocking edges contain no cycle. Tickets that were supplied stay as written: note a gap in the report instead of rewriting them, and leave the tickets on a cycle for a human, with the cycle as the reason.
3. **Estimate the cost.** Count the open tickets this run would build, minus any above the add-on's `max-tickets`. The least the run will take is one implementer and one review per ticket, plus one epic-wide review; the most is five reviews per ticket and five for the epic, before any fixes of failing checks. Write the line into the report's **Notes** and print it, for example: `6 tickets to build: at least 7 reviews on <reviewer model> at <effort> effort, at most 35.` When `max-reviews` is lower than the least, say that the run will stop early and how many tickets it reaches.
4. **Commit** the tickets, and the report, as one `docs` commit in the repo's message style. On an issue tracker only the report changes here.
5. **Stop here** if the run was started with `--until tickets` or the add-on says `stop-after: tickets`: see **Stopping early** in the skill.

## Done when

Every user story maps to a ticket or to a gap noted in the report; every ticket this run wrote has acceptance criteria, blocking edges and the `ready-for-agent` label; no open ticket sits on a cycle; the cost estimate is printed and in the report; and the tree is clean.
