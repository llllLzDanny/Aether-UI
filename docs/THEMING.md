# Aether UI · 主题与模式配置指南（Theming Guide）

> **2.0 起：每个产物只内置一个主题。** `dist/iris/` 与 `dist/amber/` 是两套自包含产物，结构、动效、组件完全一致，只有颜色不同。
> 加载 Iris 产物时请求 `amber` 会回退到 `iris`（反之亦然），不会出现半套配色。Console 固定使用 Iris，不提供运行时主题切换。
> 自定义主题仍可通过 `registerTheme()` 在任一产物内注册，用于品牌色微调。

Aether UI 的核心约束非常纯粹：**不同主题仅改变颜色 Token**，绝不改动组件外形、布局结构与动效物理。

---

## 1. 初始化配置：`theme` 与 `mode`

```js
import { createAetherConsole } from 'aether-ui/dist';

const ui = createAetherConsole({
  // 主题色板：默认 'iris'（鸢尾蓝粉），可选 'amber'（琥珀暖金）
  theme: 'iris',

  // 外观模式：默认 'light'，可选 'light' | 'dark' | 'system'
  mode: 'light',

  // 监听变更（可用于持久化到 GM_setValue / localStorage）
  onThemeChange(themeDef) {
    console.log('Theme changed:', themeDef.id, themeDef.name);
  },
  onModeChange({ mode, resolved }) {
    console.log('Mode changed:', mode, 'resolved:', resolved);
  }
});
```

### 运行时动态切换

```js
ui.setTheme('amber');    // 切换为琥珀暖金
ui.setTheme('iris');     // 切回鸢尾蓝粉

ui.setMode('dark');      // 强制深色
ui.setMode('light');     // 强制浅色
ui.setMode('system');    // 实时跟随系统深浅色变化
```

---

## 2. 注册自定义主题（30 秒扩展新脚本配色）

当你开发新脚本（例如想要一套「翡翠青绿」或「樱花粉」主题）时，无需修改任何 CSS 文件，只需调用 `registerTheme()` 覆写你关心的色彩变量，其余未填写的变量会自动继承自 `iris` 基准表：

```js
import { registerTheme, createAetherConsole } from 'aether-ui/dist';

registerTheme('emerald', {
  name: 'Aether Emerald',
  label: '翡翠青翠',
  light: {
    '--aether-primary-grad': 'linear-gradient(135deg, #10b981 0%, #14b8a6 56%, #38bdf8 100%)',
    '--aether-primary-grad-hover': 'linear-gradient(135deg, #059669 0%, #0d9488 56%, #0284c7 100%)',
    '--aether-accent': '#059669',
    '--aether-accent-2': '#0d9488',
    '--aether-aura-spectrum': 'conic-gradient(from 0deg, #34d399 0deg, #2dd4bf 110deg, #38bdf8 220deg, #34d399 360deg)'
  },
  dark: {
    '--aether-primary-grad': 'linear-gradient(135deg, #10b981 0%, #2dd4bf 56%, #38bdf8 100%)',
    '--aether-primary-grad-hover': 'linear-gradient(135deg, #34d399 0%, #5eead4 56%, #7dd3fc 100%)',
    '--aether-accent': '#34d399',
    '--aether-accent-2': '#2dd4bf',
    '--aether-aura-spectrum': 'conic-gradient(from 0deg, #34d399 0deg, #2dd4bf 110deg, #38bdf8 220deg, #34d399 360deg)'
  }
});

createAetherConsole({ theme: 'emerald', mode: 'system' });
```

---

## 3. 核心 CSS Token 清单

所有样式均通过以下语义化 Token 驱动：

| 分组 | Token 变量 |
| :--- | :--- |
| **背景材质** | `--aether-shell-bg`, `--aether-island-bg`, `--aether-stage-bg`, `--aether-card-bg`, `--aether-card-elevated`, `--aether-input-bg`, `--aether-rail-flyout-bg` |
| **文字与线条** | `--aether-text`, `--aether-muted`, `--aether-muted-2`, `--aether-hairline`, `--aether-line` |
| **品牌与主操作** | `--aether-primary-grad`, `--aether-primary-grad-hover`, `--aether-primary-shadow`, `--aether-accent`, `--aether-accent-2`, `--aether-accent-soft`, `--aether-accent-glow` |
| **AI 思考灵光** | `--aether-aura-spectrum`, `--aether-aura-glow`, `--aether-ring-stop-1`, `--aether-ring-stop-2`, `--aether-ring-stop-3` |
| **日志终端** | `--aether-log-bg`, `--aether-log-text` |

### 品牌名称跟随主题

设置 `brand: { followTheme: true }` 可使 Logo 旁的名称随当前主题切换（例如 Aether Iris / Aether Amber）。默认保留应用自定义品牌名称。
