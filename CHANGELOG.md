# Changelog

## Unreleased

- `TokenTicker` (`src/token-ticker.js`): live token + cost counter for
  streamed AI usage — tabular figures (no layout jitter), eased catch-up
  that never overshoots, sub-cent cost shown as `< $0.01` instead of fake
  precision, screen readers hear only the final total, reduced-motion
  instant. Formatting covered by `test/token-ticker.test.mjs` (13/13).
- Playground: TokenTicker demo; component count now 12. Open Graph meta
  added for link sharing.

- `GlassSelect` (`src/glass-select.js`): liquid-glass model picker on the
  native `<select>` — keyboard type-ahead, mobile OS picker and form
  semantics stay native; the helper sizes the pill to the selected label
  (canvas-measured, clamped, CJK-aware fallback) and the width breathes
  on change. Width logic covered by `test/glass-select.test.mjs`.
- Playground: GlassSelect demo (model picker + result chip);
  component count now 11.

- `GlassDialog` (`src/glass-dialog.js`): liquid-glass modal on the native
  `<dialog>` element — breathing entrance/exit, backdrop-click dismissal
  that ignores drag-out text selections, Esc routed through the animated
  close, focus restored to the opener, reduced-motion instant.
  Backdrop geometry covered by `test/glass-dialog.test.mjs`.
- Playground: GlassDialog demo (open / cancel / delete / Esc / backdrop,
  result chip reports the close value); component count now 10.

- `StreamingText` (`src/streaming-text.js`): LLM token-stream reveal with
  blur-to-sharp chunk settle, trailing caret, CJK-aware chunking, and
  screen-reader announcement of the finished text exactly once.
  Chunking covered by `test/streaming-text.test.mjs` (`node --test test/streaming-text.test.mjs`).
- Playground: StreamingText demo with replay; component count now 9.
- README: live playground link points at the published GitHub Pages site.

## 2026-12-27

- `GlassTabBar`: floating liquid-glass capsule, drag-following lens,
  velocity-driven liquid stretch, icon magnification, reduced-motion aware.

## 2026-12-26

- `PromptBox`, `TokenChip`, `GlassPopover`; OKLCH theme tokens (light/dark);
  live playground (`index.html`), GitHub Pages published.

## 2026-12-25

- Initial release: `GlassCard`, `BreathButton`, `GlassDock`, `ShimmerText`.
