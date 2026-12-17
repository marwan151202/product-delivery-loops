# deliver-requirements add-on

Read at the start of every `/deliver-requirements` run. What it says overrides the plugin's defaults. Paths are relative to the product's root.

## Documents

A pattern matches the live file, never one under an archive folder.

- BRD: `<path or pattern, such as requirements/BRD/<Product> - BRD - V*.md>`
- PRD: `<path or pattern>`
- Backlog: `<path: an Excel sheet built by /to-backlog-sheet, or a markdown file>`
- Sprints: `<path or pattern, such as requirements/Sprints/sprint-*/sprint-*.md>`

## Folders

- Archive: `<the archive folder of each document, such as an archive/ folder beside it>`
- Reports: `<folder for the change reports, such as requirements/changes/>`

## Versions

- <the rule, such as: one minor version per run for each document that changes; the version is in the file name and in the header's Version row; an Excel backlog has none>

## Context sources

- Frontend code: `<folder>`
- Backend code: `<folder>`
- API description: `<Swagger or OpenAPI file, or URL>`
- Test environment: `<URL>` (read only)
- Test database: database `<name>`, reached with `sqlcmd` through the environment variables `SQLCMDSERVER`, `SQLCMDUSER` and `SQLCMDPASSWORD` (never write their values here). Read only.
- Other: `<decision logs, glossary, research, bugs file>`

## Format skills

This plugin's own `to-brd`, `to-prd`, `to-backlog-sheet` and `to-sprint`, unless a line below names another.

- BRD: `<skill name>`
- PRD: `<skill name>`
- Backlog: `<skill name>`
- Sprints: `<skill name>`

## Default models

`Session default` unless a line below names one. The run asks you every time, with these as the recommended choice.

- Writer: `<model>`, effort `<effort>`
- Reviewer: `<model>`, effort `<effort>`

## House rules

- <anything every change must respect, such as: the product owner is the only approver; no dates in plans>
