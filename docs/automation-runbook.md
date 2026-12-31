# Daily publishing runbook

[Home](../README.md)

## Scheduled publication

At 08:00 IST, the existing Technology & Security Briefing task researches the previous 24 hours. Use the date in Asia/Kolkata, the daily template, primary-source URLs and plain Markdown. Use an ISO date in the H1. From current master create `feature/digest-YYYY-MM-DD`; add the dated edition and modify only `latest.md` and `technology-security/README.md`. Preserve prior editions and index entries. Open a PR into master. Never write directly to master or main. The scheduled task may merge its own content-only PR after verifying successful validation and exact scope; do not approve PRs.

Before creating anything, check whether the date already exists on master or whether the same branch/PR exists; report the existing link rather than duplicating or overwriting it. A partial branch that cannot be verified requires manual review. If the connector is not available or a write fails, deliver the full Markdown in chat and state exactly which stage failed. Never report a PR without a returned URL.

## Validation

GitHub Actions runs the dependency-free validator on PRs into master. It checks Markdown source links and local anchor syntax/targets, archive date/path consistency, required metadata and source register, latest/index consistency and size. A daily branch must change exactly three paths: one new dated edition, latest.md and the technology archive index. Existing editions, workflow files, scripts and other files are forbidden in daily PRs. Run locally with `node --test scripts/validate.test.mjs` and `node scripts/validate.mjs --check`. It cannot verify the truth, freshness or availability of every external source, detect every secret, or parse all Markdown dialects; editorial verification remains necessary.

## Controlled automatic merging

The daily technology task and the weekly Humanity in Progress task may automatically merge their own exact-scope PR after real successful validation for the current head SHA. The weekly branch is `feature/humanity-YYYY-MM-DD`; exactly one new dated edition and its archive README may change. The root latest.md always refers to technology news.

Check the same-repository branch, master target, exact changed paths and statuses, unchanged current base, latest successful Digest validation run for the exact head and PR, and mergeable state. Merge via the GitHub API using the expected head SHA; verify the merge and published content. Never directly commit to master or bypass checks. Fail closed on missing or failing checks, unexpected paths, duplicate dates, race or connector error. Report a failed or pending publication with the full briefing in chat.

Native auto-merge and branch protection are not configured by this procedure. Infrastructure, scripts, workflow changes and exceptional PRs are not eligible for scheduled automatic merging. Actual unattended GitHub access must be verified from scheduled results.
