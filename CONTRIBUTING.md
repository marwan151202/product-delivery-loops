# Contributing

Thanks for helping make `product-delivery` better. Issues and pull requests are welcome.

## Reporting a problem

Open a [bug report](https://github.com/marwan151202/product-delivery-loops/issues/new?template=bug_report.yml). The most useful reports include:

- the command, for `/deliver-epic` the phase the run was in (1 to 9), and what it did instead of what you expected;
- your Claude Code version (`claude --version`) and your `mattpocock-skills` version;
- your issue tracker (local markdown, GitHub, GitLab) and your git host;
- the relevant part of the report or the document, with anything private removed.

## Proposing a change

Open a [feature request](https://github.com/marwan151202/product-delivery-loops/issues/new?template=feature_request.yml) first for anything larger than a fix, so the approach can be agreed before you spend time on it. Check [docs/design-decisions.md](docs/design-decisions.md): a change that reverses one of those decisions needs a strong reason.

## How the plugin is laid out

Everything the plugin ships is in `plugins/product-delivery/`. Its `skills/` folder holds:

- `to-brd/`, `to-prd/`, `to-backlog-sheet/` and `to-sprint/`: the document skills. Each is one `SKILL.md`, with its template under `assets/`.
- `deliver-epic/` and `deliver-requirements/`: the loops. `SKILL.md` is the orchestrator: Setup, the phase table, vocabulary and the rules for the whole run. `phases/` has one file per phase, each ending in a checkable **Done when** line. `briefs/` (and `review-loop.md`) hold the subagents and the loop between them, and the report template is the shape of the final report.

Around it:

- `src/backlog-sheet/`: the source and the tests of the Excel script. `npm run build` bundles it into `to-backlog-sheet/scripts/`. Never edit the bundle.
- `plugins/product-delivery/evals/`: the eval suite. Each case has a `prompt.md`, `graders/`, and a `fixture.sh` that builds the test repo it runs in.
- `scripts/`: the link and version checks that CI runs, and the eval runner.
- `.github/workflows/`: `validate.yml` on every push and pull request, `evals.yml` by hand and on release tags, `release.yml` to tag and release each new version from `main`.

## Rules for changes

- **The loops are orchestration only.** Matt Pocock's skills are read from the user's installed copy at run time. Do not copy their text into this plugin; point to them and state only how this run differs.
- **The document skills stay generic.** No company, product, logo or folder of one team. A format one team needs goes in a skill of its own, named in the add-on.
- **The document skills and `deliver-requirements` move together.** The loop's writer and reviewer follow the formats of the four skills, so check both when an ID scheme, a column, a folder or a version rule changes.
- **Keep files short and checkable.** Each instruction should be something an agent can follow without guessing. Prefer a concrete command or a **Done when** condition over advice.
- **Safety rules do not move.** Never merge, never force-push, never push to the default branch, never skip hooks, never deploy.
- **Validate before you open a pull request:**

  ```
  claude plugin validate . --strict
  claude plugin validate plugins/product-delivery --strict
  node scripts/check-links.mjs
  node scripts/check-version.mjs
  ```

- **Run the evals for a change to the skill.** They run Claude, so they cost usage. The fixtures are bash scripts, which `--scaffold` runs on your machine. Most cases use the Bash tool, which evals run only inside a sandbox: that means macOS, or Linux with `bubblewrap` and `socat` installed. On Windows, use WSL or start the Evals workflow on GitHub.

  ```
  node scripts/eval.mjs --scaffold --allow-tools Write Edit --case "brd-*" --runs 1
  ```

  `scripts/eval.mjs` runs `claude plugin eval` on a copy of the plugin with no dependencies, because an eval session does not install them. The `brd-`, `prd-` and `sprint-` cases need no Bash, so they also run on Windows. [The Evals workflow](.github/workflows/evals.yml) has the full list of tools for the others.

  A behaviour you change or add deserves a case: a test repo in `fixture.sh`, the command in `prompt.md`, and graders that check the reply (`llm`, `regex`) and the commands run (`tool_used`).
- **Test a change to the Excel script:** `npm ci`, `npm run build` and `npm test` in `src/backlog-sheet`, and commit the new bundle. CI fails when the bundle and its source disagree.
- **Bump the version** in `plugins/product-delivery/.claude-plugin/plugin.json` and in the **Versions** line of both loops' `SKILL.md` for any change users should receive, and add an entry to [CHANGELOG.md](CHANGELOG.md). Installed copies only update when the version changes. `scripts/check-version.mjs` fails when they disagree. Once the change is on `main`, the Release workflow tags the version and publishes its changelog section.
- **When `mattpocock-skills` changes,** run the evals against the new version, then update the tested version in the **Versions** line of both loops' `SKILL.md`, in Setup's major-version check, and in the README's prerequisites.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
