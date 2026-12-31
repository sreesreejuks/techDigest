# Markdown Explorer v2 compatibility review

[Home](../README.md)

**Reviewed source:** [markdown-explorer-v2](https://github.com/sreesreejuks/markdown-explorer-v2), source files `src/providers/publicGitHub.ts`, `src/utils/markdownLinks.ts`, `src/components/GitHubImportDialog.tsx`, and `README.md` (reviewed 31 December 2026).

## Confirmed by source inspection

- GitHub import accepts a **public** repository root URL (`https://github.com/owner/repo`) and an optional branch/tag/commit; it does not support private repositories.
- The importer reads a pinned repository commit/tree (a snapshot), indexing ordinary `.md` and `.markdown` blobs.
- When available, a root `README.md` is the initial document.
- Relative Markdown links are resolved against imported file paths. Heading anchors such as `#executive-summary` are supported by the viewer.
- External HTTP(S) links open outside the app. Raw HTML and external images are blocked for security.
- Only remote ordinary Markdown files up to 1 MiB per file are imported; hidden paths, Git LFS pointer files, symlinks and non-Markdown files are excluded.
- The importer refuses a truncated GitHub tree or more than 20,000 entries and may encounter unauthenticated GitHub API rate limiting.
- The GitHub import is **read-only** and requires a re-import to observe later repository updates.

## Content decisions for techDigest

- All reader-facing content is plain Markdown, with regular tables and text links.
- Archives and templates include navigable relative `.md` links, and the root README is the landing page.
- No remote image dependency, raw HTML, embedded scripts, custom rendering extensions or extra backend.
- This source review establishes **expected compatibility**, not an end-to-end browser test. After merging the initial PR, open the default branch in the deployed app and verify headings, cross-file links, tables and checklist appearance.

## Manual smoke test

1. In Markdown Explorer, click GitHub and enter `https://github.com/sreesreejuks/techDigest`.
2. For pre-merge testing, enter branch `feature/phase-1-content-foundation`; after merge, use the default branch.
3. Confirm `README.md` renders and the sidebar shows archives.
4. Click [latest.md](../latest.md), then the linked daily edition.
5. Test the daily edition table of contents and the source links.
6. Check navigation back to the archive with `../../README.md`.
7. Re-import after publishing a newer edition and confirm the newest snapshot is visible.
