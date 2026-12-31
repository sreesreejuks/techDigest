# Daily publishing runbook

[Home](../README.md)

## Scheduled publication

At 08:00 IST, the existing Technology & Security Briefing task researches the previous 24 hours. Use the date in Asia/Kolkata, the daily template, primary-source URLs and plain Markdown. Use an ISO date in the H1. From current master create `feature/digest-YYYY-MM-DD`; add the dated edition and modify only `latest.md` and `technology-security/README.md`. Preserve prior editions and index entries. Open a PR into master. Never write directly to master or main. Do not merge or approve the PR.

Before creating anything, check whether the date already exists on master or whether the same branch/PR exists; report the existing link rather than duplicating or overwriting it. A partial branch that cannot be verified requires manual review. If the connector is not available or a write fails, deliver the full Markdown in chat and state exactly which stage failed. Never report a PR without a returned URL.

## Validation

GitHub Actions runs the dependency-free validator on PRs into master. It checks Markdown source links and local anchor syntax/targets, archive date/path consistency, required metadata and source register, latest/index consistency and size. A daily branch must change exactly three paths: one new dated edition, latest.md and the technology archive index. Existing editions, workflow files, scripts and other files are forbidden in daily PRs. Run locally with `node --test scripts/validate.test.mjs` and `node scripts/validate.mjs --check`. It cannot verify the truth, freshness or availability of every external source, detect every secret, or parse all Markdown dialects; editorial verification remains necessary.

## Controlled auto-merge (not enabled)

1. Review and merge the initial validation workflow PR. Confirm it runs successfully on the first unattended daily PR.
2. Configure GitHub Settings: protect master with a pull-request requirement, required `validate` status check, no force pushes/deletions, and no bypass for the publishing identity. Consider requiring branches up to date.
3. Enable repository auto-merge. Keep all non-daily and exceptional PRs subject to manual review. Do not use a blanket auto-merge workflow or relax protection.
4. Only after confirming the actual scheduled connector can open valid PRs, authorize the scheduled task to request native auto-merge for the exact allowed daily PR scope, only after checking the base, branch, changed paths and required check status. If required reviews remain configured for these PRs, auto-merge still waits for them. GitHub plan/ruleset capabilities must be confirmed before changing settings.
5. Fail closed on a missing check, validation failure, connector error, duplicate date, unexpected files, race, or policy change. Notify with the PR and status. Never bypass required checks or use direct commits.

This phase does not enable auto-merge or change branch protection. Do not treat a successful interactive connector call as proof of unattended execution.
