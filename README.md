# ai-ui-kit

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT">
  <img src="https://img.shields.io/badge/zero--dependencies-CSS%20%2B%20vanilla%20JS-2ea44f" alt="zero dependencies">
  <img src="https://github.com/Gmingxin/ai-ui-kit/actions/workflows/ci.yml/badge.svg" alt="CI">
</p>

**Design-first UI components for AI products — liquid glass surfaces, breathing hover motion, and interfaces that don't look AI-generated.**

Built by [Mingxin Guo](https://github.com/Gmingxin), engineer building AI tools & design-first interfaces. Distilled from shipping real AI products and studying the best interface craft on the web.

**Live playground:** https://gmingxin.github.io/ai-ui-kit/ — every component on that page is the real CSS/JS, no build step. Source: [`index.html`](index.html).

## Components

| Component | What it does |
|---|---|
| `GlassCard` | Liquid-glass surface: backdrop blur, specular edge highlight, inner glow |
| `BreathButton` | Unslop-style button: 150ms breathing hover, no scale, no bounce |
| `GlassDock` | Floating glass toolbar with magnetic hover lift |
| `ShimmerText` | Restrained AI "thinking" shimmer, reduced-motion aware |
| `PromptBox` | AI composer shell: glass surface, accent focus ring via `:focus-within`, zero layout shift |
| `TokenChip` | Model / context / cost metadata chip with tabular numbers |
| `GlassPopover` | Zero-JS popover on native `<details>`, breathing open motion, keyboard focus ring |
| `GlassTabBar` | Floating liquid-glass tab bar: lens follows your drag, liquid stretch with velocity, icon magnification (`src/glass-tabbar.js`, zero deps) |
| `StreamingText` | LLM token-stream reveal: blur-to-sharp chunk settle, trailing caret, screen readers hear the finished text once (`src/streaming-text.js`, zero deps) |
| `GlassSelect` | Liquid-glass model picker on native `<select>`: keyboard type-ahead and the mobile OS picker stay native, the pill breathes to hug each label (`src/glass-select.js`, zero deps) |
| `TokenTicker` | Live token + cost counter: tabular figures, breathing catch-up, honest sub-cent formatting, final total announced once (`src/token-ticker.js`, zero deps) |
| `GlassDialog` | Liquid-glass modal on native `<dialog>`: breathing entrance/exit, backdrop-click dismiss that ignores drag-out selections, focus returns to the opener (`src/glass-dialog.js`, zero deps) |

## Quick start

Copy `src/ai-ui-kit.css` into your project — that's it. No build step.

```html
<link rel="stylesheet" href="ai-ui-kit.css">
<div class="glass-card">…</div>
<button class="breath-btn">Generate</button>

<label class="prompt-box">
  <textarea placeholder="Ask anything…"></textarea>
  <span class="prompt-box__bar">
    <span class="token-chip"><span class="dot"></span>model <b>auto</b></span>
    <span class="spacer"></span>
    <button class="breath-btn">Send</button>
  </span>
</label>
```

Streaming output:

```html
<script src="streaming-text.js"></script>
<p id="answer"></p>
<script>
  const stream = StreamingText.create(document.getElementById("answer"));
  stream.push("partial "); stream.push("tokens…"); stream.finish();
</script>
```

Modal dialog:

```html
<dialog class="glass-dialog" id="confirm">
  <h3>Delete this conversation?</h3>
  <p>This cannot be undone.</p>
  <div class="glass-dialog__actions">
    <button class="breath-btn" data-close="cancel">Cancel</button>
    <button class="breath-btn" data-close="delete" autofocus>Delete</button>
  </div>
</dialog>
<script src="glass-dialog.js"></script>
<script>
  const dlg = GlassDialog.attach(document.getElementById("confirm"), {
    onClose: (value) => console.log("closed:", value)
  });
  dlg.open(); // Esc, backdrop click and dlg.close(value) all animate out
</script>
```

Model picker (native `<select>`, glass skin):

```html
<span class="glass-select">
  <select id="model">
    <option value="auto">Auto</option>
    <option value="deep">Deep think · extended reasoning</option>
  </select>
</span>
<script src="glass-select.js"></script>
<script>GlassSelect.attach(document.getElementById("model"));</script>
```

## Theming

Every component reads OKLCH tokens — override them to re-skin the kit, light and dark included:

```css
:root{
  --ai-accent: oklch(72% 0.14 235);   /* focus rings, status dots */
  --glass-bg: oklch(100% 0 0 / .08);  /* glass surface */
  --glass-border: oklch(100% 0 0 / .18);
}
```

## Design principles

- Motion eases like breath: `cubic-bezier(0.22, 1, 0.36, 1)`, hover 120–180ms
- No purple gradients, no glow blobs, no emoji labels — character over decoration
- `prefers-reduced-motion` and `prefers-color-scheme` respected everywhere

## Roadmap

- [x] Glass popover (zero-JS `<details>`)
- [x] Theme tokens (OKLCH, light/dark)
- [x] Live playground (`index.html`)
- [ ] React bindings
- [x] Glass tab bar (floating capsule + drag lens)
- [x] Glass dialog (native `<dialog>`)
- [x] Glass select (native `<select>`)
- [x] Streaming text reveal

## License

MIT
