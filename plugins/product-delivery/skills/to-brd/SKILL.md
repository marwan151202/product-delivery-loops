---
name: to-brd
description: "Turn any input (an idea, meeting notes, a proposal, a process description, an old spec) into a Business Requirements Document in markdown, in 9 fixed sections, or revise one."
argument-hint: "<input text or files> | revise <BRD> <what changed>"
disable-model-invocation: true
---

# to-brd

Produce one file: the BRD as markdown. Do not build a PDF or any other format.

A BRD says what the business needs and why, in terms the business can approve. A sponsor reads it to decide on funding, business owners to check their rules, and the development team to build from it. Each must be able to read a requirement and know exactly what was agreed, without asking the author.

## Workflow

### 1. Read the input

Read everything the user points at, including spreadsheets, decks and older versions. Find: the project name, how things work today, who is involved, what must be delivered, the rules and numbers already set, the dates, and what is still undecided.

The **product's root** is the working directory, or the product's own folder when the working directory holds several products (ask which one when it is not clear). Look there for what already exists: glob for `**/*BRD*.md`, leaving out `archive` folders and `node_modules`. If the product has a BRD, this is a revision: go to "Revising a BRD".

Take the author and the approver from the input or the product's other documents. Ask once, in one message, only for the ones you cannot find.

Everything else that is missing is handled inside the document (step 3).

### 2. Write the BRD

Copy `assets/brd-template.md` and fill it in. Name the file `<Project name> - BRD - V<number>.md` (for example `Shop - BRD - V0.1.md`) and save it in `requirements/BRD/` under the product's root. When the product keeps its requirement documents somewhere else, or the user names a place, save it there.

Keep the header and all 9 sections, in this order and with these titles. Do not add sections: readers and other skills find things by section number.

| Section | What it holds |
|---|---|
| Header | Project Name, Version, Date, Author, Approver, Status (Draft, In Review or Approved). There is no version history table: the header shows the current version only. |
| 1. Executive Summary | Three bullets: Problem / Opportunity, Proposed Outcome, Success Metrics (1 to 3 KPIs with target dates). |
| 2. Business Objectives & Drivers | Measurable objectives, then the drivers that explain why now. |
| 3. Stakeholders & RACI | Stakeholder or group, role, interest or responsibility, approval needed. |
| 4. Project Scope | In Scope and Out of Scope. |
| 5. Current State (As-Is) vs. Target State (To-Be) | How it works today, and the workflow after launch. |
| 6. Requirements | 6.1 Functional Requirements (table) and 6.2 Non-Functional Requirements (Performance & Scale, Security & Compliance, Availability & Support). |
| 7. Assumptions, Constraints & Dependencies | Three lists under bold labels. |
| 8. Risks & Mitigations | Risk, likelihood, impact, mitigation and its owner. |
| 9. Timeline & Milestones | Dated milestones: BRD sign-off, design / FRD freeze, UAT complete and launch, plus any the input gives. |

How to write each part well:

**Functional requirements (6.1).** People build from this section, so most of the effort goes here.

- One requirement per row, saying who does what and what results. A row with two rules gets half-built; split it.
- IDs run BR-01, BR-02 and so on through the whole section. Order them as a user meets them. When there are more than about 12, split the table by capability under a bold label, repeating the header row and continuing the numbering.
- State the number, the limit, the status name and the exact wording of any message. "The OTP is valid for 5 minutes and works once" can be tested; "expires after a short time" cannot. Say whether a limit is inclusive.
- **Priority** is Must, Should, Could or Won't. Must means the launch cannot happen without it; do not mark everything Must.
- **Owner** is the person or team accountable for the requirement. When another party or system must deliver it, name that party.
- **Acceptance criteria** give a check with a pass or fail result: the action, then the expected result. Do not restate the requirement.
- When a requirement is a calculation, put the equation and one worked example under the table, and run the numbers rather than checking by eye.
- Stay at the business level: what must be true, not the architecture, database or API design.

**Success metrics and objectives (1 and 2).** A KPI can be counted from real records. Give today's value and the target with its date. Section 1 carries the headline KPIs; section 2 does not contradict or repeat them at length.

**RACI (3).** Roles are Approver (Accountable), Owner (Responsible), Consulted or Informed. Exactly one party gives the final sign-off, and it is the Approver named in the header.

**Scope (4).** Out of Scope lists what a reasonable reader might expect and will not get, with who owns it instead. Be generous with it.

**As-Is and To-Be (5).** Back each As-Is problem with evidence: the figure, the period and its source. Every To-Be step needs a requirement in section 6 behind it.

**Risks (8).** Likelihood and impact are High, Medium or Low. Each mitigation names an owner, and the requirement that delivers it where there is one (BR-07).

**Wording.** Plain, short sentences in the present tense, active voice. One name per business term, defined where it first appears. Amounts carry their currency and thousands separators (EGP 4,000). Dates are `YYYY-MM-DD`. Refer to sections as `§6.1` and to requirements by ID.

Keep the formatting simple so the file reads well in any markdown viewer: main sections are H2 headings, nothing goes deeper than H3, and there is no contents list.

### 3. Handle what the input does not say

Never invent a number, limit, name, date or message: an invented rule in an approved BRD gets built.

- **A rule or value not decided yet.** Write what is known, put "to be decided" where the value is missing, and add a line to Dependencies (§7): `Decision needed: <question> (<who decides>; affects BR-nn)`.
- **Something taken as true but not proven.** Put it in Assumptions.
- **A fact only the user knows**, such as a name or a milestone date. Write "To be confirmed" and list it in your report.

A requirement you inferred because the workflow cannot work without it is fine; say in your report which ones you added.

When done, confirm no `<` placeholder from the template is left in the file.

### 4. Check the result

Re-read the file. Check that the header and all 9 sections are there in order, requirement IDs run without gaps or repeats, every table row has the same number of cells as its header, and every cross-reference points to something that exists.

### 5. Report

Tell the user where the file is, how many requirements there are by priority, the decisions still needed, the requirements you inferred, and the facts to be confirmed.

## Versions and status

A new BRD starts at v0.1, Draft. Drafts go up by 0.1; the version the sponsor approves is v1.0, Approved, and later changes are v1.1 and so on. Set In Review or Approved only when the user says so.

A change to an Approved BRD makes a new version that is **Draft** again, whatever the size of the change: v1.0 Approved becomes v1.1 Draft, and v1.1 turns Approved when the user says it is. Nobody has signed off the new text yet.

## Revising a BRD

Copy the current file to its new version's name, edit the copy, and move the old file into an `archive/` folder beside it, because earlier versions are referred to later. The folder then holds one current BRD. If the archive already has a file of that name, stop and ask: never overwrite one. Do not add a version history or change table to the document: name the sections and requirement IDs that changed in your report to the user. Keep requirement IDs stable and never reuse one: a dropped requirement keeps its row with priority Won't and the reason. When a decision is settled, update the requirement and remove its "Decision needed" line. Then repeat the check in step 4.

A BRD with a different structure keeps it when revised, because other documents cite its section numbers. Move it to this structure only when the user asks.

## Converting an existing BRD

To bring a BRD written elsewhere into markdown, keep its content and section numbers, leave out its version notes, and replace its cover page and contents list with the header table. Do not rewrite requirements during a conversion unless the user asks.
