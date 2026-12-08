# Aether UI · 以太设计系统

> **拟态化的物质设计语言 × Gemini AI 思考灵光**  
> 一套专为油猴（Tampermonkey / Violentmonkey）及浏览器注入脚本打造的独立 Shadow DOM 现代化操作台 UI 系统。

*Fluid Motion. Spatial Depth. Effortless Interaction.*  
**UI Design Author：Danny Liang** · MIT License

---

## 设计哲学 · Design Philosophy

传统的油猴脚本界面往往陷入两个极端：要么是简陋生硬的原生表格，要么是与宿主网页样式冲突的沉重前端框架。**Aether UI** 为浏览器脚本重新定义了「工作台级」视觉与交互体验：

1. **拟态化的物质设计语言（Neumorphic Materiality）**  
   摒弃冰冷的 `1px` 实线边框与扁平色块，改以**多层柔和环境光影、顶部微弱高光反射（Specular Highlight）与内凹/凸起体积感**构建界面层次。卡片如温润的瓷质浮板悬浮于画布之上，输入框如被轻压入表面的凹槽，按钮与开关拥有真实的物理厚度与指尖回弹。
2. **融合 Gemini 的 AI 思考灵光（Gemini AI Thinking Aura）**  
   将现代 AI 产品的「生命感」注入脚本操作台。当自动化任务、数据抓取或 AI 推理开始运转时，GPU 合成的旋转圆锥渐变流光（Conic-Gradient Aura）会在**灵动岛（Dynamic Island）、3D 悬浮球与思考态卡片**边缘柔和流转，配合呼吸脉冲与动态渐变进度环，让后台运行状态不再是冰冷的进度条，而是具有呼吸感的「AI 思考视窗」。
3. **单一形态，纯粹换色（Pure-Color Theming）**  
   Aether UI 将「形态结构」与「主题色板」彻底解耦——**不同主题仅改变颜色 Token**，圆角几何、投影纵深、控件尺寸、弹簧物理曲线与响应式布局在所有脚本间保持 100% 一致，让你在开发不同站点的新脚本时，无需重复造轮子，只需切换一行 `theme` 配置即可拥有独立品牌辨识度。

---

## 内置主题与模式 · Themes & Modes

源码通过两个正交维度控制视觉表现：

| 配置项 | 默认值 | 可选值 | 说明 |
| :--- | :--- | :--- | :--- |
| `theme` | `'iris'` | `'iris'` \| `'amber'` \| 自定义 | 仅切换色板与 AI 灵光光谱，外形与交互零差异 |
| `mode` | `'light'` | `'light'` \| `'dark'` \| `'system'` | 浅色瓷白 / 深色曜黑 / 自动跟随操作系统外观 |

### 1. `iris` — **Aether Iris（鸢尾蓝粉）** · 默认主题
> **抖音来客运营操作台（Douyin LaiKe Ops Console）专属视觉板块**

灵感源自 Gemini 标志性的柔和粉蓝光谱：日间以冷调瓷白（`#f3f6fc`）为底，叠加以太天蓝、鸢尾淡紫与花瓣粉的柔和漫射光晕；夜间沉入深邃午夜靛蓝（`#0c1120`），主按钮与 AI 灵光在 `#4f86f7 → #7c6cf6 → #c084fc / #f472b6` 之间丝滑流转，兼具理性效率与现代 AI 氛围。

### 2. `amber` — **Aether Amber（琥珀暖金）** · 可选主题
面向通用运营、内容创作与工具类脚本的暖色调主题：日间采用温润象牙白（`#fcf8f2`），夜间转为深焙曜石棕（`#16110b`），以蜂蜜琥珀、炽暖橘金与浅珊瑚粉（`#f59e0b → #f97316 → #fb7185`）点亮主操作与 AI 灵光。

---

## 七大设计子系统 · Seven Subsystems

| 子系统 | 中文名 | 核心职责 |
| :--- | :--- | :--- |
| **Aether Glass** | 以太玻璃 | 悬浮展开侧栏的自适应毛玻璃（`blur(20px) saturate(150%)`），拖拽与缩放时自动降载至 `8px` 保 60–120fps |
| **Aether Surface** | 以太质感 | 立体卡片、拟态按钮、内凹输入框、3D 复选框、弹性开关、实时日志与浮层 Toast |
| **Aether Aura** | 以太灵光 | 融合 Gemini AI 思考流光，覆盖灵动岛、3D 悬浮球、动态进度环与 `.aether-thinking` 思考态卡片 |
| **Aether Spring** | 以太弹簧 | 真实阻尼谐振子一次性预采样（按钮 `260/12` `0.94→1`、开关 `200/14`），WAAPI 零重排回弹 |
| **Aether Depth** | 以太景深 | 水平空间景深切页（入场 `0.68→1`，退场 `1→0.59`），快速连点自动清理旧离场层 |
| **Aether Adaptive** | 以太自适应 | Shadow DOM (`all: initial`) 100% 隔离、零重排悬浮图标栏、窄屏抽屉、自由拖拽与边缘缩放 |
| **Aether Engine** | 以太渲染引擎 | 按需调度、标签页后台自动暂停装饰动画（`visibilitychange`）、遵循 `prefers-reduced-motion` |

---

## 快速开始 · Quick Start

### 方式一：油猴脚本通过 `@require` 直接引入（零构建）

```js
// ==UserScript==
// @name         My Aether Script
// @match        *://*/*
// @require      https://raw.githubusercontent.com/<your-name>/Aether-UI/main/dist/aether-ui.iife.js
// @grant        none
// ==/UserScript==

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
  pages: [
    {
      id: 'home',
      label: '总览',
      title: '控制台总览',
      subtitle: 'Shadow DOM Isolated',
      icon: 'home',
      render(stage, api) {
        stage.innerHTML = `
          <div class="aether-card elevated aether-thinking is-thinking">
            <h3 class="aether-card-title">AI 思考引擎已就绪</h3>
            <p class="aether-card-sub">点击下方按钮体验灵动岛与主题实时切换。</p>
            <button class="aether-btn primary" id="go">进入灵动岛</button>
          </div>
        `;
        stage.querySelector('#go').onclick = () => {
          api.setThinking(true, { progress: 64, label: 'AI 处理中…' });
          api.setMinimized(true);
        };
      }
    }
  ]
});
```

### 方式二：现代打包工程（Vite / `vite-plugin-monkey` / Rollup）

```js
import { createAetherConsole, registerTheme } from 'aether-ui/dist';
```

若仅需在已有项目中复用色彩 Token（如抖音来客运营操作台）：

```js
import 'aether-ui/tokens.css';
```

---

## 在线体验与本地开发 · Playground & Development

```bash
# 构建所有产物（ESM / IIFE / CSS / Tokens CSS）
npm run build

# 运行单元测试
npm test

# 一键构建并验证
npm run verify
```

打开 [examples/playground.html](examples/playground.html) 即可在浏览器中实时体验：
- 切换 `theme: 'iris'`（鸢尾蓝粉）与 `theme: 'amber'`（琥珀暖金）
- 切换 `mode: 'light' | 'dark' | 'system'`
- 点亮 **Gemini AI 思考灵光**，并体验收起至**灵动岛**与 **3D 悬浮球**
- 体验阻尼弹簧按钮、弹性开关、水平景深切页与悬浮毛玻璃侧栏

---

## 项目文档 · Documentation

- [设计语言深度解读（DESIGN-LANGUAGE.md）](docs/DESIGN-LANGUAGE.md) — 详述拟态物质设计、Gemini AI 思考灵光与微交互物理
- [主题与模式扩展指南（THEMING.md）](docs/THEMING.md) — 如何在 1 分钟内注册新主题色板或集成到现有脚本
- [油猴起步模板（examples/basic-userscript.user.js）](examples/basic-userscript.user.js)

---

## License

[MIT](LICENSE) © Danny Liang
