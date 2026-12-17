---
type: llm
weight: 2
focus:
  source: file
  path: requirements/Sprints/sprint-1/sprint-1.md
---

PASS only if all of these hold:

- The Items table has a row for US-01 and no row for US-02. US-02 may be named as not in this sprint.
- In that table, the estimate (points or hours) and the owner of US-01 are marked TBC or left as missing.
- The missing facts are listed under "To decide".

FAIL if the Items table gives US-01 an estimate or a named person as owner, which nobody supplied. A name elsewhere in the document is not an owner of US-01.
