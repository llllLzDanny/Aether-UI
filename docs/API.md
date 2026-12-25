# Aether UI · 公共 API 与产物索引

> 适用于 `2.3.0` 系列。所有路径相对包根目录。

## 1. 产物布局

每次构建产出两套**自包含**主题产品：

```
dist/iris/                          dist/amber/
  aether-tokens.css                   aether-tokens.css
  aether-ui.css                       aether-ui.css
  aether-components.css               aether-components.css
  aether-ui.esm.js                    aether-ui.esm.js
  aether-ui.iife.js                   aether-ui.iife.js
  aether-motion.js                    aether-motion.js
  aether-conditional.js               aether-conditional.js
  aether-autosave.js                  aether-autosave.js
  aether-geometry.js                  aether-geometry.js
  aether-icons.js                     aether-icons.js
  aether-scrollbar.js                 aether-scrollbar.js
  aether-feedback.js                  aether-feedback.js
  manifest.json                       manifest.json
```

- `aether-tokens.css`：颜色 token + 共享结构 token。
- `aether-components.css`：仅组件层，不含 shell/layout，适合宿主渐进接入。
- `aether-ui.css`：完整样式（结构 + 组件 + 光效）。
- `aether-ui.esm.js` / `.iife.js`：内嵌对应主题 CSS 的完整运行时。
- `manifest.json`：版本、主题与全部产物的 SHA-256。

## 2. 引入方式

```js
// ESM（推荐配合打包器）
import { createAetherConsole, createDateRangePicker } from 'aether-ui/iris';

// Tampermonkey
// @require https://cdn.jsdelivr.net/gh/llllLzDanny/Aether-UI@v2.1.0/dist/iris/aether-ui.iife.js
const ui = AetherUI.createAetherConsole({ /* ... */ });
```

只取样式：

```html
<link rel="stylesheet" href="dist/iris/aether-tokens.css">
<link rel="stylesheet" href="dist/iris/aether-components.css">
```

## 3. 主题与模式

| API | 说明 |
| :--- | :--- |
| `BUILTIN_THEMES` | `iris` / `amber` 定义（单主题产物内只暴露构建主题） |
| `registerTheme(id, {light,dark,...})` | 注册自定义主题，未提供的 token 继承 `iris` |
| `getTheme(id)` / `listThemes()` | 读取；请求另一内置主题会回退到构建主题 |
| `renderThemeCSS(theme)` | 生成自定义主题的 CSS 变量块 |
| `VALID_MODES` / `normalizeMode` / `resolveMode` / `createModeController` | `light` / `dark` / `system` |
| `BUILTIN_AURAS` / `registerAura` / `getAura` / `listAuras` / `renderAuraCSS` | 光效与主题解耦 |

## 4. 外壳 `createAetherConsole(options)`

常用选项：

| 选项 | 说明 |
| :--- | :--- |
| `theme` / `mode` / `layout` | 主题、明暗模式、三档布局 |
| `brand` | `{ eyebrow, name, version, author, icon, mark }`；`mark` 可传自有 SVG/HTML |
| `railFooter` | 侧栏底部自定义内容（HTML 字符串） |
| `toastPlacement` | Toast 弹出位置：`'top'`（默认，顶部下拉横幅）或 `'bottom'` |
| `pages` | 递归页面树，叶子 `render(stage, api)` 或 `html` |
| `statusText` / `ballLabel` / `ballPos` | 状态文案、悬浮球标签与默认初始位置覆盖 |
| `hotkey` | 全局显隐快捷键：`true`（默认 `Alt+Shift+L`）、`false` 或 `{ alt, shift, ctrl, meta, code, key, label }` |
| `persistence` | `{ load(), save(value) }`，窗口状态持久化 |
| `geometry` / `height` | 覆盖默认窗口尺寸 |
| `container` / `id` | 挂载点与宿主 id |
| `onThemeChange` / `onModeChange` | 变更回调 |

返回 API：`host`、`shadow`、`consoleEl`、`contentEl`、`setTheme`、`setMode`、`setLayout`、`navigate`、`setThinking`、`setTaskState`、`setPageState`、`setMinimized`、`setOpen`、`toast`、`confirm`、`autoSave`、`shortcutsEl`、`destroy()`。

## 5. 组件工厂

| 分组 | API |
| :--- | :--- |
| 队列 / 日志 | `createVirtualQueue`、`createIncrementalLog`、`createLogDock` |
| 日期 / 时间 | `createDateRangePicker`、`createDateTimePicker`、`createDateTimeRangePicker`、`createTimePicker`（支持 `timeZone`、`minuteStep`、`minTime`/`maxTime`、`setBounds` 与窄屏自动堆叠） |
| 表单 | `createRadioCards`、`createStepper`、`createTagEditor`、`createSearchBox`、`installDecoupledSelects` |
| 列表 | `createSortableList` |
| 布局 | `createSegmentedControl`、`createTaskToolbar`、`createFloatingActions`、`createPageOverlays` |
| 交互与文本 | `installSlowTextSelection`、`limitText`、`computePopupPosition` |

工厂统一形态：`createX(container, options) → { value, select/restore, destroy }`（按组件略有差异）。

## 6. 动效

| API | 说明 |
| :--- | :--- |
| `AETHER_SPRING_PRESETS` | `button` / `soft` / `subtle` 三档弹簧 |
| `sampleSpringFrames` / `sampleIslandSpring` | 预采样弹簧关键帧 |
| `installSpringControls(root)` | 为按钮/开关/复选安装按压反馈 |
| `triggerCheckboxUncheck(input)` | 程序化取消勾选的回弹动画 |
| `DEPTH_TURN_SPEEDS` / `computeDepthTravel(Y)` / `animateDepthTransition` / `clearDepthHandoff` | 水平景深切页 |
| `createWindowMorphController` | 窗口 ↔ 灵动岛 ↔ 悬浮球形变 |
| `captureResponsiveMotion` / `finishResponsiveMotion` / `animateReorder` / `installDetailsMotion` | 响应式 FLIP、列表换位、折叠动画 |
| `setConditionalVisible` / `setConditionalGroup` / `resizeConditionalContent` / `animateRowFold` | 条件面板与行折叠 |

## 7. 几何与滚动

| API | 说明 |
| :--- | :--- |
| `AETHER_GEOMETRY` | 默认窗口几何常量 |
| `AETHER_WINDOW_SIZES` / `computeResizeGeometry` | 三档尺寸与八向缩放纯函数 |
| `computeDragPosition` | 拖拽边界钳制纯函数 |
| `installOverlayScrollbar({consoleEl,contentEl,trackEl,thumbEl,isVisible,thumbSelector,dragClass})` | 覆盖式滚动条 |
| `syncScrollRatio(from,to)` | 相对滚动比例同步 |

## 8. 反馈与图标

| API | 说明 |
| :--- | :--- |
| `createToastManager(container)` | Toast 管理器，返回 `toast(message,type,duration)` |
| `createConfirmDialog(mount)` | 二次确认，返回 `confirm(message,options) → Promise<boolean>` |
| `AETHER_ICONS` / `registerIcons(map)` / `scopeSvgIds(svg, prefix)` / `icon(name, cls)` | 纯净通用 24×24 描边图标集 + 宿主扩展注册与 SVG ID 去重 |

## 9. 桥接产物（供宿主直接注入）

| 产物 | 全局名 | 内容 |
| :--- | :--- | :--- |
| `aether-motion.js` | — | `sampleIslandSpring`、`animateReorder`、`syncScrollRatio` 等 |
| `aether-conditional.js` | `AetherConditionalMotion` | 条件面板 / 行折叠 |
| `aether-autosave.js` | `AetherAutoSave` | `createAutoSaveManager` |
| `aether-geometry.js` | `AetherGeometry` | 缩放 / 拖拽纯函数 |
| `aether-icons.js` | `AetherIcons` | 图标路径表 |
| `aether-scrollbar.js` | `AetherScrollbar` | `installOverlayScrollbar` |
| `aether-feedback.js` | `AetherFeedback` | Toast / Confirm 工厂 |

## 10. 版本契约

- `manifest.json` 的 `version` / `theme` / `files` 是宿主校验依据。
- 宿主应记录所消费产物的 SHA-256；Aether 版本变化时重新校验。
- 单主题产物请求另一主题会回退到构建主题，不会产生半套配色。

## 11. Console 当前消费

Console `3.2.0-beta1` 使用 3 份单主题产物：`aether-tokens.css`、`aether-components.css`、`aether-docked-runtime.js`（16 个旧桥接已去重合并，全部纳入 `manifest.json` SHA-256 校验）。

### 2.2 公共控制器导出（`dist/*/aether-ui.esm.js` / `aether-ui.iife.js`）

- `installAuraDialogs(root, { selector, getAnchor, className, inset })`：自动升级宿主内原生 `<dialog>` 为流动炫光 + 局部窗口模糊 + 宿主边界自适应弹窗（`createAetherConsole` 已默认安装）。
- `createNavSlider` / `installHomeBarGesture` / `createLayoutCycler` / `installTitleLayoutCycle`：导航滑轨、Home 条手势与标题栏切档控制器。
