# Phase 2: Branch

Put the run on the epic branch.

## Steps

1. **Fetch and find the default branch.** `git fetch origin`, then `git symbolic-ref --short refs/remotes/origin/HEAD`. If that ref is unset, `git remote set-head origin --auto` sets it.
2. **Name the epic.**
   - Existing epic: the epic name is the epic folder's name. For a spec issue, it is the name in the branch which that issue's report comment records, or a new name built as below when no run has commented yet.
   - New epic: `epic-<n>-<slug>`. `n` is one more than the highest number in use, counting the epic folders under the tracker's root and the `feature/epic-<n>-*` branches, local and remote. `slug` is the epic's name in two to four kebab-case words. Where the add-on or the existing folders show another naming pattern, that pattern wins.
3. **Get onto `feature/<epic name>`.**
   - The branch exists, here or on `origin`: `git switch feature/<epic name>`, then `git merge origin/feature/<epic name>` when `origin` has a copy. That is a fast-forward, or a merge commit when both sides have moved. The branch keeps its base.
   - The branch is new:
     1. An epic folder that already exists has to survive the move, so check it first. `git log --oneline origin/<default>..HEAD -- <epic folder>` lists the commits that hold the folder on the current branch only, which a branch cut from the default branch would leave behind. If it lists any, create nothing: tell the user to get the current branch merged into the default branch, or to create `feature/<epic name>` from it themselves, and stop.
     2. `git switch -c feature/<epic name> --no-track origin/<default>`. `--no-track` keeps the default branch from becoming this branch's upstream.

   A switch or a merge that git refuses (local changes in the way, a conflict) ends the run: `git merge --abort` puts back a merge that stopped half way, then tell the user what git said, and stop.

## Done when

`git branch --show-current` prints `feature/<epic name>`, the branch holds every commit of its copy on `origin`, and for an existing epic the spec is readable from this branch.
