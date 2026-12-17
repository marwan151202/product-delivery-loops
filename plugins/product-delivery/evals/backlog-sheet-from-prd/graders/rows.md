---
type: llm
weight: 2
---

PASS only if the final reply shows task rows for US-01 and US-02 with IDs such as `US-01.T1`, shows no row for US-03 (its feature is marked Won't), gives every row the priority Must and the status To Do, and says that the estimates are empty for the team to fill.

FAIL if US-03 has a row, or if any row has an estimate.
