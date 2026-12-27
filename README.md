# ai-ui-kit

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT">
  <img src="https://img.shields.io/badge/zero--dependencies-CSS%20%2B%20vanilla%20JS-2ea44f" alt="zero dependencies">
</p>

**Design-first UI components for AI products — liquid glass surfaces, breathing hover motion, and interfaces that don't look AI-generated.**

Built by [Mingxin Guo](https://github.com/Gmingxin), engineer building AI tools & design-first interfaces. Distilled from shipping real AI products and studying the best interface craft on the web.

**Live playground:** open [`index.html`](index.html) — every component on that page is the real CSS, no build step. (Also ready for GitHub Pages: Settings → Pages → deploy from `main`, root.)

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
- [ ] Glass select / dialog
- [ ] Streaming text reveal

## License

MIT
