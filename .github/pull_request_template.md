## What and why

<!-- What does this change, and which problem does it solve? Link the issue. -->

## Skills touched

<!-- e.g. to-prd, or deliver-epic's phases/5-implement.md -->

## Checklist

- [ ] `claude plugin validate . --strict` and `claude plugin validate plugins/product-delivery --strict` pass
- [ ] `node scripts/check-links.mjs` and `node scripts/check-version.mjs` pass
- [ ] `npm run build` and `npm test` ran in `src/backlog-sheet`, for a change to the sheet script
- [ ] The evals of each skill you changed pass (see CONTRIBUTING.md)
- [ ] No text copied from Matt Pocock's skills; they are referenced, not duplicated
- [ ] Safety rules unchanged (no merge, no force-push, no push to the default branch, no skipped hooks, no deploy)
- [ ] Version bumped in `plugin.json` and `SKILL.md`, and `CHANGELOG.md` updated, if users should receive this
