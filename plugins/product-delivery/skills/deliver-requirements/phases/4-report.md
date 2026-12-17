# Phase 4: Report

Show the user every change the run made: in the report file, and in a short summary in the terminal.

## Steps

1. **Make the diffs**, with no reading: for each request and each document it changed, run `git diff --no-index --no-color "<run temp>/R<n>-before/<file>" "<the state after R<n>>"`, where the state after a request is the next request's snapshot, or the live file after the last request. `git diff --no-index` exits with 1 when the files differ: that is not an error. It works outside a git repository. For an Excel backlog, diff the text files, not the `.xlsx`: `R<n>-before/<file>.txt` against `R<n>-after/<file>.txt`, and for the whole run the base copy's text (write it with the sheet script) against the live file's. Add each diff to the request's section of the report, in a `diff` code block. Then add the **whole-run diff** of each document, from its base copy to the live file, to the **All changes** section. Write the diffs into the file with shell redirection (`>>`), so that their text never passes through your context.
2. **Fill every other section** of the template from the records of phases 1 to 3. A section with nothing to report says "None".
3. **Check it.** `grep` the report for the template's `<` placeholders, and for anything that looks like a secret (a password, a token, a connection string with a password). Fill each placeholder, and remove each secret, naming its source by path only.
4. **Print the summary** in the terminal as the last message of the run: the report's path, the header lines, one line per request (its ending, and the IDs added, changed and removed), the documents with their old and new versions, what is still open, and the queries left for the user to run. Do not print the diffs: they are in the report.

## Done when

Every section of the template is filled, the versions included; every request has its diffs and the run has its whole-run diffs; no placeholder and no secret is left in the report; and the summary is printed.
