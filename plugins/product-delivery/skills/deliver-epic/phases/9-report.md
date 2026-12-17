# Phase 9: Done report

Tell the user what happened: in the terminal, and in the epic folder.

## Steps

1. **Assemble from the records**, since your memory of a long run is partial:
   - the report as it stands (decisions, ADRs, epic-wide review, fixes to failing checks, release notes, final checks, PR and CI);
   - each ticket's state and comments in the tracker (review findings, assumed choices, reasons);
   - `git log origin/<default>..HEAD`, where each landed ticket's commit carries the ticket's id in its subject.
2. **Fill every section** of [../done-report-template.md](../done-report-template.md). A section with nothing to report says "None".
3. **Save it.** Write `report.md` in the epic folder and commit it as a `docs` commit. If phase 8 pushed the branch, push this commit too: `git push origin <epic branch>`. The commit holds no code, so a CI run it starts is watched to its end and reported, not fixed.
4. **Notify the user** in one line: the epic, the PR link or why there is none, and the ticket counts.
5. **Print the whole report** in the terminal as the last message of the run, followed by the result of that last CI run when there was one, and by the PR link.

## Done when

Every section of the template is filled, the versions included; no secret's value appears in it; `report.md` is committed, and pushed when the branch is on `origin`; the notification is sent; and the terminal shows the file's text, the last CI run's result, and the PR link.
