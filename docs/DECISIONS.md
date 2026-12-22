# Decisions

A short log of the main design and content decisions, with the commit where each one landed.
Newest first. The git history has the full diffs.

| Date | Decision | Commit |
|------|----------|--------|
| 2026-12-22 | Added a `.gitignore` (dependencies, build output, env files) and a `typecheck` script. Fixed invalid list markup in the courses list, memoized the About statement input, and translated the remaining English-only labels (menu, email, "opens in a new tab"). | this commit |
| 2026-12-20 | Tried an interactive courses section with an expandable detail drawer. **Reverted** after review: the page looked worse than the plain list. The plain list stays. | `42d2e19`, reverted in `ed29db1` |
| 2026-12-19 | Added the F1 Stats API as the first API project. Its preview is a JSON response mockup instead of a screenshot of a live app. | `c43a741` |
| 2026-12-17 | Removed the "Currently working on" list from the About section. | `592e4b9` |
| 2026-12-14 | Reworded the intro and project copy around web app development with Python, to match the goal of an Ausbildung in application development. | `4c61cc5`, `23854cf` |
| 2026-12-13 | Redesigned the page: light editorial base, dark Projects and Contact sections, a statement that fills in while scrolling, and a large wordmark in the footer. | `d1bdf93` |

## Standing choices

- **No tracking and no external requests at runtime.** Fonts are self-hosted, and the portrait and
  résumé are served from the same site.
- **Content lives in one file** (`src/data/content.ts`), with every text in English and German.
  Components do not hard-code copy.
- **Respect for motion and keyboard use.** Animations turn off under `prefers-reduced-motion`, and
  every interactive element has a visible focus state.
