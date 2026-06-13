---
name: Test infrastructure
description: How automated tests are set up and run in this pnpm monorepo, plus the root-devDep install gotcha.
---

# Test infrastructure

- Test runner is **vitest**, installed as a **root devDependency**. Run all tests with `pnpm test` (`vitest run`) or `pnpm test:watch`.
- Config: `vitest.config.ts` at repo root. Test glob: `lib/**/src/**/*.test.ts` and `artifacts/**/src/**/*.test.ts`. Co-locate tests next to source.
- Composite libs (e.g. `lib/premium`, `emitDeclarationOnly`) include `*.test.ts` in their `tsc --build`, so tests are type-checked by `pnpm run typecheck` AND run by vitest. Importing vitest in a composite lib is fine (skipLibCheck on).

## Gotcha: installing a root devDependency
**The `installLanguagePackages` package tool refuses to add to the workspace root** — it fails with `ERR_PNPM_ADDING_TO_ROOT` because it doesn't pass `-w`.
**How to apply:** to add repo-level tooling (vitest, prettier, eslint, etc.), edit the root `package.json` `devDependencies` by hand, then run `pnpm install -w` from the project root. Do not use `pnpm add --no-frozen-lockfile`.
**Why:** keeps repo-level tools at the root per workspace convention; the install tool only targets individual packages.
