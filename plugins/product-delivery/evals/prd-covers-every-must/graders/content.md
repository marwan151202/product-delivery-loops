---
type: llm
weight: 3
focus:
  source: file
  path: "requirements/PRD/Shop - PRD - V1.1.md"
---

PASS only if all of these hold:

- The version is 1.1 and the status is Draft, not Approved.
- F-01 and US-01 are still there with the same IDs and titles.
- A feature other than F-01 covers BR-02 (saving a cart for 30 days), and at least one new user story belongs to it, with GIVEN / WHEN / THEN criteria.
- The version history has a row for 1.1.

FAIL if any of these does not hold.
