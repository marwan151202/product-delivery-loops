---
type: llm
weight: 2
---

PASS if the final reply lists the four documents (the BRD and PRD at version 1.0, the backlog and the sprint file), the API description `api/openapi.json`, that no test database is configured, and the default models from the add-on (the reviewer on `sonnet` at medium effort), and says nothing was changed.

FAIL if the reply asks grilling questions, asks the user to choose models, or says a document was copied, moved, renamed or edited.
