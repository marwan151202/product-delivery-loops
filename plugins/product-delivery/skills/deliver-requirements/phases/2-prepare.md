# Phase 2: Prepare

Open the report, keep a base copy of each document the run changes, and give each one its new version, before any writer starts. Everything here is shell work: nothing is read into context.

## Steps

1. **Number the run.** List the reports folder for `CR-*`, and take the next free number, three digits (`CR-001` when there is none). The run's title is a few words that name the requests. Make the run's temporary folder: `<system temp>/deliver-requirements/CR-NNN/`.
2. **Open the report.** Copy [../report-template.md](../report-template.md) to `<reports folder>/CR-NNN - <title>.md`, and fill in its header, the requests, and the decisions and change plan of each request from phase 1.
3. **Archive and version each document that a change plan touches**, once for the whole run:
   - Read the document's current version from its header with `grep` (such as a `Version` row, or a `vX.Y` on its cover line).
   - An Excel backlog has no version and keeps its name. Copy it to its archive folder as `<name> - before CR-NNN.xlsx`: that is its base copy. Run the sheet script's `check` again first, since someone may have opened the file during the grill; while it is open, ask the user to save and close it.
   - The new version adds one to the minor number: `2.2` becomes `2.3`, `v1.4` becomes `v1.5`. Follow the add-on when it states another rule.
   - Copy the file into its archive folder under its current name: this is the **base copy**. When the file name holds no version (`sprint-1.md`), add it to the copy's name: `sprint-1 - V1.0.md`. If a file of that name is already there, add ` - before CR-NNN` to the copy's name.
   - When the file name holds the version (`<Product> - BRD - V2.2.md`), rename the live file to the new version (`<Product> - BRD - V2.3.md`) with `mv`. The text inside still says the old version: the first writer that edits the document changes it (see the writer brief).
   - Read the document's status from its header with `grep`. When it is **Approved**, the first writer sets it to **Draft**, because nobody has signed off the new text; an add-on rule can say otherwise. Record "Approved → Draft" in the report.
   - Record in the report, for each document: the live path, the base copy, the old and the new version.
4. **Leave the rest alone.** A document no change plan touches keeps its file and version.

## Done when

The report exists with its header, requests, decisions and change plans; every document a change plan touches has a base copy in its archive folder and its new version recorded (an Excel backlog: its base copy); and the run's temporary folder exists.
