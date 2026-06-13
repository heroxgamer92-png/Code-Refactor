---
name: i18n translations
description: How the Easy A+ frontend i18n is structured and the parity gotcha when adding Arabic.
---

# i18n architecture (med-stride-hub)

- One `translations.ts` holds the core `{ en, ar }` plus spreads of per-area
  namespace modules (account/access/study/toolset/community) so the file can be
  edited by many hands without collisions. `Translations` type derives from `en`.
- `I18nProvider` persists locale to localStorage, sets `html.lang`/`html.dir`
  (ar => rtl), exposes `t`. Components consume via `useI18n()` -> `t.<ns>.<key>`.

## Gotcha: `ar` is NOT type-enforced against `en`
**Rule:** the type derives only from `en`, so missing `ar` keys do NOT fail
typecheck — they render `undefined`. After editing translations, verify en/ar
key parity manually (bundle to ESM, diff flattened key sets; expect equal counts,
none missing/extra).
**Why:** both locales live in one inferred object; nothing constrains `ar`'s shape.

## Gotcha: union type when modules are filled
**Rule:** once namespace modules carry real `as const` content, `translations[locale]`
becomes `en | ar` and is not assignable to `Translations`; `t` needs an
`as Translations` cast in the provider (mirrors the existing `dir` cast).

## Dead components — do not waste effort translating
Several legacy components (Hero, AboutSection, NavigationCards, CreatorSection,
SearchBar) are imported nowhere; they are not part of the live site. Check imports
before treating any component as in-scope for "whole site" work.
