# Change report: CR-<NNN> <title>

- **Date:** <YYYY-MM-DD>
- **Requests:** <n>: <n> clean, <n> not clean after five reviews, <n> blocked
- **Documents changed:** <document: old version → new version, live path>; <document: unchanged>
- **Status changes:** <document: Approved → Draft, or "None">
- **Base copies:** <archive paths>
- **Writer:** <model> at <effort> effort (<"session default" when so; "self-reported" when only the model's own answer names it>)
- **Reviewer:** <model> at <effort> effort (<as above>)
- **Versions:** product-delivery <version>, mattpocock-skills <version>, Claude Code <version>
- **Committed:** Nothing. The changes are in the working tree for you to read and keep.

## Requests

### R1: <title>

**Request:** <the request as given>

**Answered:**

- <decision>

**Assumed:**

- <decision> (source: <document and section or ID, code file, API path, query, page>)

**Change plan:**

| Document | Adds | Changes | Removes | Sprint |
| --- | --- | --- | --- | --- |
| <document> | <IDs or sections> | <IDs or sections> | <IDs or sections> | <sprint, or "backlog only"> |

**Changes made:**

| Document | Added | Changed | Removed |
| --- | --- | --- | --- |
| <document> | <IDs or sections> | <IDs or sections> | <IDs or sections> |

**Review:** <clean | not clean | writer blocked> after <n> reviews.

- <each finding in one line, and how it closed: fixed, withdrawn, still open>

**Writer's assumptions:** <each choice the writer listed as Assumed, or "None">

**Diffs:**

<one `diff` code block per document, from phase 4>

## Still open

| Request | What is open | What a person must decide or do |
| --- | --- | --- |
| <R<n>> | <finding or blocker> | <decision or action> |

## Check again

<each started task whose story changed: its ID, title and status, and what changed, or "None">

## Queries for you to run

<each read-only query the run could not run itself, with the question it answers, or "None">

## Notes

<anything else: a format skill that could not be found, an instruction found in an input and not followed (quoted), a pause and the user's answer>

## All changes

<one `diff` code block per document, from its base copy to the live file>
