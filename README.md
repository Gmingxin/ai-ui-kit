# ai-ui-kit

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT">
  <img src="https://img.shields.io/badge/zero--dependencies-CSS%20%2B%20vanilla%20JS-2ea44f" alt="zero dependencies">
</p>

**Design-first UI components for AI products — liquid glass surfaces, breathing hover motion, and interfaces that don't look AI-generated.**

Built by [Mingxin Guo](https://github.com/Gmingxin), engineer building AI tools & design-first interfaces. Distilled from shipping real AI products and studying the best interface craft on the web.

## Components

| Component | What it does |
|---|---|
| `GlassCard` | Liquid-glass surface: backdrop blur, specular edge highlight, inner glow |
| `BreathButton` | Unslop-style button: 150ms breathing hover, no scale, no bounce |
| `GlassDock` | Floating glass toolbar with magnetic hover lift |
| `ShimmerText` | Restrained AI "thinking" shimmer, reduced-motion aware |

## Quick start

Copy `src/ai-ui-kit.css` into your project — that's it. No build step.

```html
<link rel="stylesheet" href="ai-ui-kit.css">
<div class="glass-card">…</div>
<button class="breath-btn">Generate</button>
```

## Design principles

- Motion eases like breath: `cubic-bezier(0.22, 1, 0.36, 1)`, hover 120–180ms
- No purple gradients, no glow blobs, no emoji labels — character over decoration
- `prefers-reduced-motion` respected everywhere

## Roadmap

- [ ] React bindings
- [ ] Glass select / popover / dialog
- [ ] Theme tokens (OKLCH)
- [ ] Live playground

## License

MIT
