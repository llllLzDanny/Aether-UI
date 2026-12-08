<div align="center">

<br />

<h1>✦ Aether UI</h1>

<p><strong>以太设计系统 · 面向油猴脚本的现代化 AI 操作台 UI 框架</strong></p>

<p>
  <em>Neumorphic Materiality Meets Gemini AI Thinking Aura</em><br />
  拟态化的物质设计语言 × Gemini AI 思考灵光 · Shadow DOM 100% 隔离 · 零运行时依赖
</p>

<p>
  <a href="https://github.com/YOUR_USERNAME/Aether-UI/actions">
    <img src="https://img.shields.io/github/actions/workflow/status/YOUR_USERNAME/Aether-UI/ci.yml?branch=main&style=flat-square&color=4f86f7&label=CI" alt="CI Status" />
  </a>
  <a href="https://github.com/YOUR_USERNAME/Aether-UI/releases">
    <img src="https://img.shields.io/badge/version-1.0.1-7c6cf6?style=flat-square" alt="Version" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-c084fc?style=flat-square" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/dependencies-0-38bdf8?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Shadow%20DOM-Isolated-f472b6?style=flat-square" alt="Shadow DOM Isolated" />
</p>

<p>
  <a href="#-设计语言">设计语言</a> ·
  <a href="#-主题与模式">主题与模式</a> ·
  <a href="#-七大子系统">七大子系统</a> ·
  <a href="#-快速开始">快速开始</a> ·
  <a href="#-api-速览">API 速览</a> ·
  <a href="./examples/playground.html">在线交互台</a>
</p>

<br />

</div>

---

## ✦ 为什么做 Aether UI？

在浏览器里写油猴（Tampermonkey / Violentmonkey）脚本，开发者往往要面对同一个难题：**业务逻辑已经足够优雅，但操作面板却简陋、生硬，甚至被宿主网站的 CSS 污染得面目全非。**

**Aether UI** 是为浏览器注入脚本而生的独立 UI 系统。它完全运行在 **Shadow DOM** 内，零外部运行时依赖，把桌面级质感与现代 AI 产品的呼吸感带入每一个用户脚本：

- **即插即用**：一行 `@require` 即可在油猴脚本中拉起完整的悬浮操作台、灵动岛与 3D 悬浮球。
- **纯粹换色**：不同主题仅改变颜色 Token，圆角、投影纵深、控件结构与弹簧物理完全一致，多脚本开发无缝复用。
- **性能克制**：GPU 合成流光、一次性预采样弹簧关键帧、后台标签页自动暂停装饰动画、拖拽时毛玻璃动态降载。

---

## ✦ 设计语言

> **拟态化的物质设计语言，融合 Gemini 的 AI 思考效果，让你的操作台拥有现代化的 AI 设计。**  
> *Fluid Motion. Spatial Depth. Effortless Interaction.*

| 视觉维度 | 设计诠释 |
| :--- | :--- |
| **拟态化物质质感** | 摒弃生硬的 `1px` 实线边框，以多层环境漫射阴影、底部接触阴影与顶部微弱高光（`inset 0 1px 1px`）雕刻温润的瓷质浮板、内凹输入框、立体按钮与 3D 控件，长时操作轻盈不疲劳。 |
| **Gemini AI 思考灵光** | 当自动化任务或 AI 推理启动时，GPU 合成的旋转圆锥渐变流光（`conic-gradient`）与双极呼吸柔光将在 **灵动岛、3D 悬浮球与思考态卡片** 边缘柔和流转，让脚本拥有现代 AI 产品的生命力。 |
| **零重排悬浮侧栏** | 默认收起为 52px 极简图标轨道，指针轻触即以 `blur(20px) saturate(150%)` 毛玻璃浮层展开，不挤压主内容区，彻底告别布局抖动。 |
| **物理级阻尼微交互** | 内置真实阻尼谐振子求解器（按钮 `260/12` 回弹 `0.94→1`、开关 `200/14` 弹性形变）与水平空间景深切页（入场 `0.68→1`、退场 `1→0.59`），全程 WAAPI 60–120fps 丝滑驱动。 |

更深入的材质参数与动效规范，请阅读 [设计语言深度解读（docs/DESIGN-LANGUAGE.md）](./docs/DESIGN-LANGUAGE.md)。

---

## ✦ 主题与模式

源码通过正交的 **`theme`（色板）** 与 **`mode`（明暗）** 两个维度控制全局视觉：

```js
{
  theme: 'iris',   // 默认 'iris'（鸢尾蓝粉），可选 'amber'（琥珀暖金）或自定义主题
  mode: 'light'    // 默认 'light'，可选 'light' | 'dark' | 'system'（实时跟随系统）
}
```

### 内置双主题色板

| 主题 ID | 正式名称 | 色系风格 | 标志色阶 | 典型应用 |
| :--- | :--- | :--- | :--- | :--- |
| `iris` *(默认)* | **Aether Iris** · 鸢尾蓝粉 | Gemini 柔光粉蓝，冷瓷白 / 午夜靛蓝 | `#4f86f7` → `#7c6cf6` → `#c084fc` / `#f472b6` | **抖音来客运营操作台**、AI 效率脚本 |
| `amber` *(可选)* | **Aether Amber** · 琥珀暖金 | 蜂蜜琥珀暖金，暖象牙 / 深焙曜石 | `#f59e0b` → `#f97316` → `#fb7185` | 内容创作、数据看板与通用油猴脚本 |

> 需要第三套配色？调用 `registerTheme('emerald', { light, dark })` 只需 10 行代码即可扩展，详见 [主题扩展指南（docs/THEMING.md）](./docs/THEMING.md)。

---

## ✦ 七大子系统

| 子系统 | 中文名称 | 核心能力 |
| :--- | :--- | :--- |
| **Aether Glass** | 以太玻璃 | 悬浮毛玻璃侧栏，拖拽与缩放时动态降载至 `8px` 保帧率 |
| **Aether Surface** | 以太质感 | 立体卡片、拟态按钮、内凹表单、3D 复选框、弹性开关、实时日志与浮层 Toast |
| **Aether Aura** | 以太灵光 | 融合 Gemini AI 思考流光：灵动岛、3D 悬浮球、动态进度环与 `.aether-thinking` 卡片 |
| **Aether Spring** | 以太弹簧 | 真实阻尼谐振子预采样，WAAPI 零重排回弹反馈 |
| **Aether Depth** | 以太景深 | 水平空间景深切页，快速连点自动中断并清理旧离场层 |
| **Aether Adaptive** | 以太自适应 | Shadow DOM (`all: initial`) 隔离、桌面/窄屏抽屉自适应、拖拽与边缘缩放 |
| **Aether Engine** | 以太渲染引擎 | 按需调度、`visibilitychange` 后台自动休眠、完整支持 `prefers-reduced-motion` |

---

## ✦ 快速开始

### 方式一：油猴脚本 `@require` 直接引入（零构建）

```js
// ==UserScript==
// @name         My Aether Script
// @namespace    https://github.com/YOUR_USERNAME/Aether-UI
// @version      1.0.0
// @match        *://*/*
// @require      https://cdn.jsdelivr.net/gh/YOUR_USERNAME/Aether-UI@v1.0.1/dist/aether-ui.iife.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const ui = AetherUI.createAetherConsole({
    theme: 'iris',     // 'iris' | 'amber'
    mode: 'system',    // 'light' | 'dark' | 'system'
    brand: {
      eyebrow: 'Aether Iris',
      name: '我的运营操作台',
      version: '1.0.0',
      author: 'Danny Liang',
      icon: 'spark'
    },
    statusText: 'Shadow DOM Ready',
    ballLabel: 'Aether',
    pages: [
      {
        id: 'overview',
        label: '总览',
        title: 'AI 运营控制台',
        subtitle: 'Neumorphic Materiality × Gemini Aura',
        icon: 'home',
        render(stage, api) {
          stage.innerHTML = `
            <div class="aether-card elevated aether-thinking" id="aiCard">
              <h3 class="aether-card-title">Gemini AI 思考灵光</h3>
              <p class="aether-card-sub">点击启动后，灵动岛与 3D 悬浮球将同步点亮流光与进度环。</p>
              <div class="aether-row">
                <button class="aether-btn primary" id="runBtn">启动思考任务</button>
                <button class="aether-btn" id="islandBtn">收起至灵动岛</button>
              </div>
            </div>
          `;
          stage.querySelector('#runBtn').onclick = () => {
            stage.querySelector('#aiCard').classList.add('is-thinking');
            api.setThinking(true, { progress: 68, label: 'AI 思考中…' });
            api.toast('Aether Aura 已点亮', 'success');
          };
          stage.querySelector('#islandBtn').onclick = () => api.setMinimized(true);
        }
      }
    ]
  });
})();
```

### 方式二：现代工程（Vite / `vite-plugin-monkey` / Rollup）

```bash
npm install github:YOUR_USERNAME/Aether-UI
```

```js
import { createAetherConsole, registerTheme } from 'aether-ui/dist';
```

仅复用色彩 Token（适合已有自研壳层的项目）：

```js
import 'aether-ui/tokens.css';
```

---

## ✦ API 速览

`createAetherConsole(options)` 返回控制台实例 `api`：

| 方法 | 说明 |
| :--- | :--- |
| `api.setTheme('iris' \| 'amber' \| customId)` | 运行时无刷新切换主题色板 |
| `api.setMode('light' \| 'dark' \| 'system')` | 运行时切换明暗模式或跟随系统 |
| `api.setThinking(active, { progress?, label? })` | 开启/关闭 Gemini AI 思考灵光与动态进度环（`0–100`） |
| `api.setMinimized(boolean)` | 在完整操作台与顶部 **灵动岛** 之间切换 |
| `api.setOpen(boolean)` | 在操作台与右下角 **3D 悬浮球** 之间切换 |
| `api.navigate(pageId)` | 触发 Aether Depth 水平景深切页 |
| `api.toast(message, 'info' \| 'success' \| 'error')` | 弹出浮层拟态 Toast 提示 |
| `api.destroy()` | 完整卸载 Shadow DOM、事件监听与定时器 |

---

## ✦ 项目结构与本地开发

```text
Aether-UI/
├── src/
│   ├── tokens/      # 主题注册表 (iris / amber) 与 mode 解析器 (light / dark / system)
│   ├── styles/      # 解耦 CSS：themes.css / core.css / components.css / aura.css
│   ├── motion/      # Aether Spring 阻尼弹簧 & Aether Depth 景深切页
│   └── shell/       # Shadow DOM 控制台壳层、图标库与 Toast
├── dist/            # 构建产物：aether-ui.iife.js / esm.js / css / tokens.css
├── examples/        # 交互式体验台 playground.html & 油猴模板脚本
├── docs/            # DESIGN-LANGUAGE.md & THEMING.md
└── tests/           # Node 原生单元测试
```

```bash
# 构建全部产物（零依赖）
npm run build

# 运行单元测试
npm test

# 一键构建 + 验证
npm run verify
```

用浏览器直接打开 [`examples/playground.html`](./examples/playground.html) 即可免部署体验所有主题、模式、灵动岛、3D 悬浮球与弹簧控件。

---

## ✦ License

[MIT License](./LICENSE) © **Danny Liang**
