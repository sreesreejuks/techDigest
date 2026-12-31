# Publishing and verification guidelines

[Home](../README.md)

## Scope

Public technical news, security advisories, cloud/platform engineering, AI, open source weekly astrophysics and evidence-led Humanity in Progress. No employer-internal documents, credentials, account identifiers, private infrastructure details or unpublished incident data.

## Editorial standard

1. Record the **briefing date**, **event date**, **source published/updated date**, and **research cutoff** separately.
2. Prefer original vendor advisories, official project status posts, maintainer changelogs, scientific papers and observatory releases. Secondary analysis should be labeled.
3. Attribute each important factual claim with a direct clickable source link. Include a source register.
4. Distinguish verified facts, researcher allegations, speculation, and recommendations. State uncertainty plainly.
5. Explain applicability before suggesting mitigation; a KEV entry is not proof the reader runs an affected version.
6. Deduplicate stories across the same edition. Revisit previous news only when a material status change occurs.
7. Summarize in original language. Avoid lengthy quotations, entire reproduced articles, copyrighted images or embedded third-party scripts.
8. Write with portable Markdown: headings, tables, checklists and relative .md links; no raw HTML, Mermaid dependency, JavaScript or external embedded images.
9. Preserve archives; publish corrections clearly with a dated correction note rather than silently rewriting history.
10. Confirm that no secrets or non-public employer data are included.

## Repository conventions

- Daily security path: `technology-security/YYYY/MM-month/YYYY-MM-DD.md`.
- Example: `technology-security/2026/12-december/2026-12-31.md`.
- Weekly space-science path: `astrophysics/YYYY/MM-month/YYYY-MM-DD.md`.
- Weekly Humanity in Progress path: `humanity-in-progress/YYYY/MM-month/YYYY-MM-DD.md`; update only its archive index and add the new edition.
- Update `latest.md` and the archive index atomically with the new edition in its PR. On master, they point only to merged editions.
- Every archive index links to real files. Avoid links to headings or files that do not exist.
- Use stable, unique, simple heading names so GitHub-compatible anchors work across viewers.

## Change workflow

1. Start from the current protected/default branch and create `feature/digest-YYYY-MM-DD` or `feature/weekly-space-YYYY-MM-DD` or `feature/humanity-YYYY-MM-DD`.
2. Add the edition, update its archive index, and change `latest.md` when appropriate.
3. Review source integrity, Markdown links, dates, duplicate content, scope and accidental secrets.
4. Open a pull request targeting the default branch. Review before merging; the authorized daily and Humanity in Progress tasks may merge their own strictly scoped PRs after successful checks without manual approval.
5. **Never push or commit directly to main/master.** Scheduled content PRs may be created automatically; merge only after applicable review, scope verification and successful validation.
6. After merge, re-open the repository in Markdown Explorer to read the new immutable snapshot.

## Scheduled task boundary

The existing daily ChatGPT task is configured to attempt publication through a content-only PR from 1 January 2027. The first unattended write must be verified by its actual scheduled result and GitHub PR. If access or validation is unavailable, deliver the briefing in chat without claiming publication. The weekly astrophysics task is unchanged. See [automation runbook](automation-runbook.md).
