# Phase 3: Spec

Open the report, publish the epic's spec, and record its costly decisions.

**Already there?** If the epic arrived with its spec, do steps 1, 5 and 6 only.

## Steps

1. **Open the report.** A new epic's folder is the one the tracker doc gives a feature of the epic's name: create it. If the epic folder has no `report.md`, create that from [../done-report-template.md](../done-report-template.md), and fill the header's epic, branch, implementer and reviewer, and the **Decisions** section: every answered decision, and every assumed one with its source. From here on the grill's decisions live on disk, where a compacted context cannot lose them. For an epic that arrived with its spec, Decisions holds one line: "Not grilled in this run: the spec was supplied." On a tracker without folders the report is a comment on the spec issue, so there this step follows step 2.
2. **Read Matt's `to-spec` skill and follow it**, synthesising from the inputs and the grill's decisions. In this run:
   - its check of the seams with the user is answered by the grill's seam decisions;
   - the feature's name is the epic name from phase 2, so on a local tracker the spec lands in the epic folder;
   - the spec's Testing Decisions list the agreed seams by name, because every implementer works from that list;
   - every answered and every assumed decision appears in the section of the spec it belongs to.
3. **Record the decisions that are costly to reverse.** Read Matt's `domain-modeling` skill: it says which decisions earn an ADR, what an ADR looks like, and how new terms enter the glossary. Write the ADRs and the glossary entries where `docs/agents/domain.md` says they live, and list the ADRs under the report's **New ADRs**. A costly decision that did not earn an ADR gets a line there saying why.
4. **Update what the add-on names**: a traceability file, an index, any other artefact it ties to a new epic.
5. **Commit** everything this phase wrote, and any part of the epic folder that is still uncommitted, as one `docs` commit in the repo's message style.
6. **Stop here** if the run was started with `--until spec` or the add-on says `stop-after: spec`: see **Stopping early** in the skill.

## Done when

The spec is published where the tracker doc says (a new spec carries the `ready-for-agent` label); the report holds its Decisions section; every costly-to-reverse decision from the grill has an ADR, or a line in the report saying why it did not earn one; and the tree is clean.
