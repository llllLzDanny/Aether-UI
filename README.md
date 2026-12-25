<div align="center">

<img src="./assets/aether-logo.svg" alt="Aether UI Logo" width="340" />

# Aether UI

**让每一份脚本，都拥有值得反复使用的界面。**

拟物质感 · 空间景深 · 流动交互

*Neumorphic Materiality · Fluid Motion · Effortless Interaction*

![Version](https://img.shields.io/badge/version-2.3.2-7c6cf6?style=flat-square)
[![MIT](https://img.shields.io/badge/license-MIT-c084fc?style=flat-square)](./LICENSE)
![Dependencies](https://img.shields.io/badge/runtime_dependencies-0-38bdf8?style=flat-square)
[![CI](https://img.shields.io/github/actions/workflow/status/llllLzDanny/Aether-UI/ci.yml?branch=main&style=flat-square)](https://github.com/llllLzDanny/Aether-UI/actions)

[在线体验（Iris）](https://llllLzDanny.github.io/Aether-UI/examples/playground.html) · [在线体验（Amber）](https://llllLzDanny.github.io/Aether-UI/examples/playground.html?theme=amber) · [快速上手](#04--30-秒上手) · [设计规范](./docs/DESIGN-LANGUAGE.md) · [API 索引](./docs/API.md) · [更新日志](./CHANGELOG.md)

</div>

---

## 01 / 初见 Aether

Aether 是为 Tampermonkey、Violentmonkey 与独立网页工具打造的 UI 设计系统。你可以专注于解决实际问题，把窗口、主题、动画和常用控件交给 Aether。

它不是一个业务框架，也不是某个网站的专属皮肤。每个项目拥有自己的业务逻辑，却可以共享同一种视觉语言。

| 看得见的细节 | 用得上的能力 |
| :--- | :--- |
| 温润的多层拟物阴影 | Shadow DOM 样式隔离 |
| 克制的玻璃景深与渐变 | 三档布局、八向缩放 |
| 连续形变的灵动岛与悬浮球 | 主题、进度、日志和组件接口 |
| 一致的点按反馈 | 零外部运行时依赖 |

## 02 / 两种色温，一种语言

Iris 是冷瓷白与蓝紫色的组合；Amber 则以奶黄、柔杏和暖橙带来温暖的气质。它们共享结构、尺寸与交互，支持日间、夜间及跟随系统模式。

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

<sub>保留原始主题实例图片；图片展示既有设计，未重新拍摄为 1.5.0 验收截图。</sub>

## 03 / 设计如何运作

| 子系统 | 设计职责 |
| :--- | :--- |
| Aether Glass | 毛玻璃导航、分级菜单、路径恢复 |
| Aether Surface | 拟物卡片、按钮、输入框、浮动材质 |
| Aether Aura | 连续炫光、灵动岛、3D 悬浮球 |
| Aether Spring | 物理弹簧、按压与弹性反馈 |
| Aether Depth | 多层阴影、水平空间景深 |
| Aether Adaptive | 窗口几何、三档尺寸、FLIP |
| Aether Engine | 独立挂载、生命周期、后台暂停 |
| Aether Pulse | 任务状态、进度和导航提示 |

### 一致的交互

- 双击标题栏：窗口与灵动岛切换。
- 关闭按钮或 Alt + Shift + L：窗口与可拖动的悬浮球切换。
- 八向缩放：四边四角、居中对称、三档迟滞吸附。
- 菜单：60 → 232px 毛玻璃浮层，移出折叠，重新点击恢复路径。
- 折叠列表：自上而下瀑布式展开，容器不缩放、不回弹；普通按钮保留弹簧反馈。
- 按钮与复选框：三级弹簧按压反馈（标准按钮 `0.94` · `260/12`、选择器 `0.975` · `240/15`、上传区 `0.985` · `240/16`）；禁用按钮保留柔和立体深度；复选框支持勾选与取消勾选对称弹性回弹与对勾描边/退笔动画（含程序化批量清空辅助 `triggerCheckboxUncheck`）。
- 默认窗口：1180 × 800、780 × 720、460 × 760，按视口约束。

---

## 04 / 30 秒上手

### 方式一 / Userscript 直接引入

> `2.0.0` 起每个主题单独构建：`dist/iris/` 供 Console，`dist/amber/` 供打印类脚本；两套产物结构、动效与组件完全一致，只有颜色不同。`1.6.0-beta1` 为冻结 Iris 基线。`v2.3.2` 正式版可直接通过以下 CDN 地址远程加载，本地开发也可直接使用 `dist/` 构建产物。

```js
// ==UserScript==
// @name         My Aether Script
// @namespace    https://github.com/llllLzDanny/Aether-UI
// @version      1.0.0
// @match        *://*/*
// @require      https://cdn.jsdelivr.net/gh/llllLzDanny/Aether-UI@v2.3.2/dist/iris/aether-ui.iife.js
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

> 上述 CDN 地址对应 `v2.3.2` 正式版标签，开箱即享宿主边界自适应与流动炫光二级弹窗（`installAuraDialogs` 默认启用）；本地开发可直接加载 `dist/<theme>/` 构建产物。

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

## 05 / 开发接口

`createAetherConsole(options)` 返回独立的控制台实例。

| API | 职责 |
| :--- | :--- |
| `setTheme(id)` / `setMode(mode)` | 主题与明暗模式 |
| `setLayout(tier)` / `navigate(id)` | 窗口布局与导航 |
| `setThinking(active, options)` | 兼容思考态接口 |
| `setTaskState(state)` / `setPageState(label, tone)` | 任务状态、进度、页面提示 |
| `setOpen(boolean)` / `setMinimized(boolean)` | 悬浮球与灵动岛 |
| `toast(message, type)` / `confirm(message, options)` | 轻提示与带流光的窗口内二次确认弹窗 |
| `destroy()` | 完整清理监听、浮层与生命周期释放 |

```js
ui.setTaskState({
  status: 'running',
  name: '处理中',
  completed: 12,
  total: 40,
  moduleId: 'tasks'
});
```

业务层负责执行任务，Aether 只负责表现。窗口几何可通过 `geometry.widths`、`geometry.heights` 配置，UI 状态可以通过 `persistence.load/save` 保存。

### 通用组件

- 日期：`createDateRangePicker`、`createTimePicker`、`createDateTimePicker`、`createDateTimeRangePicker`
- 选择与输入：`createSegmentedControl`、`createRadioCards`、`createStepper`、`createTagEditor`、`createSearchBox`、`createCountedInput`、`createKeywordFields`（含 3D 拟物单选框与渐进增强原生 `base-select` 下拉面板）
- 展示与容器：`createVirtualQueue`、`createIncrementalLog`、`createImageGrid`、`createSortableList`、凹陷统计槽（`.aether-stat.recessed`）、内嵌分区（`.aether-subpanel`）、上传拖拽区（`.aether-dropzone`）
- 反馈与操作：`createConfirmDialog`（流光二次确认弹窗）、`createToastManager`、`createTaskToolbar`、`createFloatingActions`、`createLogDock`、`createPageOverlays`

页面可选用自动日志坞与浮动操作区，无需自行维护浮层生命周期。

```js
const taskPage = {
  id: "tasks", label: "任务",
  html: '<div id="task-log"></div>',
  logDock: { selector: "#task-log" },
  floatingActions: [
    { id: "top", label: "顶部" },
    { id: "pause", label: "暂停", when: "running" },
    { id: "resume", label: "继续", when: "paused" }
  ],
  onFloatingAction(id, ui) { /* 由应用处理暂停和继续 */ }
};
```

队列的 key 必须唯一；单项更新使用 ID 索引，固定高度的屏外更新不触发可见区域重绘。队列支持 `rowHeight: 36`（固定）、`rowHeight: item => item.height`（数据高度）和 `rowHeight: "auto"`（ResizeObserver 测量，使用 `estimatedRowHeight` 预估屏外高度）。变化时保持当前滚动锚点。

排序列表默认提供拖动手柄，也保留上下箭头；图片网格通过 `draggable: true` 启用拖动，通过 `onChange(items)` 获取顺序、`onSelect(item)` 处理点击，手柄支持方向键。日期、时间及融合日期时间浮层统一处理窗口边缘避让与滚动跟随。

### 构建产物（`dist/<theme>/`，`theme` 为 `iris` 或 `amber`）

| 文件 | 用途 |
| :--- | :--- |
| `aether-ui.esm.js` | ESM 完整版（含主题样式与全部公共控制器） |
| `aether-ui.iife.js` | Userscript `@require` 全局接口（`window.AetherUI`） |
| `aether-ui.css` | 完整公共样式（Tokens + 外壳 + 组件 + 炫光） |
| `aether-components.css` | 纯组件样式层（无外壳布局，供已有外壳宿主按需引入） |
| `aether-tokens.css` | 单主题颜色 + 结构语义 Token |
| `aether-docked-runtime.js` | 去重合并后的停靠外壳与动效桥接运行时 |
| `manifest.json` | 版本号与全部产物的 SHA-256 校验清单 |

单主题 Token 与组件产物适合已有独立外壳、只希望引入设计参数与组件的宿主项目；新脚本推荐直接 `@require aether-ui.iife.js` 零 CSS 外壳接入。

## 06 / 本地开发

```bash
npm run build
npm test
npm run verify
npm run test:browser
```

浏览器测试需要 Playwright Core 与可用 Chromium，可通过 `AETHER_PLAYWRIGHT` 和 `AETHER_CHROME` 指定路径。

- [API 参考](./docs/API.md)
- [设计语言](./docs/DESIGN-LANGUAGE.md)
- [主题扩展](./docs/THEMING.md)
- [最小接入模板](./examples/basic-userscript.user.js)
- [完整应用模板（多页 + 炫光弹窗 + LogDock + 持久化）](./examples/full-app-userscript.user.js)
- [更新日志](./CHANGELOG.md)

---

<div align="center">

Designed with care by **Danny Liang** · [MIT License](./LICENSE)

</div>

浏览器渲染线程采样：`npm run test:profile`。

### 输入组件补充

`createCountedInput(container, {value, maxLength:12, label, onChange})` 按 Unicode 码点计数；`createKeywordFields(container, {values, label, onChange})` 始终保留一个输入框。两者提供 restore、value 和 destroy，业务自行保存。分段选择可通过 hoverPreview:false 关闭独立悬停预览。复杂表单可使用 .aether-layout-isolated 避免绘制隔离裁切阴影。

### Aether AutoSave
`createAutoSaveManager()` 提供预设快照的合并写入、离焦/离散事件刷新、页面隐藏刷新及显式回读校验。控制台实例通过 `ui.autoSave` 提供同一能力；业务可为各预设创建独立 writer。

```js
const writer = ui.autoSave.create({
  read: () => preset,
  write: value => GM_setValue('my-preset', value),
  readBack: () => GM_getValue('my-preset'),
  interval: 120
});
// 更新应用内存后调用 writer.save()
await writer.verify(); // 执行任务之前等待写入与回读校验
```
异步写入适配器须返回真实提交 Promise；强制关闭浏览器不保证异步事务落盘。应用负责预设键、业务验证及素材事务。
