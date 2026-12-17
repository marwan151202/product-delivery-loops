---
name: to-prd
description: "Turn any input (a BRD, an idea, a proposal, wireframes, meeting notes, a feature list) into a Product Requirements Document in markdown, with features, user stories and acceptance criteria in 11 fixed sections, or revise one."
argument-hint: "<input text or files> | revise <PRD> <what changed>"
disable-model-invocation: true
---

# to-prd

Produce one file: the PRD as markdown. Do not build a PDF or any other format.

A PRD says what the product does. It sits between the BRD, which says what the business needs and why, and the backlog sheet, which lists the tasks and tracks them. The PRD is the only place where stories and acceptance criteria are written, so it has to be complete enough to build and test from. Business stakeholders read it to confirm they will get what they asked for; designers, developers and testers read it to learn how each feature behaves.

## Workflow

### 1. Read the input

The **product's root** is the working directory, or the product's own folder when the working directory holds several products (ask which one when it is not clear). Read everything the user points at, plus the documents under that root. A BRD is the best source: look for it first (`**/*BRD*.md`, leaving out `archive` folders and `node_modules`) and use its latest version. Look for an existing PRD the same way: if there is one, this is a revision, so go to "Versions and revisions". If there is none, say so in the report and continue from what you have.

Ask once, and only for what the input, the product's other documents and the conversation do not answer:

- **The company** and its location. They go in the header table.
- **Who prepared it**, name and role.

Everything else that is missing is handled inside the document (step 3).

### 2. Write the PRD

Copy `assets/prd-template.md` and fill it in. Name the file `<Product name> - PRD - V<number>.md` (for example `Shop - PRD - V0.1.md`). Save it in `requirements/PRD/` under the product's root. When the product keeps its requirement documents somewhere else, or the user names a place, save it there.

Keep the purpose statement and all 11 sections, in this order and with these titles. When a section has nothing to hold, write one line saying so, because a missing section reads as a forgotten one.

| Section | What it holds |
|---|---|
| 1. Overview | Product name, author, date, version and sources, then what the product is and who uses it. |
| 2. Objective | The problem, the change the product brings, and one to three success metrics. |
| 3. Stakeholders | Name, role, contact. |
| 4. Features | One block per feature: description, epic, priority, status, source. |
| 5. User Stories | The full set of stories with acceptance criteria, each tied to a feature. |
| 6. Technical Requirements | Performance, security, integrations, platforms, data, availability. |
| 7. Business Requirements | The business needs the features answer. |
| 8. Constraints | Limits the team cannot change. |
| 9. Assumptions | Things taken as true but not proven. |
| 10. Out of Scope | What the product will not do. |
| 11. Appendix | Open questions, version history, and any glossary, equation or reference the reader needs. |

How to write each part well:

**Features (4).** This is the core of the document.

- A feature is something a user would name ("Booking a service slot"), not a screen or a technical layer.
- The description covers who uses it, what it does, its rules and limits, and what happens in the cases that go wrong. State numbers, status names and message wording exactly. When the behaviour has more than two steps, write them as a numbered list under the description.
- **Epic** groups features under a business capability ("Workshop bookings"), never a technical layer. Number epics E-01, E-02 and repeat the same number and title on every feature of the epic. Keep features of one epic together.
- **Priority** is Must, Should, Could or Won't. Must means the launch cannot happen without it; if everything is Must, the priorities tell the team nothing.
- **Status** is Proposed, Approved, In Development or Released. Use Proposed unless the user or the input says otherwise.
- **Source** names the requirement or document section it came from. Write "Inferred" for a feature you added because the product cannot work without it.
- Order features as a user meets them. IDs run F-01, F-02 and so on.

**User stories (5).** Every Must and Should feature has at least one story. Write the full set: the team builds and tests from this section, and no other document adds to it. Cover the normal case first, then the cases the input implies, such as wrong input, missing permission, an empty list or a limit reached.

- The role is a real role from the input (driver, workshop supervisor), never "user" when a more specific one exists.
- "I want to" is one action, and "so that" is a real benefit, not the action repeated.
- A story is small enough to finish inside one sprint. Split a large one by scenario, by role, or by create / view / edit / delete. More than six criteria usually means it should be split.
- Order stories inside a feature as they would be built. IDs run US-01, US-02 and so on.
- Each acceptance criterion is a numbered item with **GIVEN**, **WHEN**, **THEN** (and **AND** for a second result) in bold capitals, each on its own line, continuation lines indented three spaces.
- THEN is something a tester can see or measure.

**Technical requirements (6).** State the need and its number, not the design: "Search results appear within 2 seconds for 500 users at once", not "use Redis". Name a technology only when it is already fixed, and then list it as a constraint too.

**Business requirements (7).** When a BRD exists, carry its requirement IDs over unchanged with a short wording of each, and name the features that deliver it. The BRD stays the authority, so do not alter a rule here. Every Must requirement in the BRD needs a feature or a line in Out of Scope; a gap is a finding to report. Without a BRD, number them BR-01 onwards yourself.

**Success metrics (2).** Each can be counted from real records. Use the BRD's metrics when it has them.

**Wording.** Plain, short sentences in the present tense, active voice. One name per term throughout. Amounts carry their currency and thousands separators (EGP 4,000). Dates are `YYYY-MM-DD`.

**Layout.** Keep the formatting simple so the file reads well in any markdown viewer: sections are H2, features and stories are H3, nothing goes deeper, and there is no contents list. Date and version appear in the header table, in section 1 and in the version history: keep the three the same.

### 3. Handle what the input does not say

Never invent a number, limit, name, contact, date or message, because an invented rule in a PRD gets built.

- **A rule or value not decided.** Write what is known, put "to be decided" where the value is missing, and add a row to Open questions with your recommended answer, who decides and what it affects.
- **Something taken as true.** Put it in Assumptions.
- **A fact only the user knows**, such as a contact. Write "To be confirmed" and list it in your report.

### 4. Check the result

Confirm that all 11 sections are in order, no `<` placeholder is left, IDs run without gaps or repeats, every feature has an epic, every story points to a feature that exists, every Must and Should feature has a story, and every feature traces to a business requirement or is marked Inferred.

### 5. Report

Tell the user where the file is, the number of features by priority, the open questions with your recommended answers, the features you inferred, any BRD requirement no feature covers, and the facts to be confirmed.

## Versions and revisions

A new PRD starts at 0.1, Draft. Drafts go up by 0.1; the approved version is 1.0. Set In Review or Approved only when the user says so.

A change to an Approved PRD makes a new version that is **Draft** again, whatever the size of the change: 1.0 Approved becomes 1.1 Draft, and 1.1 turns Approved when the user says it is. Nobody has signed off the new text yet.

To revise, copy the current file to its new version's name, edit the copy, and move the old file into an `archive/` folder beside it, so that the folder holds one current PRD. If the archive already has a file of that name, stop and ask: never overwrite one. Add a version history row naming the IDs that changed, then repeat the check in step 4. Keep IDs stable and never reuse one: a dropped feature stays with priority Won't and the reason. When an open question is settled, update the feature and remove the question. If a backlog sheet, a sprint document or wireframes were built from the earlier version, tell the user which changed features affect them.
