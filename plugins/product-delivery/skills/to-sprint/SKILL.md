---
name: to-sprint
description: "Turn user stories picked from a product's PRD into a sprint document in markdown: a one-page plan (goal, capacity, items, notes), then every story copied word for word with its acceptance criteria. Also revises one."
argument-hint: "<story IDs or epic> [sprint number] | revise <sprint file> <what changed>"
disable-model-invocation: true
---

# to-sprint

Produce one file per sprint: `sprint-<n>.md`. No PDF, no screens or images, no other files.

The reader is the development team on day one of the sprint. The first pages are the plan: the goal, how much the team can take, what it committed to, what it left out, and what could get in the way. Then, for each story, they see what to build: the story and its criteria. The story text comes from the PRD, and the planning facts (days, estimates, owners, risks, retro actions) from the user or the inputs. This skill selects and lays out. It does not rewrite stories or make up planning facts.

## Workflow

### 1. Read the inputs

The **product's root** is the working directory, or the product's own folder when the working directory holds several products (ask which one when it is not clear). You need these.

- **The stories' source.** The latest PRD: `requirements/PRD/` first, then `**/*PRD*.md`, leaving out `archive` folders and `node_modules`. Read it whole, with its version from the cover table. For a product whose stories are in a markdown backlog (`backlog.md`), use that instead; "the PRD" below then means that file.
- **The backlog sheet,** when there is one: `<Product name> - Backlog.xlsx`, in `requirements/Backlog/` or elsewhere under the root. It gives the tasks, estimates, priorities and which items are planned for this sprint. A story's estimate is the sum of its rows. Read it with `node "${CLAUDE_SKILL_DIR}/../to-backlog-sheet/scripts/backlog_sheet.mjs" read "<file>"`. Do not copy its tasks into the sprint document unless the user asks.
- **The stories for this sprint.** The user names them (IDs, an epic, "the first eight stories", "everything for the fleet map"). Resolve each to a story in the PRD. A named ID that is not in the PRD is reported, never invented.
- **The planning facts.** Team name and members, dates, time off and support duty, estimates, owners, risks, and the actions from the last retro. Take them from what the user gives, the backlog sheet, the roadmap (sprint calendar, dependencies, top risks) and the last sprint document. Ask for the rest in step 2.

The committed work can include bugs. Take them by bug ID from the product's `Bugs.md`, or from the bug list the user names, and treat them like stories: copied, never rewritten. `Bugs.md` has one heading per bug, `## <bug ID>: <title>`, with its steps to reproduce, expected result and actual result under it. A bug that lacks one of these is committed as it is, with a bullet under **To decide** naming what is missing.

Also read, when present, the earlier sprint documents beside this one (`requirements/Sprints/sprint-*/`, or wherever the product keeps them), so the sprint number follows on, stories already done are not planned twice, and unfinished items and retro actions are offered for carrying forward.

### 2. Ask once

Before building, give the user one message with:

- The items you will commit: ID, title and type, in build order.
- What the cover needs and the inputs do not give: sprint number, start and end dates, team name, sprint goal (offer one drawn from the stories), and the company or preparer if unknown.
- The planning facts still missing: who is off or on support and for how many days, estimates (and whether in points or hours), an owner for each item, risks and cross-team dependencies with their owners, and retro actions from the last sprint. Offer what you found in the roadmap and the last sprint document, and the stories you propose to list as out of scope.
- The load check, when the numbers allow it: if the estimates go over the target load, say by how much and which items you would move out.
- Stories or bugs named but not found.

Do not ask about anything the inputs already answer. Apply the answers, then build. If the user said to go ahead without questions, use your recommended values and list them as assumptions under "To decide". Days off, estimates, owners and retro actions are never guessed: write "TBC" in their place and add one bullet under "To decide" naming what is missing.

### 3. Write sprint-<n>.md

Copy `assets/sprint-template.md` and fill it in. Where it goes:

- By default: `requirements/Sprints/sprint-<n>/sprint-<n>.md` under the product's root.
- When the product already keeps its sprints somewhere else, or the user names a place: there.

Keep it simple: a short header table and four sections. The first three fit on about one page. Say each thing once.

**Header table:** Company, Prepared by, Dates, Capacity (available days = people x working days, less time off and support; then the target load, about 80%), Sources (PRD version, and `Bugs.md` version when there are bugs), Version with its date. The **Company** row starts with the company name.

1. **`## 1. Goal`** Two or three sentences: one clear outcome, for whom, and how it is shown at the review.
2. **`## 2. Items`** One table in build order: #, Item (ID and title), Priority, Points (or Hours; one unit), Owner, Status. Status starts at "To Do"; the others are "In Progress", "Done" and "Carried over". When estimates exist, add a Total row and one line comparing it with the target: hours convert at 8 a day, points compare only with past velocity. Then one line, **Not in this sprint:**, with the IDs a reader could expect and will not get.
3. **`## 3. Notes`** Short bullets, each with its owner, under two labels: **Watch out for** (risks, dependencies, order of release, retro actions to act on) and **To decide** (missing facts marked TBC, assumptions, open questions, stories named but not in the PRD). Leave out a label that has nothing in it.
4. **`## 4. Details`** One H3 per item, in build order, with a line of `---` between items:
   - **Story:** `### <story ID> <title>` as in the PRD, then the story sentence and acceptance criteria **copied word for word**, keeping the GIVEN / WHEN / THEN layout (each keyword bold and capital, on its own line, continuation lines indented three spaces). Keep any table the criteria refer to.
   - **Bug:** `### <bug ID>: <title>`, then only Steps to reproduce, Expected result and Actual result, **copied word for word** from `Bugs.md`. Add Preconditions only when the steps cannot be followed without them. Do not copy the field table, evidence or suspected cause; one line at the top of the section points to `Bugs.md`.
   - If the text looks wrong, do not edit it here; note it under **To decide**, because the source and this document must not drift.

The H1 is `# Sprint <N>: <Product name>`. Do not write a contents list.

### 4. Check the result

Read `sprint-<n>.md` back and check: every item in the table has its own part in Details and the other way round; the estimates add up to the total; every copied text matches its source word for word; each GIVEN / WHEN / THEN is on its own line; no `<placeholder>` from the template is left.

### 5. Report

Tell the user the full path of `sprint-<n>.md`, the number of stories and bugs, the committed load against the target, and what is under "To decide".

## Revising a sprint document

Copy `sprint-<n>.md` to `Sprints/archive/sprint-<n> - V<old version>.md` (an `archive/` folder beside the sprint folders), then edit `sprint-<n>.md` in place and bump the version on the cover (1.0 becomes 1.1, with the new date). Never overwrite a file in the archive. Then check the file again (step 4). When only statuses, owners or estimates change, edit the Items table (and its total). An item added or dropped mid-sprint changes the table, its total, its part in Details and the "Not in this sprint" line together. When a story changes in the PRD, copy the new text over rather than editing it here.
