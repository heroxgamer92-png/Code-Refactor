---
name: Icon system (no emojis)
description: Easy A⁺ frontend uses gold line-art SVG icons from ToolIcons.tsx; emojis are banned site-wide.
---

# Icon system — no emojis

The med-stride-hub frontend has **zero decorative emojis**. All icons come from
`artifacts/med-stride-hub/src/components/ToolIcons.tsx`, a single library of gold
line-art SVG components (consistent viewBox 0 0 24 24, stroke currentColor,
strokeWidth ~1.6; Play/Pause use fill).

**Rule:** Never reintroduce emoji characters into JSX or i18n strings. When a UI
needs a glyph, add or reuse a component in `ToolIcons.tsx`.

**Why:** A full visual-redesign pass stripped every emoji (UI + i18n en/ar
strings) and replaced them with branded icons. Emojis break the premium
white/cream + gold aesthetic and render inconsistently across platforms.

**Kept on purpose (typographic, NOT emojis):** `✓` (U+2713), arrows `→` `←`.
These are intentional and should be left alone.

**How to apply:** If you strip emojis from i18n module files
(`src/lib/i18n/modules/*.ts`) again, use two perl passes — `s/EMOJI\x{FE0F}? //g`
then `s/ ?EMOJI\x{FE0F}?//g` — to remove the emoji plus exactly one adjacent
space without leaving double spaces. Verify both `en` and `ar` afterward.
