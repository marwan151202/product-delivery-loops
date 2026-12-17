---
name: to-backlog-sheet
description: "Build or refresh a product's backlog as a one-tab Excel sheet from its PRD: one row per task or subtask, with priority, estimate, sprint and status columns the team fills in."
argument-hint: "[PRD file] | <what changed>"
disable-model-invocation: true
---

# to-backlog-sheet

Produce one Excel file with one tab, `Backlog`, and these columns in this order:

ID | Epic | Feature | User story title | Task title | Subtask title | Priority | Estimate | Sprint | Status

The PRD says what each story means and when it is done. The sheet says what work there is and where it stands. Keep story sentences and acceptance criteria out of the sheet, because a second copy goes out of date.

**A row is the smallest piece of work.** A story with tasks gets one row per task, and a task with subtasks gets one row per subtask. The titles above it repeat on every row so filters work (the sheet greys the repeats). The story or task that was split has no row of its own, so estimates add up without counting anything twice.

The script needs Node 18 or later and nothing else. In the commands below, `<script>` is `${CLAUDE_SKILL_DIR}/scripts/backlog_sheet.mjs`.

## Workflow

### 1. Find the source

The **product's root** is the working directory, or the product's own folder when the working directory holds several products (ask which one when it is not clear). Use the file the user names, or the product's latest PRD: `requirements/PRD/` first, then `**/*PRD*.md`, leaving out `archive` folders and `node_modules`. A markdown backlog (`backlog.md`) that holds epics, stories and criteria also works. If there is neither, only notes or a BRD, say so and offer to write the PRD with `/to-prd` first; build straight from the notes if the user prefers that.

Look for an existing `<Product name> - Backlog.xlsx` under the product's root too. If there is one, this is a refresh: go to "Refreshing" below.

### 2. Break the work down

- **Epic and Feature.** Take both from the PRD, in its order. When the PRD has no epics, group its features under a few business capabilities ("Trip follow-up") and tell the user these groupings are yours. When the source has epics but no features, group its stories into features the same way.
- **User story title.** The short title from the PRD, unchanged. Leave out stories of features marked Won't.
- **Task title.** What someone must do to finish the story, read from its acceptance criteria and the technical requirements. Start with a verb and name the thing: "Validate the mobile number format", not "Backend" or "Validation". Each task is work one person can finish in a few days at most. Most stories need two to five tasks. Include testing work when the story needs more than the checks each developer does. Do not add tasks for things the PRD does not ask for.
- **Subtask title.** Only when a task has separate parts that different people do or that finish at different times. Most tasks have none; leave the cell empty.
- **ID.** The PRD's story ID, then `.T<n>` for a task, then `.<n>` for a subtask: `US-01`, `US-01.T2`, `US-01.T2.1`. The dot pattern is how the script recognises parents.
- **Priority.** Must, Should, Could or Won't, from the story's feature in the PRD. Empty when the source gives none.
- **Estimate, Sprint.** Only from what the user or a document (roadmap, sprint plan) states. Otherwise leave them empty: people plan from this sheet and cannot tell a guess from a decision. If the user asks you to propose estimates, do, and say they are yours.
- **Status.** To Do, In Progress, In Review, Done or Blocked. New rows start at To Do, which the script fills in. A feature marked Released in the PRD gives Done.

### 3. Build

Write `items.json` in a temporary folder outside the product:

```json
{
  "product": "Shop",
  "rows": [
    { "ID": "US-01.T1", "Epic": "Access", "Feature": "Sign in", "User story title": "Sign in with email", "Task title": "Build the sign-in page", "Priority": "Must" },
    { "ID": "US-01.T2.1", "Epic": "Access", "Feature": "Sign in", "User story title": "Sign in with email", "Task title": "Lock the account after failed attempts", "Subtask title": "Count failed attempts", "Priority": "Must" }
  ]
}
```

For a large PRD, generate the JSON with a small Node script rather than typing the repeated titles.

```bash
node "<script>" build <items.json> "requirements/Backlog/<Product name> - Backlog.xlsx"
```

The script makes the folder. Save the sheet in `requirements/Backlog/` under the product's root. When the product keeps its requirement documents somewhere else, or the user names a place, save it there. Keep one file per product with no version in its name, because the team works in it.

### 4. Check

Every PRD story that is not Won't has at least one row, every ID traces to a real story, and no epic, feature or story title differs from the PRD. Compare the script's counts with the PRD; `stories` counts different titles, so two stories with the same title count once.

### 5. Report

Give the full path, the number of epics, features, stories and rows, which columns are empty for the team to fill, and any grouping you chose. Say that the tasks are a draft for the tech lead to confirm.

## Refreshing

The sheet owns the tasks and the tracking values once the team has it, so read it before changing it:

```bash
node "<script>" check "<Backlog.xlsx>"
node "<script>" read "<Backlog.xlsx>"
```

`check` fails when someone has the file open in Excel, or when it has tabs besides `Backlog`. Ask the user to save and close it; do not close Excel for them. A rebuild deletes extra tabs, so `build` refuses: ask the user to move them to another file, and add `--drop-extra-tabs` only when they say the tabs can go.

Before a refresh that adds or removes rows, copy the file to `archive/<Product name> - Backlog - <YYYY-MM-DD>.xlsx` beside it (add ` (2)` and so on when that name is taken).

Then run `build` on the same file with only what changes:

- `rows`: new rows, and rows whose titles changed. Reuse the existing ID for the same work, and give new tasks the next free number. Tracking values already typed in the sheet are kept.
- `set`: values to change on purpose, such as `"set": { "US-01.T1": { "Status": "Done", "Sprint": 2 } }`.
- `remove`: IDs to delete. Use it only for work the user or the PRD dropped, and name what you removed in the report.

Rows you do not mention stay as they are, and so do columns the user added on the right. Manual formatting is not kept: say so before the first refresh of a sheet.

From the output, report `splitIntoTasks` (a story that had one row and now has tasks; its estimate and status need to be set again on the parts) and `rowsWithoutID` (rows the team typed in; offer to give them IDs). `inSheetNotInInput` is normal when you send only the changes.

When a story changed in the PRD and its tasks are already In Progress, In Review, Done or Blocked, leave their status alone and list them in the report as "check again".
