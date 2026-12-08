<div align="center">

<img src="./assets/aether-logo.svg" alt="Aether UI Logo" width="400" />

<p><strong>以太设计系统 · 把旗舰级 AI 桌面质感，装进你的每一份油猴脚本</strong></p>

<p>
  <em>Neumorphic Materiality Meets AI Thinking Aura</em><br />
  拟态化的物质设计语言 × AI 思考灵光效果 × 完整以太交互体系
</p>

<p>
  <a href="https://github.com/llllLzDanny/Aether-UI/actions"><img src="https://img.shields.io/github/actions/workflow/status/llllLzDanny/Aether-UI/ci.yml?branch=main&style=flat-square&color=4f86f7&label=CI" alt="CI Status" /></a>
  <a href="https://github.com/llllLzDanny/Aether-UI/releases"><img src="https://img.shields.io/badge/version-1.4.0-7c6cf6?style=flat-square" alt="Version" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-c084fc?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/dependencies-0-38bdf8?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Shadow%20DOM-100%25%20Isolated-f472b6?style=flat-square" alt="Shadow DOM Isolated" />
</p>

<p>
  <a href="https://llllLzDanny.github.io/Aether-UI/examples/playground.html"><strong>✨ 立即在线试玩 Playground</strong></a>
  &nbsp;·&nbsp;
  <a href="#-设计哲学">设计哲学</a>
  &nbsp;·&nbsp;
  <a href="#-以太交互体系">以太交互</a>
  &nbsp;·&nbsp;
  <a href="#-主题与模式">主题与模式</a>
  &nbsp;·&nbsp;
  <a href="#-主题示例图">主题示例图</a>
  &nbsp;·&nbsp;
  <a href="#-30-秒上手">30 秒上手</a>
  &nbsp;·&nbsp;
  <a href="./CHANGELOG.md">更新日志</a>
</p>

<br />

</div>

---

## ✦ 写在前面：给油猴脚本一场体面的审美升级

写油猴（Tampermonkey / Violentmonkey）脚本的开发者，大多有过同一种遗憾：  
**核心功能明明写得行云流水，但面板却只能凑合着画几个按钮、塞几张原生表格，还动不动被宿主网站的 CSS 污染得面目全非。**

**Aether UI** 想改变这件事——而且是以一种**足够豪华、却又极其亲民**的方式：

- **一眼高级，久看不累**：没有浮夸的霓虹边框，而是用柔和的瓷质光影、克制的玻璃景深和细腻的 AI 思考流光，让你的脚本像一款精雕细琢的现代 AI 桌面应用。
- **手感上瘾，细节拉满**：双击标题栏丝滑缩成灵动岛、关闭时化作光球飞入右下角、四边四角随手拖拉且支持居中对称缩放、按钮与开关自带真实物理弹簧回弹。
- **对开发者极其友好**：零外部运行时依赖、Shadow DOM 100% 样式隔离。**一行 `@require` 就能跑起来**，后续开发不同网站的新脚本，只需要换一行 `theme` 配色，外形、控件和全套交互全部白嫖复用。

---

## ✦ 设计哲学

> **拟态化的物质设计语言，融合 AI 思考灵光效果，让你的操作台拥有现代化的 AI 设计。**  
> *Fluid Motion. Spatial Depth. Effortless Interaction.*

### 1. 拟态化的物质设计语言（Neumorphic Materiality）
告别冰冷的 `1px` 硬边框。Aether UI 通过**三层物理光影**（大半径环境漫射阴影 + 底部接触阴影 + 顶部 `1px` 柔和高光反射）雕刻界面的凹凸层次：
- **卡片与按钮**像温润的瓷质浮板轻浮于画布之上；
- **输入框与滑槽**像被轻压入表面的精致凹槽，天然提示可填入；
- **悬浮图标侧栏**默认收起为 60px 极简轨道，指针轻触即以 `blur(20px) saturate(150%)` 毛玻璃浮层展开，不挤压主内容区，彻底告别布局抖动。

### 2. AI 思考灵光效果（Aether Aura）
当你的脚本开始执行自动化队列、批量处理或 AI 推理时，不再只有干巴巴的文字提示：
- GPU 合成的**旋转圆锥渐变流光（Conic-Gradient Aura）**与双极呼吸柔光，会同步点亮**完整窗口外缘、灵动岛、3D 悬浮球与思考态卡片**；
- 浏览器切到后台标签页时自动休眠所有装饰动画，既惊艳又不费电；完整尊重系统 `prefers-reduced-motion` 无障碍设置。

---

## ✦ 以太交互体系（Aether Interaction）

好看只是入场券，**跟手、顺滑、符合直觉的完整窗口交互逻辑**，才是 Aether UI 真正的灵魂：

| 交互场景 | 完整手势与物理动效 |
| :--- | :--- |
| **窗口 ↔ 灵动岛** | 点击最小化或**双击标题栏**：先以 `190ms` 收拢为紧凑胶囊，再由 `sampleIslandSpring(340, 24, 22)` 弹性舒展成顶部灵动岛；单击灵动岛时先给 `90ms` 指尖按压回缩（`0.955`），再由 `(320, 28, 28)` 弹簧绽放还原。 |
| **窗口 ↔ 3D 悬浮球** | 点击关闭或按 **`Alt + Shift + L`**：窗口以 `420ms` 沿曲线缩放圆化飞入球心，同时 3D 悬浮球以 `460ms` 弹性弹出（`0.82 → 1.1 → 1`）。悬浮球支持**自由拖拽定位**（内置 `5px` 防误触阈值，拖动不误开，单击丝滑绽放）。 |
| **八向自由缩放 &amp; 对称缩放** | 窗口**四边及四角**均可拖动缩放；窗口居中时拖动左右边缘自动触发**左右对称缩放**；**双击左右边缘**一键切换大/小布局，**双击上下边缘**一键切换最大/默认高度；双击四角同时切换宽高。 |
| **三档自适应 + FLIP 动画** | 内置 `large` / `medium` / `small` 三档布局与迟滞防抖阈值，松手自动吸附；跨档位切换时，可视卡片与控件以 **`280ms` FLIP 动画**平滑移位，输入框焦点与任务状态 100% 保留。 |
| **悬浮侧栏 &amp; 水平景深切页** | 桌面端悬停毛玻璃展开，窄屏端支持**悬停菜单按钮打开抽屉、移出自动收起、`Esc` 快捷关闭**；分级菜单移出时与侧栏同步 420ms 向上收回，点击当前模块所属一级菜单恢复完整路径；导航高亮滑块丝滑跟随，页面切换采用 **Aether Depth 水平空间景深**（入场 `0.68→1`，退场 `1→0.59`）。 |
| **点按弹簧与细节微交互** | 按钮 `260/12`（`0.94→1`）阻尼回弹、开关 `200/14` 果冻弹性拉伸、3D 复选框弹跳、自定义浮层可拖拽滚动条、滚落自动浮现的「回到顶部」毛玻璃胶囊、丝滑折叠 `<details>` 与 FLIP 列表换位。 |

---

## ✦ 主题与模式

Aether UI 将「结构交互」与「主题色板」彻底解耦——**不同主题仅改变色彩 Token，外形与交互零差异**：

```js
{
  theme: 'iris',   // 默认 'iris'（鸢尾蓝粉），可选 'amber'（琥珀暖金）或自定义注册主题
  mode: 'light'    // 默认 'light'，可选 'light' | 'dark' | 'system'（实时跟随系统深浅色）
}
```

| 主题 ID | 正式名称 | 色彩气质 | 标志色阶 | 适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| **`iris`** *(默认)* | **Aether Iris · 鸢尾蓝粉** | 柔光蓝紫粉 · 冷瓷白 / 午夜靛蓝 | `#4f86f7` → `#7c6cf6` → `#c084fc` / `#f472b6` | AI 助手、效率控制台、通用自动化脚本 |
| **`amber`** *(可选)* | **Aether Amber · 琥珀暖金** | 奶黄柔杏暖橙 · 暖象牙 / 暖棕 | `#fff4cf` → `#ffdc9d` → `#f4ac78` | 内容创作、数据看板、通用工具脚本 |

> 想要自己的专属色系？调用 `registerTheme('emerald', { light, dark })` 只需 10 行代码，详见 [主题扩展指南（docs/THEMING.md）](./docs/THEMING.md)。

---

## ✦ 主题示例图

### Aether Iris

| Light · 日间 | Dark · 夜间 |
| :---: | :---: |
| **Home · 主窗口** | **Home · 主窗口** |
| ![Aether/Iris Light-Home](./Aether/Aether%3AIris%20Light-Home.png) | ![Aether/Iris Dark-Home](./Aether/Aether%3AIris%20Dark-Home.png) |
| **Dynamic Island · 灵动岛** | **Dynamic Island · 灵动岛** |
| ![Aether/Iris Light-Dynamic Island](./Aether/Aether%3AIris%20Light-Dynamic%20Island.png) | ![Aether/Iris Dark-Dynamic Island](./Aether/Aether%3AIris%20Dark-Dynamic%20Island.png) |

### Aether Amber

| Light · 日间 | Dark · 夜间 |
| :---: | :---: |
| **Home · 主窗口** | **Home · 主窗口** |
| ![Aether/Amber Light-Home](./Aether/Aether%3AAmber%20Light-Home.png) | ![Aether/Amber Dark-Home](./Aether/Aether%3AAmber%20Dark-Home.png) |
| **Dynamic Island · 灵动岛** | **Dynamic Island · 灵动岛** |
| ![Aether/Amber Light-Dynamic Island](./Aether/Aether%3AAmber%20Light-Dynamic%20Island.png) | ![Aether/Amber Dark-Dynamic Island](./Aether/Aether%3AAmber%20Dark-Dynamic%20Island.png) |

---

## ✦ 七大设计子系统

| 子系统 | 中文名称 | 职责 |
| :--- | :--- | :--- |
| **Aether Glass** | 以太玻璃 | 悬浮毛玻璃侧栏，支持分级导航与路径恢复，拖拽缩放期间关闭背景模糊以降低渲染开销 |
| **Aether Surface** | 以太质感 | 立体卡片、拟态按钮、内凹输入框、3D 复选框、弹性开关、折叠面板与 Toast |
| **Aether Aura** | 以太灵光 | AI 思考灵光效果，覆盖全窗口、灵动岛、3D 悬浮球与 `.aether-thinking` 卡片 |
| **Aether Spring** | 以太弹簧 | 真实阻尼谐振子预采样，驱动按钮、开关与灵动岛两段式液态变形 |
| **Aether Depth** | 以太景深 | 水平空间景深切页与快速连点无缝打断 |
| **Aether Adaptive** | 以太自适应 | 八向缩放、居中对称缩放、三档迟滞吸附、FLIP 布局过渡与浮层滚动条 |
| **Aether Engine** | 以太渲染引擎 | Shadow DOM 隔离、`visibilitychange` 后台休眠与 `prefers-reduced-motion` 支持 |

---

## ✦ 30 秒上手

### 方式一：油猴脚本直接 `@require`（最省事，零构建）

```js
// ==UserScript==
// @name         My Aether Script
// @namespace    https://github.com/llllLzDanny/Aether-UI
// @version      1.0.0
// @match        *://*/*
// @require      https://cdn.jsdelivr.net/gh/llllLzDanny/Aether-UI@v1.4.0/dist/aether-ui.iife.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const ui = AetherUI.createAetherConsole({
    theme: 'iris',     // 'iris' (鸢尾蓝粉) | 'amber' (琥珀暖金)
    mode: 'system',    // 'light' | 'dark' | 'system'
    layout: 'large',   // 'large' | 'medium' | 'small'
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
        subtitle: 'Neumorphic Materiality × AI Thinking Aura',
        icon: 'home',
        render(stage, api) {
          stage.innerHTML = `
            <div class="aether-card elevated aether-thinking" id="aiCard">
              <h3 class="aether-card-title">AI 思考灵光效果</h3>
              <p class="aether-card-sub">点击启动后，全窗口、灵动岛与 3D 悬浮球将同步点亮流光与进度环。</p>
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

> 上述 CDN 地址对应 `v1.4.0` 标签，需在该版本推送至 GitHub 并创建标签后方可远程加载；本地开发可直接使用 `dist/` 构建产物。

### 多级菜单配置

`pages` 支持递归的 `children` 树结构，叶子节点通过 `render(stage, api)` 或 `html` 渲染内容：

```js
pages: [
  { id: 'home', label: '总览', icon: 'home', html: '欢迎使用' },
  {
    id: 'management', label: '商品管理', icon: 'layers',
    children: [
      {
        id: 'details', label: '商品详情',
        children: [
          { id: 'name', label: '商品名称', html: '商品名称模块' }
        ]
      }
    ]
  }
]
```

鼠标移出侧栏时，分级菜单与侧栏同步收回；重新悬停仅显示一级菜单，点击当前模块所属一级菜单即可展开完整路径，不需要重新渲染当前页面。

### 方式二：现代打包工程（Vite / `vite-plugin-monkey` / Rollup）

```bash
npm install github:llllLzDanny/Aether-UI
```

```js
import { createAetherConsole, registerTheme, animateReorder } from 'aether-ui/dist';
```

仅需在已有项目中复用双主题色彩 Token：

```js
import 'aether-ui/tokens.css';
```

---

## ✦ API 速览

`createAetherConsole(options)` 返回控制台实例 `api`：

| 方法 | 说明 |
| :--- | :--- |
| `api.setTheme('iris' \| 'amber' \| customId)` | 运行时无刷新切换主题色板 |
| `api.setMode('light' \| 'dark' \| 'system')` | 运行时切换浅色、深色或跟随系统 |
| `api.setLayout('large' \| 'medium' \| 'small')` | 触发带 FLIP 动画的三档响应式布局切换 |
| `api.setThinking(active, { progress?, label? })` | 开启/关闭全窗口、灵动岛与悬浮球的 AI 思考灵光与进度环 |
| `api.setMinimized(boolean)` | 两段式液态弹簧收起/展开 **灵动岛** |
| `api.setOpen(boolean)` | 双轨飞行收起/绽放 **3D 悬浮球** |
| `api.navigate(pageId)` | 触发 Aether Depth 水平空间景深切页 |
| `api.toast(message, 'info' \| 'success' \| 'error')` | 弹出浮层拟态 Toast |
| `api.destroy()` | 干净卸载 Shadow DOM、快捷键与所有事件监听 |

---

## ✦ 本地开发与文档

```bash
npm run build   # 零依赖构建 dist/aether-ui.{iife,esm}.js & css & tokens.css
npm test        # 运行 Node 原生单元测试
npm run verify  # 一键构建 + 验证
```

- ✨ [在线交互体验台（Playground）](https://llllLzDanny.github.io/Aether-UI/examples/playground.html)
- 🎨 [设计语言深度解读（docs/DESIGN-LANGUAGE.md）](./docs/DESIGN-LANGUAGE.md)
- 🧩 [主题与模式扩展指南（docs/THEMING.md）](./docs/THEMING.md)
- 📜 [油猴起步模板（examples/basic-userscript.user.js）](./examples/basic-userscript.user.js)

---

<div align="center">

Made with care by **Danny Liang** · [MIT License](./LICENSE)

</div>
