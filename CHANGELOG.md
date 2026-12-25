# Aether UI 更新日志

## 2.3.8 · 顶部通知（Toast）下移至内容舞台内部舒适间距 · 2026-12-26

- **顶部通知位置优化**：`.aether-console > .aether-toasts` 顶部锚点由 `calc(var(--aether-topbar-height, 64px) + 10px)` 调整为 `calc(var(--aether-topbar-height, 64px) + var(--aether-stage-top, 22px) + 16px)`，避免通知横幅紧贴或压在内容模块外框边缘，改为悬浮于内容舞台上沿内侧舒适留白处；独立浮窗态 `.aether-toasts` 同步调整为 `top: 24px`。

## 2.3.7 · 空闲 ↔ 状态环过渡升级为纯 GPU FLIP（零每帧回流、120fps 顺滑）· 2026-12-26

- 修复 `2.3.6` 动画槽宽 `width` 与 `filter: blur()` 引发每帧主线程布局回流导致的轻微卡顿：改为一次性提交最终布局，并对 `.aether-crumb`/`.aether-page-state` 及出入场元素全程使用纯 GPU 合成的 `transform: translate3d()` + `opacity` FLIP 动画，实现零回流 60–120fps 丝滑衔接。

## 2.3.6 · 空闲胶囊 ↔ 状态进度环 ↔ Face ID「✓」流体无缝形变动效 · 2026-12-26

- **新增 `.aether-status-slot` 流体容器与双向 WAAPI 形变动画**：
  - **空闲 → 状态环**：`空闲` 胶囊向左收束虚化，同时 28px 进度环从中心弹性绽放（`scale .54 → 1.08 → 1`），槽宽同步平滑过渡，右侧标题零跳动。
  - **状态环（含 Face ID `✓`）→ 空闲**：绿圈 `✓` 停留后向中心柔化收隐，槽宽同步弹性展开，同时 `空闲` 胶囊自左锚点丝滑舒展回位；手动中断任务亦享同等丝滑过渡。

## 2.3.5 · 默认「空闲」状态胶囊 + Face ID 风格任务完成「✓」过渡动效 · 2026-12-26

- **默认状态文案统一**：顶栏状态胶囊默认文案由 `Idle` 改为 `空闲`，与 Console 保持一致。
- **类 Apple Face ID 完成过渡动效**：任务到达 100% 或传入 `setThinking(false, { completed: true })` / `setTaskState({ status: 'completed' })` 时，进度环闭合为成功绿环并带轻微弹性缩放，同时内部绘制 `✓` 勾号动画，停留 1.45s 后柔和淡出切换回「空闲」胶囊。
- **体验台 AI 思考演示优化**：`examples/playground.html` 的启动 AI 思考任务到 100% 时触发完成「✓」动效并自动停止，不再无限循环。

## 2.3.4 · 体验台主题切换防缓存与 README 单入口整理 · 2026-12-26

- `examples/playground.html` 切换 Iris / Amber 时自动附带版本号查询参数（`v=2.3.4`），避免跨版本切换时命中浏览器旧版缓存导致排版异常。
- `README.md` 恢复单一「在线体验」入口（默认 Iris，页内一键切换 Amber）。

## 2.3.3 · 修复 `.aether-grid` 与 `.aether-page-head` 类名冲突 · 2026-12-26

- 修复 `2.3.0` 新增 12 栏栅格与水平页头时意外覆盖既有 `.aether-grid`（自适应卡片网格）和 `.aether-page-head`（纵向页头）导致体验台三栏卡片被压窄的问题：新 12 栏栅格改名为 `.aether-grid-12`，左右分栏模块页头改名为 `.aether-module-head`，保持既有类名 100% 向后兼容。

## 2.3.2 · Playground 支持 Iris / Amber 单主题产物一键切换 · 2026-12-26

- 修复 `examples/playground.html` 在单主题产物下点击 **Iris / Amber** 按钮被回退的问题：切换主题时自动加载对应的 `dist/iris/` 或 `dist/amber/` 单主题产物，并保留当前页面与明暗模式。
- `README.md` 同步补充 Iris 与 Amber 双主题在线体验入口。

## 2.3.1 · 顶栏玻璃胶囊、小屏面包屑、日志终端与悬浮球默认一致性对齐 · 2026-12-26

- **零视觉破坏地补齐 `createAetherConsole` 默认外壳细节**，使直接用 Aether UI 开发新脚本时开箱即与现有两个控制台保持完全一致：
  - 顶栏 `.aether-pill` 默认采用 30px 玻璃胶囊与绿点/暂停黄点柔环；小布局与竖屏态自动隐藏顶栏面包屑，仅在灵动岛态保留标题。
  - `.aether-log` 默认采用 `160px`（`.tall` `236px`）高度、内凹浮雕阴影与「暂无运行日志」空态提示。
  - 新增 `--aether-orb-ink: #ffffff`，确保 Iris 与 Amber 悬浮球文字始终保持高对比纯白。

## 2.3.0 · 公共设计系统净化与双端共享特性融合 · 2026-12-26

- **剥离单一业务泄漏，保持核心纯净**：
  - 新增 `registerIcons(map)` 与 `scopeSvgIds(svg, prefix)`，从 `AETHER_ICONS` 移出业务专属图标（`room`、`reservationRule`、`refund`、`endSale`、`marketing`、`package`、`batchOps`、`singleOps`、`modeSwap`），补充通用图标 `calendar`、`user`、`eye`、`eyeOff`。
  - 清理 `docked.js` 中的 `merchant-shortcut` 与硬编码 `Iris` 字样，改用 `aether-topbar-shortcut` 与动态主题名。
  - 移出未在生产脚本中使用的业务向原语（`createKeywordFields`、`createCountedInput`、`createImageGrid`），保留通用原语。
- **侧边栏展开/缩回彻底解耦 + 稳定毛玻璃**：
  - `createAetherConsole` 新增 `.aether-nav-stack` 与 `.aether-nav-collapsed-rail`，展开分组不再导致缩回态图标下移；锁定 `--aether-rail-blur: 20px` 避免切换/滚动时毛玻璃跳变；统一实体激活胶囊与分组折叠箭头。
- **日历与时间选择器家族大统一**：
  - `createDateRangePicker` / `createDateTimePicker` / `createDateTimeRangePicker` 新增 `timeZone` 选项、窄屏自动堆叠（`data-layout="stack"`）与默认 `data-aether-no-spring`。
  - `createTimePicker` 新增 `minuteStep`（支持 10 分钟等步长）与 `minTime`/`maxTime` 动态边界（`setBounds()`）。
- **公共动效、UI 版式与 Amber Token 补齐**：
  - 原生内置 iOS 顶部下拉 Toast 横幅（`toastPlacement: 'top' | 'bottom'`，默认 `'top'`）、折叠防 3D 阴影裁切、`installSlowTextSelection` 横向溢出慢选交互，并在 `aether-docked-runtime.js` 导出 `AetherDepth` 与 `AetherResponsive`。
  - 沉淀双端共享的 12 栏栅格、模块页头、总览卡片、状态横幅与弹窗表单样式，并补齐 `amber` 主题 light/dark 禁用态按钮 Token。

## 2.2.22 · 日历/时间弹窗方向感知展开动效（向上弹出从下往上揭开）· 2026-12-24

- **`createDateRangePicker` / `createTimePicker` / `createDateTimeRangePicker` 弹窗支持方向感知**：
  - 在 `open()` 显示前预计算 `data-placement="top" | "bottom"`，并在 `positionAnchoredPopup` 精确定位后同步校正。
  - 下方空间充足时保持从上往下揭开（`inset(0 0 100% 0 round 22px)` → `inset(-36px round 22px)`）；下方空间不足需向上弹出时（`[data-placement="top"]`），改为从下往上揭开（`inset(100% 0 0 0 round 22px)` → `inset(-36px round 22px)`），关闭时亦从上往下原路收回。
  - 非 inline 的 `createTimePicker` 同步挂载 `is-popup`，共享同一套双向展开/收回动效。

## 2.2.21 · 统一导出 AetherWidgets 日期/时间选择器（含 seconds 可选）· 2026-12-24

- **`aether-docked-runtime.js` 导出 `AetherWidgets`**：Docked 宿主（如来客 Console）与独立控制台共享同一套公共选择器组件（`createDateRangePicker`、`createTimePicker`、`createDateTimePicker`、`createDateTimeRangePicker`）。
- **`createDateTimeRangePicker` 支持 `seconds` 开关（默认 `true`）**：传 `seconds: false` 时展示时/分两列（`HH:mm`），同时满足商品优惠券（时分秒）与日期规则售卖日期（时分）场景。
- **`trackAnchoredPopup` 兼容 `.aether-content, .content` 滚动容器**：确保 Docked 宿主滚动时弹窗自动跟随与越界收起。

## 2.2.20 · 日历控件免按压回弹（data-aether-no-spring 退出弹簧反馈）· 2026-12-19

- `installSpringControls` 的按钮匹配新增 `[data-aether-no-spring]` 排除：带该属性或位于其内的按钮不再进入按压弹簧/属性缩放流程（键盘与指针均跳过），供宿主脚本为日历触发框、日期格等控件保留纯渐隐渐显交互。
- 保持既有 Aether 按钮按压回弹不变；仅命中显式退出标记的控件。

## 2.2.19 · 侧栏在线圆点柔环/收回节奏统一、二级菜单阴影裁切与切换窗口防闪 · 2026-12-17

- **侧栏底部在线圆点不再延迟突起**：`.aether-dot-live` 固定为不可压缩等比圆点（`flex:0 0 7px`、`min-width/min-height`、`aspect-ratio:1/1`、`overflow:visible`），并改用与来客一致的 3px 柔环（`0 0 0 3px var(--aether-success-soft)`）；导航运行圆点 `.aether-nav-item.task-running::after` 同步加固并加柔环。
- **侧栏展开/收回节奏统一**：品牌文字、导航文字与底部状态/网址统一同样的透明度与位移动画；收回时统一加速为 `opacity 240ms` + `transform 280ms` 并同步左移，避免底部网址最后消失。
- **修复二级菜单方角阴影**：展开的分支 `::details-content` 与 `.aether-nav-branch-body` 取消裁切（`overflow: visible`），折叠态显式保留 `overflow-clip-margin: 18px`，与来客 Console 的修复一致。
- **修复切换窗口/布局时菜单图标右闪**：布局与拖拽过渡期间，竖屏隐藏抽屉直接 `display:none`，杜绝隐藏侧栏在窗口位移动画中描边闪现。

## 2.2.18 · 默认窗口宽度与菜单/侧栏字体对齐来客 Console · 2026-12-17

- **默认窗口宽度对齐来客 Console**：`AETHER_GEOMETRY.widths` 三档宽度统一为 `1180 / 780 / 460px`（原小窗 `420px`，与 `AETHER_WINDOW_SIZES.small` 的 `460×760` 网格一致），消除小窗初始化与拖动/吸附尺寸不一致。
- **侧栏菜单字体对齐来客 Console**：品牌眉题 `11px/600/.035em`、品牌名 `18px/650/-.02em`、导航项 `13px/500`。
- **侧栏底部状态/署名对齐来客 Console**：状态行 `11px/400/1.6`，署名行 `10.5px/400/1.8`，加粗作者名沿用 `--aether-muted` 与 `700` 字重。
- **侧栏展开自动恢复当前模块路径**：桌面悬停图标栏或竖屏抽屉展开时，自动展开包含当前活动页的分组路径，使一级分组与当前模块同时可见并高亮（对齐来客 `restoreActiveNav`）；移出后仍全部折叠并回到顶部。

## 2.2.17 · 标题栏状态圆点/工作进度圈与总览眉题对齐来客 Console · 2026-12-17

- **标题栏状态圆点防裁切修复**：将状态胶囊圆点 `.aether-pill-dot` 固定为不可压缩的等比圆点（`flex: 0 0 7px`、`min-width/min-height`、`display:inline-block`、`overflow:visible`），并为 `.aether-page-state` 增加来客同款灰/绿/琥珀状态圆点与 3px 柔环。
- **拟物化状态胶囊与工作进度圈**：空闲状态圆点改为绿色 `#10b981` + 柔环；工作态进度圈对齐来客 Console 的拟物化浅/深圆底、轨道与描边，以及运行状态填充色相循环动效（遵循 `prefers-reduced-motion`）。
- **总览眉题圆点原语**：新增 `.aether-eyebrow-dot` 强调色圆点 + 4px 强调色柔环，Playground 眉题同步展示。
- **二级弹窗交互修复**：`dialog.aether-aura-dialog` 显式设置 `pointer-events:auto`，修复对话框直接挂载于 Shadow DOM 根节点时继承 `:host{pointer-events:none}` 导致按钮/输入框点击穿透的问题。
- 合并本周期已完成但尚未发布的日志坞同步优化（自动贴底、底部双栏宽度适配）、横向景深切页方向与拖拽抓取指针优化、Amber 主题日志坞独立 token。

## 2.2.16 · 侧栏导航项支持自定义 `iconSvg` 矢量图标 · 2026-12-16

- `createAetherConsole` 的 `pages` 树节点新增可选 `iconSvg` 字段，允许宿主传入自定义矢量图标（如各平台纯图形 Logo SVG），与内置图标共享 `.aether-ico` 居中对齐及主题强调色联动。

## 2.2.15 · 日历弹窗接入瀑布流展开/缩回动效 · 2026-12-16

- 为 `.aether-calendar-panel.is-popup` 接入与下拉选择框一致的 `clip-path` 瀑布流垂直展开/缩回动效（`inset(0 0 100% 0 round 22px)` ↔ `inset(-36px round 22px)`，`allow-discrete` + `@starting-style`），保持无缩放、无淡入淡出且尊重 `prefers-reduced-motion`。

## 2.2.14 · 根治刷新/切页时左侧菜单突然闪现再缩回的问题 · 2026-12-16

- `createAetherConsole` 初始渲染即根据 `layout` / 初始宽度写入 `.portrait` 与 `.is-booting` 过渡抑制类，待首帧几何定位完成后通过双 `requestAnimationFrame` 解除 `.is-booting`，彻底消除刷新页面或切换账号重载时侧边栏抽屉/图标栏触发 420ms 过渡动画闪现并缩回的顽疾。

## 2.2.13 · 修复侧栏 `railEl.inert` 残留导致悬停/点击失效及卡片标题图标换行 · 2026-12-16

- 修复 `createAetherConsole` 从竖屏/小布局切回桌面宽布局时 `applyGeometry()` 未同步清除 `railEl.inert` 导致左侧菜单栏间歇性无法悬停和点击的问题。
- 修复 `.aether-card-title` 缺少 `inline-flex` 导致 `.aether-ico` 单独换行的问题，并将卡片标题图标默认着色为 `var(--aether-accent)`（对齐来客操作台主题色图标规范），同时为 `.aether-btn` 增加 `white-space: nowrap`。

## 2.2.12 · 支持自定义全局快捷键与悬浮球初始偏移 · 2026-12-15

- `createAetherConsole` 的 `hotkey` 选项支持对象配置 `{ alt, shift, ctrl, meta, code, key, label }`（默认 `true` 保持 `Alt+Shift+L` 完全兼容，`false` 禁用），关闭按钮 `title` 自动同步快捷键提示，解决多控制台同域共存时的快捷键冲突。
- `createAetherConsole` 新增可选 `ballPos` 初始位置覆盖项，便于同域多控制台错开默认悬浮球位置。

## 2.2.11 · 修复 ESM/IIFE 产物缺少 `installIslandRestoreGesture` 导致页面空白 · 2026-12-15

- 将 `src/shell/docked-island.js` 加入 `scripts/build.mjs` 的 `moduleOrder` 并在 `exportsList` 中导出 `installIslandRestoreGesture`，修复 `createAetherConsole` 初始化时抛出 `ReferenceError` 导致内容区未渲染的问题。

## 2.2.10 · 灵动岛公共按压回弹与释放丝滑回窗手势 · 2026-12-15

- 新增公共手势 `installIslandRestoreGesture`（`src/shell/docked-island.js`，同步导出至 `AetherMorph` 与 `createAetherConsole`）：在灵动岛空白区域按下时立即触发下陷反馈（`scale: 0.955`），移出则平滑回弹取消；释放瞬间直接衔接压缩态矩形进入回窗弹簧形变（`animateMinimized(false, { fromRect })`），不干扰按钮及其他交互控件区域。

## 2.2.9 · 补充标签/关键词项删除渐隐动画 · 2026-12-14

- 为 `createTagEditor` 补充新增渐显与删除渐隐动画（复用 `animateRowFold` + `resizeConditionalContent`），与 `createKeywordFields` 及 Console 关键词删除动效保持一致。

## 2.2.8 · 清理历史审计与旧版阶段文档，净化仓库目录 · 2026-12-14

- 移除过期的历史审计、阶段规划与补丁文件（`IMPLEMENTATION-STATUS-1.5.md`、`IRIS-ALIGNMENT-PLAN.md`、`PARITY-AUDIT-laiKe-3.0.md`、`PERFORMANCE-1.5.md`、`ROADMAP-2.0.md`、`console-iris-integration.patch`），`docs/` 仅保留现行 `API.md`、`DESIGN-LANGUAGE.md`、`THEMING.md`。

## 2.2.7 · 移除卡片内部背景光晕，保持卡片纯净通透 · 2026-12-14

- 移除 `aura.css` 中 `.aether-thinking::after` 透在卡片内容背后的彩色光晕层，并取消 `playground.html` 概览卡片自身的 `aether-thinking` 叠加，炫光统一聚焦在窗口外缘、灵动岛、3D 悬浮球与二级弹窗。

## 2.2.6 · 炫光光谱全面对齐 Console 七彩暖色全光谱 · 2026-12-14

- 将 `structure.css` 与 `tokens/aura.js` 中的 `--aether-aura-spectrum`（粉红/暖橙/鹅黄/薄荷绿/天青/靛蓝/紫罗兰）与 `--aether-aura-glow` 全面对齐 Console 的七彩暖色全光谱，窗口、灵动岛、悬浮球与二级弹窗默认呈现与 Console 完全一致的流光色彩。

## 2.2.5 · 修复单主题产物下运行时切换 Amber/Iris 不生效 · 2026-12-14

- 修复 `createAetherConsole` 中 `applyResolvedAttributes` 跳过 `iris` / `amber` 动态样式注入的问题：改为依据 `AETHER_BUILT_THEMES` 判断，在 `dist/iris/` 产物下调用 `setTheme('amber')`（或反之）时自动注入对应主题 CSS，切换立即生效。

## 2.2.4 · 对齐 Console 双层 Rotor/Spinner 炫光结构，根治偏心与断层 · 2026-12-14

- `createAetherConsole` 的 `#islandAura` 改用与 Console 一致的双层 `.aether-island-aura-rotor`（0×0 中心旋转锚点）+ `.aether-island-aura-spinner`（静态 `-50%` 居中）结构，并将 `.aether-island-aura-halo` 外扩至 `inset: -14px`（灵动岛态 `-10px`），彻底消除窗口缩放/竖屏时的炫光偏心与裁切断层。

## 2.2.3 · Playground 二级弹窗懒挂载修复视觉基线 · 2026-12-14

- `examples/playground.html` 的二级炫光弹窗改为首次点击时懒挂载，避免关闭态 `<dialog>` 内的输入框影响双主题视觉基线采集。

## 2.2.2 · 对齐全局按键回弹、回到顶部材质与二级弹窗标准结构 · 2026-12-14

- **全局按键回弹**：`installSpringControls` 默认选择器扩展覆盖全部原生按钮、回到顶部胶囊、下拉选项与分段按钮，并在 `core.css` 补齐 `[data-aether-pressed]` 三档按压缩放态。
- **右下角回到顶部按钮**：`.aether-to-top` 对齐 Console 最新 14px 圆角悬浮材质，新增 `hover` 抬升微动效与按压弹簧回弹。
- **二级弹窗标准结构**：`components.css` 新增 `.aether-dialog-head` / `.aether-dialog-body` / `.aether-dialog-footer` / `.aether-dialog-actions`，`dialog.aether-aura-dialog[open]` 默认弹性纵向布局。
- **Playground 演示补全**：`examples/playground.html` 新增「二级炫光弹窗」与「确认弹窗」交互入口，可直接体验小窗口边界自适应与全局回弹。

## 2.2.1 · 修复窗口缩放与切档时炫光断层与滞后 · 2026-12-14

- 修复 `createAetherConsole` 中 `syncAuraPosition` 在 `.is-resizing` / `.layout-transition` 期间冻结 `--aether-aura-size` 导致放大/缩小窗口时炫光出现断层的问题，改为对齐 Console 的实时计算公式 `Math.ceil(Math.hypot(width + 48, height + 48) * 1.06)`。
- 在 `.is-resizing` 与 `.layout-transition` 期间均保持 `requestAnimationFrame` 连续跟踪，确保炫光始终紧贴窗口四边移动。

## 2.2.0 · 正式版 · 2026-12-14

- 由 `2.2.0-beta1` 晋级转正：提供单份去重 `aether-docked-runtime.js`、宿主边界自适应与流动炫光二级弹窗（`createAetherConsole` 默认接入）、净化版 `docked.js`、细粒度 CSS 导出、`components.css` 纯度棘轮（`hex ≤ 9`）与完整脚本接入模板 `examples/full-app-userscript.user.js`。

## 2.2.0-beta1 · 2.2 预发布验收版 · 2026-12-14

- 整合 2.1.x 全量演进进入 2.2 Beta 验收：统一去重 `aether-docked-runtime.js`、宿主边界自适应流动炫光二级弹窗、`createAetherConsole()` 默认接入 `installAuraDialogs`、`docked.js` 彻底净化、组件层纯度棘轮收紧（`hex ≤ 9`）、细粒度 CSS 导出与零外壳 CSS 完整脚本模板。

## 2.1.11 · 纯度棘轮收紧与组件样式导出补齐 · 2026-12-14

- 收紧 `tests/contracts/purity-baseline.json` 中 `components.css` 的 `hex` 上限（26 → 9，仅保留纯白高光/文字）。
- `package.json` 的 `exports` 补齐 `./components.css`、`./iris/components.css`、`./amber/components.css` 细粒度导出。

## 2.1.10 · 浏览器门禁依赖锁定 · 2026-12-13

- 新增开发依赖 `playwright-core@1.60.0`（与 Console 同版本）并提交 `package-lock.json`，`test:visual` / `test:visual:amber` / `test:browser` 可直接运行。
- 验证：Iris / Amber 各 126 值 × 明暗视觉基线通过，浏览器场景全部通过。

## 2.1.9 · 合并去重 Bridge 产物、日志坞/弹窗背景 Token 化与完整脚本模板 · 2026-12-12

- 将 16 个分散的 `aether-*.js` 桥接产物合并为单份去重的 `dist/<theme>/aether-docked-runtime.js` 并纳入 `manifest.json` 哈希校验，彻底消除 `geometry.js`（4 份）、`spring.js`（2 份）、`scroll-ratio.js`（2 份）重复打包。
- 将 `.aether-log-dock` 与 `dialog.aether-aura-dialog::backdrop` 的硬编码色值收敛至 `structure.css` 的语义 token（`--aether-log-dock-*`、`--aether-dialog-backdrop`），收紧 `components.css` 纯度棘轮（hex 35→26、rgba 41→34）。
- 新增 `examples/full-app-userscript.user.js` 完整脚本接入模板（零手写外壳 CSS，涵盖多页导航、原生 `<dialog>` 炫光弹窗、Toast/Confirm、LogDock 与状态持久化）。

## 2.1.8 · 公共导出补齐、主壳默认炫光弹窗与 docked 净化 · 2026-12-12

- `dist/*/aether-ui.esm.js` 与 `aether-ui.iife.js` 补齐 `installAuraDialogs`、`createNavSlider`、`installHomeBarGesture`、`createLayoutCycler`、`installTitleLayoutCycle` 导出，与 `src/index.js` 保持一致。
- `createAetherConsole()` 默认挂载 `installAuraDialogs(shadow, { getAnchor: () => consoleEl })` 并在 `destroy()` 清理，新脚本接入开箱即享宿主边界自适应与流动炫光二级弹窗。
- 净化 `renderDockedShell`：将硬编码的 `life.douyin.com 已连接` 改为 `statusText` 入参，渐变 ID 改为 `islandGradientId` / `ballGradientId`（默认 `aetherIslandGrad` / `aetherBallGrad`）。

## 2.1.7 · 二级弹窗自适应宿主窗口边界 · 2026-12-12

- `installAuraDialogs` 新增宿主窗口可用宽高计算（默认 `inset: 16`）并写入 `--aether-aura-max-width` / `--aether-aura-max-height`，同时通过 `ResizeObserver` 监听宿主窗口尺寸变化实时同步。
- `.aether-aura-dialog` 增加基于宿主窗口边界的 `max-width` / `max-height` 约束：大/中窗口保持原尺寸，小窗口或窄窗口下自动缩小到宿主边界内，不再左右/上下溢出。

## 2.1.6 · 二级弹窗流动炫光与完整过渡动画 · 2026-12-12

- `installAuraDialogs` 与 `.aether-aura-dialog*` 样式与确认弹窗（`createConfirmDialog`）完全对齐：脚本窗模糊（`blur(8px) saturate(125%)` + 宿主窗口 `clip-path`）、四边旋转流动炫光（`.aether-aura-dialog-aura` + `aether-aura-rotate` + 底部辉光）、宿主居中定位、以及 `opacity` + `translateY(8px) scale(.96)` 进出场过渡动画（含 `@starting-style` 与 `prefers-reduced-motion`）。
- 补充 `MutationObserver` 监听 `open` 属性，确保在各类宿主环境下稳定触发增强。

## 2.1.5 · 弹窗整圈炫光 · 2026-12-12

- 二级弹窗改用多层光谱阴影：整圈边框同时发光（粉/紫/蓝按确认弹窗的光谱色），不再只有一角。
- 背景模糊继续只覆盖宿主窗口。
- 移除环形描边与内部光晕元素，减少节点与重绘。

## 2.1.4 · 弹窗复用确认弹窗炫光 · 2026-12-12

- 二级弹窗的炫光结构/参数与确认弹窗完全一致：`--aether-aura-spectrum` 光晕 + 底部辉光 + 白色 surface。
- 背景模糊改为只覆盖宿主窗口：`::backdrop` 使用窗口矩形 clip-path，脚本窗口外的网页保持清晰。
- 移除上一版环形描边。

## 2.1.3 · 弹窗炫光改为环形光谱 · 2026-12-12

- 二级弹窗改用旋转的环形光谱：清晰的彩虹描边 + 模糊同色光晕，沿边框同时呈现多种颜色，和窗口运行态的外框炫光一致。
- 光晕/描边均受 reduced-motion 保护。

## 2.1.2 · 炫光弹窗对齐确认弹窗 · 2026-12-12

- 二级弹窗的炫光改为与确认弹窗同一套结构：透明 dialog + 白色 surface + 模糊光谱光晕，颜色使用 `--aether-aura-spectrum`。
- 光晕范围/强度按确认弹窗校准；弹窗仍以宿主窗口为中心。

## 2.1.1 · 全局炫光弹窗 · 2026-12-12

- 新增 `installAuraDialogs(root,{selector,getAnchor})` 与 `aether-aura-dialog.js` 桥接：任意原生 `<dialog>` 打开时自动获得模糊背景、彩虹炫光边框，并以宿主窗口为锚点居中。
- 新增 `.aether-aura-dialog*` 样式；确认弹窗背景同步加入模糊。
- Console 的账号选择/库存弹窗等所有二级 `<dialog>` 统一接入。

## 2.1.0 · 稳定版 · 2026-12-12

2.1 系列收敛完成：

- 外壳：Markup/挂载、拖拽、八向缩放、光晕几何、灵动岛形变、球飞行全部公共化；新增 Home 条手势、标题往返切档、切档保留高度。
- 交互：`installSpringControls` 支持属性名/选择器/按压目标/档位/开关/复选；新增 `installDecoupledSelects` 独立产物。
- 导航：新增 `createNavSlider` 滑轨控制器。
- 日志坞：采用 Console 的紧凑设计（标题/提示、时间戳裁剪、滚动同步、动态日志源），替换旧的通用样式。
- 产物：Iris/Amber 双主题、ESM/IIFE、14 个桥接、`manifest.json`；purity/contrast/parity/视觉基线全部通过。

## 2.1.0-alpha28 · 日志坞改为 Console 设计 · 2026-12-12

- `createLogDock` 重写为 Console 的紧凑日志坞：标题/提示头、时间戳裁剪、相对滚动同步、`setSource` 动态绑定；支持 `classes`/`id`/`linesId` 宿主覆盖。
- 样式替换为 Console 的浅/深色渐变、20px 圆角与阴影；`aether-auto-dock` 仍负责浮层定位。
- 新增 `dist/<theme>/aether-log-dock.js` 桥接；Console 删除外壳里的静态日志坞标记，改为运行时用 Aether 创建（保留 `.log-dock` 类名）。
- purity 基线记录本次设计移植的 +6 rgba / +9 hex 例外。

## 2.1.0-alpha27 · 导航滑轨控制器 · 2026-12-12

- 新增 `createNavSlider({navEl,getAnchor,isPaused})` 与 `dist/<theme>/aether-nav.js` 桥接：单滑块定位、布局坐标、details 折叠锚点、剩余时长补间与取消。
- Console 删除本地滑轨实现（约 100 行），`motion/navigation.js` 252 → 167 行；滑轨 keyframes 门禁保持一致。

## 2.1.0-alpha26 · 下拉增强独立产物 · 2026-12-12

- `installDecoupledSelects` 从 `primitives.js` 抽到 `src/shell/decoupled-selects.js`，新增 `dist/<theme>/aether-selects.js` 桥接。
- Console 删除本地下拉增强实现，改为调用公共安装器；`motion/controls.js` 174 → 53 行。

## 2.1.0-alpha25 · 开关/复选可配置 · 2026-12-12

- `installSpringControls` 新增 `switchSelector` / `switchKnob` / `switchStartScale` / `checkboxMark` / `checkboxAttribute` / `checkboxUncheckMs`，返回值附带 `uncheck(input)`。
- `triggerCheckboxUncheck` 支持自定义标记与属性名；默认行为不变。
- Console 的开关与复选取消改为调用公共安装器，`motion/controls.js` 215 → 174 行。

## 2.1.0-alpha24 · 按压安装器可配置 · 2026-12-12

- `installSpringControls(root, options)` 新增 `attribute`（按压属性名）、`selector`（按压目标选择器）、`radioSelector`、`pressTarget`、`tierFor`、`attributeValue`、`scaleFrame`。
- 默认行为不变；宿主可保留自己的属性名与业务选择器。Console 的按压逻辑改为调用该安装器。

## 2.1.0-alpha23 · Home 条手势与标题切档公共化 · 2026-12-12

- 新增 `installHomeBarGesture`：点按收起、上滑跟手、限制在内容区底边、到边立即收起。
- 新增 `createLayoutCycler`（小↔中↔大往返）与 `installTitleLayoutCycle`。
- Aether 自己的控制台也接入 Home 条与标题双击切档；`setLayout` 切换档位时保留当前高度。
- Console 改为调用这些公共实现，删除本地手势代码。

## 2.1.0-alpha22 · 底部 Home 条 · 2026-12-12

- Docked 外壳模板新增底部居中 `home-bar`（iOS 全面屏手势条），供宿主实现点按/上滑回到灵动岛。
- DOM 契约新增 `homeBar` 元素；默认无样式，由宿主主题定义。

## 2.1.0-alpha21 · 光晕旋转层 · 2026-12-12

- Docked 外壳模板为光晕增加 `island-aura-rotor` 包装：旋转作用在包装层，模糊光谱保持静态，浏览器可缓存模糊纹理，恢复 Console 原始光谱观感的同时稳定 60fps。
- 同步放大范围（Console 侧 `spread:48/scale:1.06`）。

## 2.1.0-alpha20 · 光晕几何可扩展 · 2026-12-12

- `computeWindowAuraGeometry` 新增 `spread` 与 `scale` 参数：宿主可放大光晕范围而不影响默认调用。
- Console 使用 `spread:48, scale:1.06` 让暖色光晕覆盖更宽；配合无滤镜的径向层，持续 60fps。

## 2.1.0-alpha19 · Docked 悬浮球飞行控制器 · 2026-12-12

- 新增 `createDockedBallFlight`：窗口 ↔ 悬浮球双轨飞行、球的 reveal 关键帧、光晕匹配动画、焦点与 inert 收尾全部公共化。
- 新增 `dist/<theme>/aether-ball.js` 桥接；Console 的 `animateWindowToBall` 改为调用控制器，几何文件删除本地飞行实现。
- 行为验证：WAAPI keyframes 逐字节一致 + 暂停实例逐帧一致。

## 2.1.0-alpha18 · Docked 灵动岛形变控制器 · 2026-12-12

- 新增 `createDockedIslandMorph`：窗口 ↔ 灵动岛的两段式 tuck/bloom、按压反馈、取消与收尾，全部由公共控制器实现。
- 新增 `dist/<theme>/aether-morph.js` 桥接；Console 的 `animateMinimized` 改为 12 行适配层，`shell/island.js` 删除 morph 状态与取消函数。
- 行为验证：WAAPI keyframes 逐字节一致 + 暂停实例逐帧（0/80/160/240/320/400ms）一致。

## 2.1.0-alpha17 · 八向缩放控制器 · 2026-12-12

- 新增 `installWindowResize({consoleEl, shadow, handles, state, width, ...callbacks})`：八个手柄的按下/拖动/释放、宽度预览、布局滞回、高度调整、双击边缘切档与过渡收尾全部由公共控制器实现。
- 新增 `dist/<theme>/aether-resize.js` 桥接；Console 只保留 `uiState`、宽度状态对象与副作用回调。
- Console `test:resize` 覆盖八个手柄终态（0px 差异）；snapshot/parity/E2E/aura/drag/perf 全绿。

## 2.1.0-alpha16 · 光晕几何与可见性公共化 · 2026-12-12

- 新增 `computeWindowAuraGeometry(rect,{minimized,portrait})` 与 `isWindowAuraVisible(state)`，随 `aether-geometry.js` 导出。
- Console 的光晕同步改用公共判定与几何；新增 `test:aura` 强制运行态对照 beta104 的光晕矩形/圆角/主题/尺寸（0 差异）。

## 2.1.0-alpha15 · 缩放数学公共化 · 2026-12-12

- 新增 `resolveResizeLayout`（三档滞回阈值）、`computeResizeMaxWidth`（居中/锚边）、`computeResizeMaxHeight`，随 `aether-geometry.js` 导出。
- Console 八向缩放改为调用这些纯函数；新增 `test:resize` 对照 beta104 的八个缩放终态（0px 差异）。

## 2.1.0-alpha14 · 窗口拖拽控制器 · 2026-12-12

- 新增 `installWindowDrag({consoleEl, handleEl, getState, onMove, onEnd})`：标题栏拖拽、按钮排除、最小化保护与边界钳制，宿主通过回调保留状态副作用。
- 新增 `dist/<theme>/aether-drag.js` 桥接；Console 拖拽逻辑改为调用该控制器。
- 新增 3 项拖拽单元测试；Console 侧新增 `test:drag` 对照 beta104 的拖拽终态。

## 2.1.0-alpha13 · 炫光关键帧进入组件层 · 2026-12-12

- `@keyframes aether-aura-rotate` 从 `aura.css` 移到 `components.css`：只消费组件层的宿主（Console）现在也能播放炫光旋转，确认弹窗外发光恢复。
- 该缺失此前未被发现，因为 Console 快照没有比较 `transform/animation/opacity`；Console 侧已补齐这些属性。

## 2.1.0-alpha12 · Docked 外壳挂载器 · 2026-12-12

- 新增 `mountDockedShell(shadow, options)`：渲染外壳并返回元素引用（console/nav/content/topbar/crumb/pageState/runPill/islandAura/ball 等），宿主不再自己维护 id 列表。
- 新增 `DOCKED_SHELL_REFS` 公开契约；Console `window.js` 从 28 行降到 **18 行**。

## 2.1.0-alpha11 · Toast 行高与消息类修复 · 2026-12-12

- Toast 恢复 1.5 行高，并补回 `aether-toast-msg` 类，文字排版与 Console 基线一致。
- Aether 默认 aura 仍保持蓝紫；Console 在宿主侧覆盖 `--aether-aura-*` 为自己的暖色光谱，确认弹窗/灵动岛/悬浮球共用。
- Console 侧同步修复样式快照只比较四个页面、遗漏 confirm/toast/winButtons/minimized 区块的问题。

## 2.1.0-alpha10 · Docked 外壳模板 · 2026-12-12

- 新增 `src/shell/docked.js` 的 `renderDockedShell`：为「已有自己布局 CSS」的宿主提供静态侧栏外壳模板，输出与 Console 完全一致的 DOM/id/类名。
- 新增 `dist/<theme>/aether-docked.js` 桥接；Console 的 `window.js` 改为调用该模板，外壳 Markup 由 Aether 统一维护。
- 模板参数：品牌、快捷入口、双渐变、日志坞/浮动操作文案、悬浮球文案、布局与开合状态。
- 新增 3 项模板契约测试（DOM 契约、状态映射、渐变与文案）。

## 2.1.0-alpha9 · 窗口控制按钮组件化 · 2026-12-12

- `.aether-win-btn` 从 `core.css` 迁到 `components.css`（组件层），并按 Console 计算值对齐：文字色、`display:grid`、`padding 1px 6px`、`background/transform/box-shadow 160ms`。
- Console 可直接用 `aether-components.css` 获得窗口按钮样式，无需 shell 布局 CSS；Console 已切换类名并删除本地基类，快照 1,886 条目 0 差异。

## 2.1.0-alpha8 · 悬浮球飞行帧纯函数 · 2026-12-12

- 新增 `computeBallTransitionFrames({frame, ball, minimized, borderRadius})`：窗口 ↔ 悬浮球飞行的起止关键帧，随 `aether-geometry.js` 导出。
- Console 的 `ballTransitionFrames` 改为调用公共函数；新增 2 项飞行帧测试。

## 2.1.0-alpha7 · Amber 视觉基线与双主题 Playground · 2026-12-12

- `examples/playground.html` 支持 `?theme=amber`：按查询参数动态加载 `dist/amber`，用于 Amber 截图与 QA。
- 新增 `tests/contracts/amber-visual-baseline.json`：Amber 明暗各 126 个计算值（token + 组件 + 过渡），与 Iris 同等覆盖。
- `npm run test:visual` 默认 Iris，`npm run test:visual:amber` 对照 Amber；两条基线均通过。
- 说明：Amber 的 stage/card/elevated 层次、语义色与对比度现在都有逐值锁定的回归证据。

## 2.1.0-alpha6 · 公共 API 索引 · 2026-12-12

- 新增 `docs/API.md`：产物布局、引入方式、主题/模式、外壳选项与返回 API、组件工厂、动效、几何、桥接产物、版本契约、Console 当前消费清单。
- README 增加 API 索引入口；无运行时变更。

## 2.1.0-alpha5 · 反馈组件工厂桥接 · 2026-12-12

- 新增 `dist/<theme>/aether-feedback.js`，导出 `createToastManager` 与 `createConfirmDialog`。
- Console 的 toast/confirm 逻辑改为调用公共工厂，宿主 Markup/类名不变；`host.js` 从 87 行降到 14 行。

## 2.1.0-alpha4 · 滚动条安装器公共化 · 2026-12-12

- `installOverlayScrollbar` 支持 `thumbSelector` / `dragClass` 参数，并新增 `render(scrollTop)` 与 `hide()` 返回值，便于宿主保留自己的类名与滚动同步。
- 新增 `dist/<theme>/aether-scrollbar.js` 桥接；Console 的滚动条改为调用公共安装器，行为不变。

## 2.1.0-alpha3 · 图标集公共化 · 2026-12-12

- `AETHER_ICONS` 扩到 48 个，其中 Console 的 40 个图标路径**逐字对齐**（同名覆盖、缺失补齐），Aether 独有图标保留。
- 新增 `dist/<theme>/aether-icons.js` 桥接；Console 的 `ICONS` 改为只读公共路径表，`icon()` 的 Markup 与类名不变。
- Console 新增图标契约测试：40 个路径与冻结值逐字节比较。

## 2.1.0-alpha2 · 拖拽边界纯函数 · 2026-12-12

- 新增 `computeDragPosition`：窗口拖拽的水平 160px 可见与标题栏不出屏约束，随 `aether-geometry.js` 桥接导出。
- Console 拖拽改为调用公共函数；新增 2 项拖拽边界测试。

## 2.1.0-alpha1 · 窗口几何纯函数 · 2026-12-12

- 新增 `src/shell/geometry.js`：`AETHER_WINDOW_SIZES` 与纯函数 `computeResizeGeometry`，把三档尺寸、八向缩放、居中对称与边界钳制从 Console 抽到公共层。
- 新增 `dist/<theme>/aether-geometry.js` 桥接产物，Console 的 `ensureGeometry` 改为调用该函数；原 8 向 + 居中测试改为直接测试公共函数。
- 行为与 Console beta104 完全一致（测试断言未改）。

## 2.0.2 · Amber 示例脚本 · 2026-12-12

- 新增 `examples/amber-userscript.user.js`：直接加载 `dist/amber` 的打印类脚本示例，演示单主题产物的 `createAetherConsole`、组件与 Toast。
- 示例中显式 `theme:'amber'`；单主题产物会把另一主题请求回退到 amber。
- 无运行时变更。

## 2.0.1 · Toast 容器对齐 Console · 2026-12-12

- `.aether-toasts` 对齐 Console：`gap 7px`、`z-index 5`、`max-width min(460px, 100vw-40px)`，便于 Console 迁移 Toast。
- 其余不变。

## 2.0.0 · 单主题产品线与主题硬化 · 2026-12-12

2.0 的第一个稳定版本。自 `1.6.0-beta1` 冻结基线起，本版本只做「结构收敛 + 质量门禁」，不改变 Aether 自身的视觉语言。

- **单主题产物**：`dist/iris/` 与 `dist/amber/` 各自自包含（tokens、完整样式、组件层、ESM/IIFE、桥接、manifest），请求另一主题会回退到构建主题。
- **Token 单源**：颜色块由 `themes.js` 生成，结构 token 独立为 `structure.css`；新增 token 契约测试，生成结果与冻结值逐项一致。
- **主题纯度**：新增语义/材质 token（success/warn/danger、日志级别、滚动条、内凹、遮罩、按钮专用阴影）；移除 Amber 条件规则；纯度棘轮锁定。
- **可访问性**：Iris 对比度比例冻结；Amber 文字/强调对 ≥ 4.5。
- **基线**：Aether 明暗 126 值 × 2 计算样式基线；`aether-components.css` 供 Console 渐进接入；`brand.mark` / `railFooter` 外壳插槽。
- **与 Console 对齐**：按钮 10 变体 × 4 态、输入、卡片、文本域均以 Console 计算值为准（供 Console 迁移消费）。

## 2.0.0-alpha13 · 文本域对齐 Console · 2026-12-12

- `.aether-textarea` 对齐 Console：`min-height 108px`、`padding 9px 11px`、`line-height 1.7`，便于 Console 迁移文本域。
- 其余组件与 token 不变。

## 2.0.0-alpha12 · 组件层独立产物 · 2026-12-12

- 每个主题新增 `aether-components.css`（仅组件层，不含 shell/layout），供 Console 在迁移期渐进引入。
- 产物清单与 manifest 增加该文件；Console 接入时与 tokens 一起注入，顺序为 tokens → components → Console 设计层。

## 2.0.0-alpha11 · 按钮变体全对齐 · 2026-12-12

- `sm`（对应 Console `tiny`）、`big`、`ghost`、`accent` 与 Console 计算样式一致，覆盖 rest/hover/active/disabled。
- `ghost` 改为 Console 的「同底色 + muted 文字、hover 转 accent」；`accent` 复用 primary 的渐变/阴影/禁用态。
- 一致性报告扩展到 10 个变体、34 个状态，当前 **0 差异**；hover 读取前等待 300ms 以排除过渡中间值。
- 移除 primary/accent 文字色的冗余 `#ffffff` 回退，纯度基线 hex 11→10。

## 2.0.0-alpha10 · 输入与卡片对齐 Console · 2026-12-12

- `.aether-input` / `.aether-select` / `.aether-textarea` 与 Console 原生输入一致：`padding 0 11px`、`12px/19.2px`、`--aether-control-input-shadow`、显式 `border-color/box-shadow/background 180ms` 过渡。
- `.aether-card` 对齐：`padding 21px`、字重 400、行高 1.6、`--aether-card-surface`（Iris 浅色纯白、深色 #182238）、`transition: all`。
- 一致性报告改为**双页面隔离**，消除 Console 全局 `input[type]` 选择器对 Aether 探针的污染；当前 14 个状态 **0 差异**。
- 视觉基线更新为 126 值 × 明暗。

## 2.0.0-alpha9 · 按钮族对齐 Console · 2026-12-12

- `.aether-btn` / `.primary` / `.danger` 的 rest / hover / active / disabled 四种状态与 Console beta104 计算样式完全一致（padding、字号、字重、gap、阴影、transition）。
- 新增 `--aether-control-shadow`、`--aether-control-primary-shadow`、`--aether-control-danger-grad/shadow`，仅作用于按钮，避免影响品牌标、日历等既有消费者。
- 按钮禁用态改为 Console 的 `opacity .35` + 对应阴影；基础按钮 hover 不再抬升阴影。
- 视觉基线按有意变更更新（124 值 × 明暗）；conformance 降至 11 处（input 5 / card 6，结构差异待决）。

## 2.0.0-alpha8 · 外壳插槽 · 2026-12-11

- `createAetherConsole` 新增 `brand.mark`（消费方自有 SVG/HTML Logo）与 `railFooter`（侧栏底部自定义内容），未提供时保持原图标与留白。
- 顶栏业务入口继续通过现有 `api.shortcutsEl` 注入，不新增并行 API。
- 浏览器新增插槽断言；P1 视觉基线不受影响。

## 2.0.0-alpha7 · 视觉/动效基线 · 2026-12-11

- 新增 `tests/visual.mjs` 与 `iris-visual-baseline.json`：Iris 明暗两套共 240 个计算值（全部 token + 8 组组件样式 + 过渡参数）基线，`npm run test:visual` 对照。
- Console 新增 `tests/parity.mjs`：当前渠道产物与冻结 beta104 的 109 个计算值逐项对照，作为 P2 组件替换的门禁。
- P1 完成：token 单源、主题纯度、Amber 层次与对比度、对比度/纯度门禁、视觉基线全部落地。

## 2.0.0-alpha6 · Amber 表面与层次 · 2026-12-11

- Amber 建立真实表面层级：浅色 stage `#f7f0e5` / card `#fffdf8` / elevated `#ffffff`；深色 stage `#241f1a` / card `#2f2923` / elevated `#3a332c`。
- Amber hairline/line 改为半透明暖色（`rgba(120,95,65,.18/.24)`、深色 `rgba(230,205,170,.14/.20)`），消除叠在渐变上的硬边。
- 浅色 muted-2 / accent 同步下调到 `#7a6650` / `#9a6029`，在更深的 stage 上仍保持 ≥ 4.5。
- 浏览器新增 Amber 断言：stage/card/elevated 三档必须互不相同，hairline 必须为 rgba。Iris 未改动。

## 2.0.0-alpha5 · 主题纯度 · 2026-12-11

- 新增 24 个语义/材质 token：success / warn / danger（含 ink、soft、grad、shadow）、日志级别色、滚动条、深色下拉材质、内凹槽、遮罩与品牌标阴影。
- 组件 CSS 改用 token：状态胶囊、进度条、日志、校验错误、下拉对勾、滚动条、内凹胶囊、弹窗遮罩、品牌标阴影；删除 Amber 专用阴影条件规则。
- 纯度棘轮收紧：core.css hex 8→2、rgba 32→16、主题条件 1→0；components.css hex 35→11、rgba 37→29。
- Iris 80 个计算 token 与 8 组组件计算样式与 beta104 基线一致（仅序列化空白差异）；Amber 语义色改暖。
- 验证：27 项单测、对比度/纯度门禁、浏览器场景通过。

## 2.0.0-alpha4 · Token 单源 · 2026-12-11

- 颜色块改由 `src/tokens/themes.js` 生成（`scripts/render-theme.mjs`），删除手写的 `src/styles/themes.css`；共享结构 token 移入 `src/styles/structure.css`。
- 新增 `tests/tokens.test.mjs`：生成结果必须与冻结的 33 个颜色 token（含 `color-scheme`）逐项一致；结构层不得出现颜色 token。
- Iris 的有效 token 值不变（Console 基线不变）；移除 Iris 主题块内与共享结构重复的 aura 声明。
- 验证：27 项单测与浏览器场景通过。

## 2.0.0-alpha3 · 主题门禁与 Amber 对比度 · 2026-12-11

- 新增 `check:contrast`：Iris 的对比度比例锁定冻结基线（任何变化直接失败），Amber 的文字与强调色对全部 ≥ 4.5:1。
- 新增 `check:purity` 棘轮：组件 CSS 的 hex/rgba 字面量与主题条件规则只允许下降，防止提取过程再次引入硬编码。
- Amber 对比度修正：light `--aether-muted-2` → `#806d57`、`--aether-accent` → `#a0662f`；dark `--aether-muted-2` → `#a08f78`。Iris token 未改动。
- `verify` 串联 build → check:docs → check:contrast → check:purity → test。

## 2.0.0-alpha2 · 单主题产物 · 2026-12-11

- 构建改为按主题产出两套自包含产物：`dist/iris/` 与 `dist/amber/`，各含 tokens、完整样式、ESM/IIFE、三个桥接文件与 `manifest.json`。
- 单主题产物内注册表受限：`AETHER_BUILT_THEMES`、`DEFAULT_THEME`、`listThemes()` 只暴露构建主题，`getTheme()` 与 `setTheme()` 对另一内置主题回退到构建主题；自定义主题不受影响。
- 移除顶层双主题产物，避免混用；`package.json` 的 `main`/`exports` 指向 `dist/iris/`，并新增 `./iris`、`./amber` 子路径。
- 校验：两套 token CSS 的正文与 1.6.0-beta1 冻结产物逐字节一致；Aether 25/25 单测与浏览器场景（含 Amber 独立产物）通过。

## 2.0.0-alpha1 · Iris / Amber 产品线起点 · 2026-12-11

- 从冻结的 `1.6.0-beta1` 开启 2.0 开发线。本版不改变任何视觉、动效或公共 API，仅版本号与文档。
- 产品线：同一份源码只按颜色拆分——Iris 供 Console（不引入运行时主题切换），Amber 供打印类脚本；几何、结构、动效保持唯一实现。
- 硬约束：Console `3.0.0-beta104` 是视觉基线。2.x 的任何提取都必须与冻结基线逐项对照，不允许改变 Console 的观感与手感。
- 计划与验收门禁见 `docs/ROADMAP-2.0.md`。

## 1.6.0-beta1 · Iris 基线冻结 · 2026-12-11

- 内容与 `1.6.0-alpha.19` 完全一致，仅版本号、产物标识与文档版本变更；冻结为 Console `3.0.0-beta104` 的 UI 基线。
- 构建新增 `dist/manifest.json`（版本 + 全部产物 SHA-256），CSS 产物写入版本注释；构建会校验 `src/shell/console.js` 默认品牌版本与 `package.json` 一致，避免版本漂移。
- 测试不再硬编码版本号，改为读取 `package.json`。
- 修复 `createAetherConsole().destroy()` 调用 `installDecoupledSelects` 返回值时把对象当函数执行导致的崩溃（`.destroy?.()`）。
- 浏览器回归修复三处过期断言：关键词删除改为按值定位存活行（折叠动画期间旧行仍在 DOM）、主题窗口阴影等待过渡结束（headless 首帧延迟）、折叠标题按 1.5.5 的 soft 按压档位断言且允许弹簧轻微过冲。
- 冻结后新开 `2.0.0-alpha1` 产品线：同一源码仅按颜色区分 Iris / Amber 两条线，Console 只消费 Iris，不引入运行时主题切换。

## 1.6.0-alpha.13 · 对齐日期/时间浮层移出自动收回逻辑 · 2026-12-11

- 为 `createDateRangePicker` 与 `createTimePicker` 补齐与 Console 一致的“点按打开 + 鼠标移出触发框与浮层区域后自动收回”逻辑（保留纯点按触发，不悬停自动展开）。

## 1.6.0-alpha.12 · 控制台自动接入解耦下拉选择框 · 2026-12-11

- 在 `createAetherConsole` 中自动挂载并清理 `installDecoupledSelects(shadow)`，并将 `.aether-select-trigger` 接入 `spring.js` 轻柔按压档位（`soft`），彻底解耦下拉触发框的按压回弹与选项浮层的 `360ms` 纯纵向 `clip-path` 瀑布流展开/收回，消除原生 `::picker(select)` 随触发框一起弹跳的问题。

## 1.6.0-alpha.11 · 解耦二级菜单 JS 与 CSS 展开动画冲突 · 2026-12-11

- 修复 `console.js` 中 `setBranch` 的 JS `body.animate` 高度动画与 CSS `.aether-nav-branch::details-content` 同时运行导致的二级列表展开/收回双重弹跳；现代浏览器完全交由原生 CSS `::details-content`（`420ms` 瀑布流 + `300ms` 淡入淡出）独立执行，与标题按压回弹彻底解耦。

## 1.6.0-alpha.10 · 根治折叠弹跳与对齐日期时间点按触发 · 2026-12-11

- 修复二级菜单 `.aether-nav-branch > summary` 按下无压缩态、松手突跳问题，并补齐 `::details-content` 瀑布流高度展开与 `@starting-style` 淡入。
- 修复大模块 `.aether-details > summary` 错落默认按钮档位且缺少 `transform-origin: left center` 导致的“向右弹”问题，归入 `soft`（`0.975`）按压档位。
- 将日期/时间触发框右侧 Unicode 占位符（`▦`/`◷`）替换为清晰 SVG 图标，接入 `soft` 按压回弹，并将日期选择器改为纯点按 toggle 触发（移除悬停自动展开），与 Console 保持一致。

## 1.6.0-alpha.9 · 示例版本同步 · 2026-12-11

- 同步 `examples/basic-userscript.user.js` 与 `examples/playground.html` 中的版本引用至 `1.6.0-alpha.9`。

## 1.6.0-alpha.8 · 对齐 Console 折叠与解耦下拉最终手感 · 2026-12-11

- 折叠面板 `.aether-details::details-content` 对齐 Console 最终参数（`260ms cubic-bezier(.22, 1, .36, 1)`），并恢复折叠标题与分级菜单的轻柔弹簧回弹。
- 解耦下拉浮层 `.aether-select-popover` 移除额外 `opacity` 淡入淡出，与原生 `::picker(select)` 及 Console 统一为纯 `360ms` 纵向 `clip-path` 裁切揭示/收回。

## 1.6.0-alpha.7 · Console Beta 通用 UI 同步 · 2026-12-11

- 统一状态槽与进度圈互斥显示契约（`.aether-pill[hidden]` / `.aether-island-progress[hidden]`）：任务运行中（及已暂停且进度已知时）仅显示进度圈，空闲恢复状态标签，展开窗与灵动岛保持一致。
- 新增内凹底座折叠卡片组合样式（`.aether-recessed-panel` 与 `.aether-recessed-panel > .aether-details`），复用内凹底座材质并移除内部 `paint` 裁切以保留按钮外阴影空间。

### 1.5.8 · 折叠动效调整

- 折叠标题与分级菜单取消弹簧缩放，保留点击底色反馈；内容以 360ms 非过冲高度过渡自上而下逐步显示，普通按钮回弹不变。

## 1.5.8 · Aether AutoSave · 2026-12-10

- 公共预设保存管理器支持合并写入、生命周期刷新、回读校验与异步串行提交；控制台窗口状态接入，业务预设可通过 ui.autoSave 创建独立 writer。

## 1.5.7 · Console beta55–57 公共组件同步 · 2026-12-10

- 分段选择新增独立悬停预览，不改变已选值；触摸与减少动态效果兼容。
- 新增 Unicode 字数限制输入、可增删关键词字段组及保留阴影的布局隔离样式；输入法合成期间不提交中间值。
- 保留应用端持久化、校验和素材事务职责；不引入 Console 业务。

## 1.5.6 · 修复折叠标题按压原点与列表行间距 · 2026-12-09

- 为 `.aether-details > summary` 设置 `transform-origin: left center`，消除整行宽标题以中心缩放时文字向右偏移弹跳的问题，按下/回弹仅原地轻压文字。
- 为 `createSortableList` 容器补充 `.aether-sortable-list` 纵向间距（`gap: 10px`），统一 `.aether-card > h3` 标题上下间距，并同步优化 `examples/playground.html` 弹簧示例页卡片行间距。

## 1.5.5 · 修复折叠标题点按回弹档位 · 2026-12-09

- 修复 `.aether-details > summary` 在 `pressTier` 中误落入默认 `button` 档导致按下时无 `data-aether-pressed="soft"` 压缩态、松手时才从 `1` 突跳到 `0.94` 再大幅过冲的“拉扯感”问题；改为 `soft` 档（按下即时压至 `0.975`，松手轻柔回弹至 `1`）。

## 1.5.4 · 修复折叠面板 CSS 与 JS 动画冲突 · 2026-12-09

- 修复 `.aether-details` 在支持原生 `::details-content` + `interpolate-size: allow-keywords` 的现代浏览器中，与 `installDetailsMotion` JS WAAPI 高度动画同时运行导致的展开/收起抽搐与掉帧问题；现代浏览器直接交由原生 CSS 过渡，仅在不支持的旧浏览器中启用 JS 回退动画。
- 全量排查 `src/motion/` 与 `src/shell/` 中全部 WAAPI 动画与 CSS 过渡规则，确认其余动效（开关 `scale`/`transform` 分离、侧栏分支 `details.aether-nav-branch`、条件面板与 FLIP 重排等）均无同类冲突。

## 1.5.3 · 修复灵动岛切换回窗口时菜单白框错位 · 2026-12-09

- 修复从灵动岛（`minimized`）切换回窗口模式时，左侧导航栏激活指示白框（`.aether-nav-slider`）因隐藏态下被写入 `translate3d(0, 0px, 0)` 且恢复后未重新同步而错位到菜单顶部的问题。
- 在 `syncNavSlider()` 中跳过不可见状态（`!active.offsetParent || !active.offsetHeight`）的无效测量，并在窗口几何恢复（`applyGeometry`）及竖屏抽屉展开（`setMenuOpen(true)`）时主动同步导航滑块位置。

## 1.5.2 · 复选框对称动效与交互细节同步 · 2026-12-09

- 复选框新增与勾选态对称的取消勾选动画：`aether-checkbox-unpop`（`280ms`，`1 → 0.82 → 1.05 → 1` 向内收压回弹）与 `aether-check-erase`（`240ms` 对勾反向退笔擦除），并统一勾选动画 `aether-checkbox-pop` / `aether-check-draw`（`300ms`）。
- 导出公共辅助 `triggerCheckboxUncheck(input)`，并在 `installSpringControls` 中自动监听非开关复选框 `change` 按需触发 `data-aether-checkbox-uncheck`，同时支持程序化批量清空/重置时主动触发对称回弹，完整尊重 `prefers-reduced-motion: reduce`。
- 为折叠分组标题 `.aether-details > summary` 补充点击失焦去框与 `16px` 圆角 `:focus-visible` 焦点环，消除点击展开/收起时的直角焦点框。
- 统一非危险普通按钮（`.aether-btn:not(.primary):not(.danger)`）悬停文字/图标色为主题强调色 `var(--aether-accent)`，仅 `.danger` 保留危险警示色。

## 1.5.1 · Console 3.0 细节深度对齐 · 2026-12-09

- 新增窗口内流光二次确认弹窗 `createConfirmDialog`（以及控制台实例 `ui.confirm(message, options)`），支持 Iris / Amber 双主题流光、`Escape` / 遮罩关闭与焦点管理。
- 统一桌面侧栏浮层阴影为 `var(--aether-window-shadow)` 并修复悬停展开时的阴影裁切；解耦菜单折叠箭头 `140ms` 独立淡出，统一全图标与文字 `18px` 水平中线对齐。
- 禁用态按钮（普通与主按钮）保留柔和 3D 拟物立体深度，不再扁平化半透明；新增 `--aether-btn-disabled-*`、`--aether-primary-disabled-*` 与凹陷统计槽 `--aether-recessed-*` 公共 Token。
- 同步原生可定制下拉框（`appearance: base-select` / `::picker(select)`）渐进增强样式、3D 拟物单选框、凹陷统计槽（`.aether-stat.recessed`）、内嵌分区（`.aether-subpanel`）、拖拽上传区（`.aether-dropzone`）与原生 `details::details-content` 平滑展开动画。
- 弹簧系统新增 `AETHER_SPRING_PRESETS` 三档反馈预设（标准 `0.94` / 轻柔 `0.975` / 微妙 `0.985`），并覆盖折叠标题、下拉框与上传区。
- `.aether-content` 启用独立 GPU 滚动合成层（无 `contain: paint` 阴影裁切）；新增 `marketing` 与 `calendarCheck` 公共图标。

## 1.5.0 · Design Unification（开发中）

- 窗口几何、拟物阴影、悬浮材质及外置进度环向 Console 对齐。
- 新增任务状态与页面状态接口、可配置几何及 UI 状态持久化。
- 公共条件面板协同动效、单选卡、步进器、标签、搜索、排序、图片网格、浮动操作与日志坞。
- 新增 Iris / Amber 独立主题 Token 产物。
- README 重新排版，保留原 Logo 和主题实例图。
- Console 接入 Iris 独立 Token、公共弹簧、列表 FLIP 与条件面板动效；旧材质变量语义迁移、主题桥去重。
- Aether 分轴窗口过渡与减少动态效果时的无动画换位。
- 页面级自动日志坞、暂停/继续浮动操作、模块切换生命周期释放。
- Iris 悬浮操作区材质数值收敛为公共 Token，Amber 保留暖色分支。
- 虚拟队列 ID 索引更新；新增可变行高（数据高度／自动测量）及滚动锚点保持。
- 列表和图片网格支持鼠标拖动、键盘方向键排序与 DOM 节点复用；新增体验台示例。
- 日志滚动比例算法统一为 Aether 公共接口，Console 通过兼容适配器调用。
- 连续换位取消旧 FLIP 动画；窗口、灵动岛及过渡形变壳统一五层阴影 Token。
- 日期、时间浮层滚动跟随、视口边缘避让。
- Chrome 模拟回归已恢复，真实后台及性能基准待验，未发布。

按版本倒序记录项目变更。

## 1.4.0 · 菜单与窗口交互同步

- 分级菜单支持多层嵌套；移出时与侧栏同步 420ms 向上折叠，点击当前模块所属一级菜单恢复路径。
- 四边四角八向缩放，新增左上、右上、左下角；支持双击双轴切换与布局跨档时连续调整高度。

## 1.3.9 · 品牌图标拟物阴影

- 同步来客操作台 Logo 的四层立体阴影，并针对 Amber 使用暖色阴影，保持菜单折叠时阴影完整。

## 1.3.8 · 灵动岛控件与外观同步修复

- 灵动岛按钮独立处理点击，仅点击非按钮区域恢复窗口。
- 外观模式变更触发 host 上的 `aether-mode-change` 事件（`detail: { mode, resolved }`），体验台模块的选择器实时同步。

## 1.3.7 · Logo 与菜单交互优化

- 重设计居中品牌 Logo，减少画布留白。
- 修复菜单按下及松开的跟手反馈、折叠图标居中和主题阴影。

## 1.3.6 · 拟物复选框与主题展示

- 同步来客操作台复选框的凹陷表面、柔和边缘与勾选弹性动效，保留主题色及居中勾选符号。
- README 新增 Logo 与八张主题示例图位置。

## 1.3.5 · Amber 配色与复选框修正

- Amber 日间主题采用奶黄、柔杏黄与暖橙渐变，夜间主题采用暖棕色系。
- 修正复选框勾选符号的居中对齐，保留原有弹簧动画。

## 1.3.4 · 日期时间分栏与炫光交接修正

日期时间融合弹层：开始时间仅占左半栏、结束时间仅占右半栏，另一栏保留日历。灵动岛形变期间参照来客 3.0 隐藏独立光效层，交接完成后在目标位置渐入。

## 1.3.3 · 融合控件与窗口动效优化

- 同步来客窗口及 Logo、导航留白。
- 修正折叠收回时的间距跳变。
- 炫光跟随窗口实际边界，稳定旋转纹理尺寸。
- 新增日期时间范围融合控件。

融合日期时间范围：`createDateTimeRangePicker(element, {startDate, endDate, startTime, endTime, onChange})`，单弹层内切换双月日历与时分秒，确定后提交，外部点击取消。窗口缩放期间炫光跟随实际边界，停止后不持续采样。

## 1.3.2 · 来客 3.0 公共 UI 同步

- 窗口标题、Logo、导航与内容区留白统一。
- 移植滚动条静止、滚动与拖动三态。
- 将体验台布局规则下沉至公共设计系统。

### 公共布局与日期时间同步

日期与时间控件均使用 Aether 输入表面、主题色和日历浮层。时间选择为同一弹层内的时、分、秒列，不再使用三个独立原生下拉框。

```js
const clock = createTimePicker(mount, { value: '09:30:00', onChange: console.log });
const dateTime = createDateTimePicker(otherMount, {
  date: '2026-12-08', time: '09:30:00', onChange: console.log
});
// 销毁模块时调用 clock.destroy() / dateTime.destroy()
```

公共布局在 core.css / components.css 中定义，体验台不再注入独立布局样式。可通过以下 CSS 自定义属性一次调整全部模块：

| Token | 默认 |
|---|---|
| --aether-header-height | 64px |
| --aether-stage-inset | 24px |
| --aether-stage-top | 22px |
| --aether-page-top | 22px |
| --aether-page-padding | 26px |
| --aether-page-title-size | 22px |
| --aether-section-gap | 14px |
| --aether-field-gap | 12px |
| --aether-card-padding | 18px 20px（窄窗 14px 16px） |

滚动条采用来客 3.0 的中性色三态：静止、滚动/悬停加宽、拖动加宽加深；不改变内容布局。

## 1.3.1 · 体验台细节优化
- Playground 页面区块间距统一为 14px，卡片内部控件间距 12px，窄窗口卡片内边距适当收紧。
- `createSegmentedControl` 使用独立选中滑块，380ms 非线性滑动，跟随选项宽度及响应式布局。
- `createDateRangePicker` 支持 `{popup:true,single:true,min:'YYYY-MM-DD',max:'YYYY-MM-DD'}` 可选参数。双月范围与单日均采用周一开头、固定六周网格、年月导航、区间预览、连续高亮；选择完成、外部点击及 Esc 关闭浮层。默认保留内联展示，日期限制由接入方控制。

## 1.3.0 · Alpha22 对齐升级

UI Design Author: Danny Liang. 保留 Iris / Amber、浅色 / 深色 / 系统外观及原有 API。新增能力不包含任何来客业务逻辑。

- Aura：280ms 亮起、220ms 熄灭，窗口与球共享 420ms 轨迹；灵动岛跟随两段式形变；旋转纹理按对角线分配。
- Glass / Adaptive：运动时 8px 模糊、静止 20px；稳定品牌及导航行高；500ms 导航滑块。
- Depth：保持水平居中 0.68/0.59、47% 提前退场；480/720/960/1320ms 可选。
- Spring / Engine：可中断条件显示、混合队列、增量日志、组件销毁、重复实例清理。页面 render 可返回清理函数，离开页面及销毁时调用。
- Playground：总览与七大系统独立交互页面。

### 公共 API（新增，ESM / IIFE）

| API | 用法 |
| --- | --- |
| createVirtualQueue(element, options) | setItems(items)、update(id, patch)、size、mounted、destroy()；默认固定行高36px，阈值100、缓冲6 |
| createIncrementalLog(element, options) | append(message, type)、bottom()、clear()、destroy()；默认保留500条 |
| setConditionalVisible(element, visible, options) | 条件高度与透明度过渡 |
| setConditionalGroup(elements, flags, options) | 批量条件控制 |
| createDateRangePicker(element, options) | 本地日历、年月切换、连续区间、onChange({start,end}) |
| createTimePicker(element, options) | 单触发框、统一时分秒浮层；默认兼容 HH:mm，seconds:true 或 HH:mm:ss 启用秒 |
| createDateTimePicker(element, options) | 单外框组合日期与时间，onChange({date,time}) |
| createSegmentedControl(element, options, config) | value、select(value)、onChange |
| createTaskToolbar(element, config) | setState(idle/running/paused)、onAction(start/pause/resume/stop) |
| api.setDepthDuration(ms) | 480 / 720 / 960 / 1320 |
| api.getDiagnostics() | 当前 UI 状态、DOM 节点数及活动动画数，按需读取 |

可选多级导航：pages 中传入 {id,label,children:[{id,label,render}]}，收起时滑块跟随父级。

可选持久化：createAetherConsole({persistence:{load:()=>saved,save:state=>...}})，由应用自行选择 GM 或其他存储后端；默认不写入存储。保存主题、模式、布局、窗口位置、高度及球位置。

### 验证

`npm run verify` 重建四个产物并运行 Node 单元测试。
`npm run test:browser` 执行真实 Chrome 回归，需要可用的 playwright-core（可用 AETHER_PLAYWRIGHT 指向其 ESM 入口）及 Chrome（AETHER_CHROME 指向 executable）。
当前环境 Chrome 启动被 SIGABRT/EPERM 阻断；真实浏览器视觉等价、连续形变逐帧检查和 CPU/GPU 实测仍待验，不做帧率保证。

- 公共窗口、模块、菜单、灵动岛与分区材质增加静态拟物边缘 Token；响应式 FLIP 不再覆盖已有透明度。

### 1.5.8 · Console beta60 对照修正
- 原生自定义下拉浮层采用 360ms 纵向裁切揭示及收回，保留触发框回弹；不修改普通折叠或菜单。
- 修正 createAutoSaveManager 在 ESM / IIFE 构建出口遗漏，增加双格式测试。
