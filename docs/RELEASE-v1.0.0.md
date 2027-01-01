# ai-ui-kit v1.0.0 — 首个正式版（草稿，待 boss 在场发布）

**Design-first UI components for AI products — liquid glass, breathing motion, zero dependencies.**

在线演示：https://gmingxin.github.io/ai-ui-kit/

## 亮点

- **12 个组件**：GlassCard、BreathButton、GlassDock、ShimmerText、PromptBox、
  TokenChip、GlassPopover、GlassTabBar、StreamingText、GlassDialog、
  GlassSelect、TokenTicker
- **零依赖**：复制 CSS 即用，JS 组件单文件引入，无构建步骤
- **原生语义**：`<dialog>` / `<select>` / `<details>` 底座，键盘、移动端
  选择器、表单语义全部保持原生
- **呼吸式动效**：液态玻璃 + 克制 hover，`prefers-reduced-motion` 友好
- **AI 场景刚需**：流式输出显现、模型选择器、token/费用实时计数
- **有测试有 CI**：`node --test` 13/13，GitHub Actions 自动跑

## 快速开始

```html
<link rel="stylesheet" href="src/ai-ui-kit.css">
<div class="glass-card">…</div>
<button class="breath-btn">Generate</button>
```

## 发布清单（发布时勾）

- [ ] CI 绿勾确认
- [ ] Tag `v1.0.0`，Release 页粘贴本说明
- [ ] CHANGELOG Unreleased 段改为 v1.0.0 + 日期
- [ ] Topics：liquid-glass、ai-ui、web-components、design-system
