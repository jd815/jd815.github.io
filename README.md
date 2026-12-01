# jd815.github.io

Personal site and CV for Jakub Davison, a software engineer working in TypeScript, Node.js, Kafka and React.

Live: https://jd815.github.io

## Stack

- React 19, TypeScript (strict, `noUncheckedIndexedAccess`) and styled-components, built with Vite
- Vitest and Testing Library for tests, ESLint and Prettier for code quality, husky and lint-staged before each commit
- GitHub Actions for CI, then deploy to GitHub Pages from `main`

## Design choices

- **Content is data.** All CV text lives in typed objects in `src/content/cv.ts`, so changing the CV never touches components.
- **Accessible by default.** Semantic landmarks, a skip link, visible focus styles, skill levels announced to screen readers, and reduced-motion support.
- **Light, dark and print.** The theme follows the system and can be toggled (saved in `localStorage`, set before first paint to avoid a flash). A print stylesheet makes the page usable as a CV.
- **Small.** No UI library, web fonts or trackers. The page is about 85 kB gzipped.
- **Privacy test.** A unit test fails if a phone number or street address is added to the content.

## Code conventions

The code follows the same frontend rules as my `budget-tracker` project, which mirror the conventions of the company React frontends. `CLAUDE.md` has the short version.

## Scripts

| Command          | What it does                                |
| ---------------- | ------------------------------------------- |
| `npm run dev`    | Start the dev server                        |
| `npm test`       | Run the tests once                          |
| `npm run check`  | Lint, typecheck, test and build, as CI does |
| `npm run format` | Format with Prettier                        |

## History

The previous site (a restaurant page) is kept under the git tag `archive/burger-atelier`.
