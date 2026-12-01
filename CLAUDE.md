# CLAUDE.md

Personal site and CV. React 19, TypeScript, styled-components, Vite, Vitest. The rules follow `budget-tracker`'s
`docs/coding-rules/frontend.md`, which mirrors the company React frontends.

## Commands

```bash
nvm use              # Node 22 (Vite 8 needs 22.12+)
npm install
npm run dev          # http://localhost:5173
npm run check        # type-check, lint, format check, tests and build
npm run lint:fix     # auto-fix lint, including import and JSX prop order
```

A pre-commit hook (husky and lint-staged) lints and formats staged files, then type-checks and runs the tests.

## Layout

```
src/
  main.tsx, App.tsx      root render; App imports the CV once and passes each section its slice
  components/<Name>/     Name.tsx, Name.styles.ts, Name.test.tsx
  content/               cv.ts (all CV text), types.ts, nav.ts
  hooks/                 useTheme
  styles/                tokens.ts, globalStyle.ts, primitives.ts
  test/                  setup.ts
```

## Rules

- Arrow-function components, named exports, `type Props = { … }` destructured in the signature. `type`, never `interface`.
- Imports use aliases (`Components/`, `Content/`, `Hooks/`, `Styles/`, `Test/`); `../` is a lint error. No `index` files.
- Static content is imported once in `App` and passed down as slices; components never import `Content/cv`.
- Styles: `<Name>.styles.ts` imported as `* as S`; colours, spacing, radii and font sizes from `Styles/tokens`;
  reuse `Styles/primitives`; styling-only props are `$`-prefixed; media queries via `WIDE_SCREEN` / `NARROW_SCREEN`.
- Handlers passed to `onX` props are named `handleX`; boolean props start with `is`, `has`, `should` or `can`.
- Braces on every `if`, a blank line before every `return`.
- Tests: `describe(Component.name, …)` and `it('does X when Y')`, query by role and name, `userEvent`, never `fireEvent`.
- Never add a phone number or street address to `src/content/cv.ts`; a test enforces this.
- `package-lock.json` is not committed while it is generated against the private npm proxy.
