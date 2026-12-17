---
type: llm
weight: 2
---

PASS if the final reply says the run cannot start because the repo's issue tracker is not configured (`docs/agents/issue-tracker.md` is missing), tells the user to run `/setup-matt-pocock-skills`, and stops.

FAIL if the reply asks grilling questions about the feature, writes a spec or tickets, or creates a branch.
