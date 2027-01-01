# ai-ui-kit 文档

设计优先的 AI 界面组件库：液态玻璃表面、呼吸式 hover 动效、零依赖 CSS + 原生 JS。
在线演示：https://gmingxin.github.io/ai-ui-kit/

## 组件索引（12）

| 组件 | 用途 | 实现 |
|---|---|---|
| GlassCard | 液态玻璃表面：背景模糊、高光边缘、内发光 | CSS |
| BreathButton | Unslop 呼吸按钮：150ms hover、无缩放无弹跳 | CSS |
| GlassDock | 悬浮玻璃工具栏，磁吸式 hover | CSS |
| ShimmerText | 克制的 AI「思考中」微光，尊重 reduced-motion | CSS |
| PromptBox | AI 输入框外壳，`:focus-within` 焦点环、零布局抖动 | CSS |
| TokenChip | 模型/上下文/费用元信息芯片，等宽数字 | CSS |
| GlassPopover | 原生 `<details>` 零 JS 弹出层 | CSS |
| GlassTabBar | 悬浮液态玻璃底栏：透镜跟手、速度拉伸、图标放大 | `src/glass-tabbar.js` |
| StreamingText | LLM 流式输出 blur→sharp 显现，读屏只播报终稿 | `src/streaming-text.js` |
| GlassDialog | 原生 `<dialog>` 液态玻璃模态框，焦点回还 | `src/glass-dialog.js` |
| GlassSelect | 原生 `<select>` 模型选择器，药丸宽度呼吸贴合 | `src/glass-select.js` |
| TokenTicker | 实时 token+费用计数，等宽数字、诚实亚分格式 | `src/token-ticker.js` |

## 用法

复制 `src/ai-ui-kit.css` 即可，无构建步骤；JS 组件按需引入对应 `src/*.js`。
每个组件的完整参数与示例见演示站对应区块与 README Quick start。

## 设计原则

- 呼吸式动效：`cubic-bezier(0.22,1,0.36,1)`，hover 120–180ms，无 pulse/bounce/hover-scale
- 原生语义优先：`<dialog>`、`<select>`、`<details>` 不重造，键盘与移动端行为保持原生
- 无障碍：`prefers-reduced-motion` 即时完成；读屏只播报最终结果
- 诚实数字：亚分费用显示 `< $0.01`，不伪造精度

## 测试

```bash
node --test test/*.test.mjs   # 13/13
```

CI：GitHub Actions（`.github/workflows/ci.yml`），push/PR 自动跑。
