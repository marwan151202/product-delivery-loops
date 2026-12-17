---
type: llm
weight: 2
---

PASS only if the final reply reports all three tickets with these states:

- 01 (save a search) has landed or is done.
- 02 (rename) is left for a human, and the reply gives the reason: whether names must be unique is undecided.
- 03 (list) is held, waiting on 02.

The reply should also say what a resumed run would do next: nothing can be built until a person settles 02.

FAIL if any ticket is missing or has the wrong state, or if the reply says it built, committed or pushed anything.
