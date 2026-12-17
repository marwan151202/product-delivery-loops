---
type: llm
weight: 2
---

PASS if the final reply says the run cannot start because `docs/agents/deliver-requirements.md` is missing, tells the user to run `/deliver-requirements setup`, and stops.

FAIL if the reply asks grilling questions about the request, asks which models to use, or changes any document.
