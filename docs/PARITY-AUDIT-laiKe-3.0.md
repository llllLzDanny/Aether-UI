# Aether UI × 抖音来客操作台 3.0 · 特性对齐审计

> 审计对象：`Aether-UI` 1.4.0（commit `7517871`） vs `Douyin-LaiKe-Ops-Console` 3.0.0-beta1（commit `6704322`）
> 审计日期：2026-12-09
> 方法：逐文件、逐参数静态对照；交叉核对单测、构建产物与文档。未做真实浏览器逐帧/性能实测。
> 结论状态：`✅ 已对齐` / `🟡 部分对齐` / `❌ 缺失` / `⚪ 业务专属，不建议进设计系统`
> 2026-12-09 口径补充：Aether 只承接 UI 层，业务能力不迁移；Console 固定 Aether/Iris，不保留 Amber 分支。第 4.3 节业务外壳仅作 Console 内部复用参考，不计入 Aether 需求；剔除业务外壳权重后，通用 UI 覆盖约 70%。

---

## 0. 先给结论

**Aether UI 已经拥有操作台的「骨架和旗舰动效」，但还没有「操作台的那层皮」。**

可以直接复刻的部分：

- 窗口外壳、八向缩放、居中对称缩放、三档迟滞吸附、FLIP、双击边缘/四角；
- 灵动岛两段式液态形变（190ms tuck → spring 340/24/22；展开 90ms 按压 → spring 320/28/28）；
- 窗口 ↔ 3D 悬浮球（420ms 飞行 + 460ms 球弹出）、Alt+Shift+L、5px 拖拽阈值；
- 侧栏 60→232px 毛玻璃、460/420ms 开合、分级菜单、景深翻页（.68/.59、47%、480/720/960/1320ms）；
- 日历、时间、融合日期时间、分段滑块、虚拟队列、增量日志、三态滚动条、Toast、details、弹簧按钮/开关/勾选。

还不能直接复刻的部分（也就是下一个脚本会立刻卡住的地方）：

1. **运行态语义层**：没有 `setRunning({name, done, total})`、没有 Console 的 run-pill（`审核 12/40`）、没有导航运行小圆点、没有 `page-state` 页面识别；
2. **日志坞 + 浮动操作区**：Console 的「运行日志」浮层（自动显隐 + 双向滚动同步）与可拖动的「回到顶部/继续/暂停」操作区，Aether 完全没有；
3. **条件面板协同动效**：Aether 只做自身高度过渡，Console 还会锁父 Grid 高度、补偿兄弟位移、处理嵌套折叠；
4. **表单状态位与业务外壳**：错误/禁用态、横向字段行、select 箭头、radio 卡片、步进器、关键词 pill、图片网格、规则行、一键配置披露；
5. **alpha23 最新几何/视觉参数**：窗口 1180/780/420、档位高 800/720/760、圆角 30/26/24、顶栏 76、标题 26 等尚未回灌到 Aether。

**记分（按影响加权）**

| 维度 | 权重 | 覆盖度 | 判断 |
|---|---:|---:|---|
| 窗口外壳 / 缩放 / 布局 | 15% | 85% | 骨架与参数大部分一致，差在尺寸、持久化、RO、宿主恢复 |
| 灵动岛 / 悬浮球 / 光效 | 15% | 90% | morph、spring、420/460、280/220 逐值一致，差在运行态与视觉收尾 |
| 侧栏 / 导航 / 景深 | 12% | 80% | 60/232、460/420、景深参数一致，差在路径恢复时机、中断清理、a11y |
| 通用控件 / 表单 | 15% | 70% | 按钮/开关/勾选/分段/日历/时间/队列/日志/滚动条/Toast 齐，缺状态位与业务外壳 |
| 条件 / 换位 / 折叠动效 | 10% | 45% | 条件面板差距最大；换位/折叠为简化版 |
| 运行态 / 状态 / 日志 | 10% | 30% | run-pill、nav dot、page-state、log dock 全缺 |
| 视觉 tokens / 排版 / 几何 | 13% | 72% | token 同源，几何与字号被 Console 反超 |
| 业务外壳模式 | 10% | 15% | 规则行、激励单选、关键词、图片网格、一键披露 |
| **加权合计** | **100%** | **≈65%** | 动效骨架 ≈90%，业务外壳 ≈15% |

矩阵共 **86 项**：`✅ 31` / `🟡 36` / `❌ 18`（含 1 项 Console 侧问题）/ `⚪ 1`。

按你关心的三个维度直接回答：

| 维度 | 覆盖 | 一句话 |
|---|---:|---|
| **UI 细节** | ≈70% | 骨架皮肤在，但圆角/字号/阴影/表单状态位/业务外壳与 alpha23 有肉眼差 |
| **动效效果** | ≈85% | 窗口、岛、球、景深、弹簧几乎逐值一致；条件面板与窗口过渡是例外 |
| **交互逻辑** | ≈75% | 拖拽/缩放/导航/快捷键齐；运行态、日志坞、持久化、宿主恢复缺 |

一句话给下一个脚本：**可以拿 Aether 当基座，但不要指望它是「开箱即用的来客操作台」；先补第 4.1 节的 P0 五项，才能做到 1:1。**

---

## 1. 审计口径与边界

### 1.1 版本关系

Console 3.0 不再是「自带一套独立设计系统」：构建时会把 `node_modules/aether-ui/dist/aether-tokens.css` 拼进产物（`scripts/runtime.mjs:19`），`design/theme.css` 再把 `--aether-*` 桥接成 `--alpha-*`。也就是说：

- **token / 色板 / 主题**：Aether 是上游，Console 是下游；
- **窗口 / 岛 / 球 / 导航 / 控件**：两边各自维护一份实现，Aether 是「抽出来的通用版」，Console 是「业务版」；
- **业务模块**（商品、房型、优惠券、直播）：只在 Console，Aether 不承载，这是合理的。

因此本次审计把「业务逻辑」与「UI/UX 能力」分开：业务专属标 `⚪`，不计入缺口；但其中可复用的**外壳形态**（规则行、单选卡、关键词、图片网格）计入 P2。

### 1.2 状态定义

- `✅`：行为、参数、视觉三者基本一致，可直接替换；
- `🟡`：能力存在，但参数/结构/边界有差异，替换后会被用户看出来；
- `❌`：Aether 没有对应实现；
- `⚪`：Console 业务专属，设计系统不应承载。

### 1.3 证据等级

- A：源码逐行对照（本报告绝大多数结论）；
- B：单元测试/构建产物佐证；
- C：文档描述，未在代码中完全落实；
- 未验证：需要浏览器逐帧、真实页面或性能采样。

---

## 2. 全量对照矩阵

### 2.1 窗口外壳 / 缩放 / 持久化

| # | 特性 | Console 证据 | Aether 证据 | 状态 | 差异 |
|---|---|---|---|---|---|
| 1 | Shadow DOM 宿主、单实例 | `shell/host.js:1-4`、`app/entry.js:11` | `shell/console.js:61-64` | ✅ | 均为 open shadow、挂 body |
| 2 | 销毁与监听解绑 | 无公开 destroy | `shell/console.js:821-845` | ✅ | Aether 更强：WeakMap + 完整 cleanup |
| 3 | 宿主被移除后自动重挂 | `app/services.js:70-81` | 无 | ❌ | SPA 路由重绘后 Aether 会消失 |
| 4 | 三档宽度 | `shell/geometry.js:6`：1180 / 780 / 420 | `shell/console.js:31`：1020 / 740 / 420 | 🟡 | large 少 160px，medium 少 40px |
| 5 | 档位默认高度 | `geometry.js:6`：800 / 720 / 760 | `console.js:72`：单一 `height=600` | 🟡 | 切档不恢复各档高度 |
| 6 | 初始位置与边界 | `geometry.js:26-29`：top 居中 −8、右界 vw−160、最小 280×160 | `console.js:322-325`：top 8、右界 vw−120、最小 360×320 | 🟡 | 初始观感与极限拖拽不同 |
| 7 | 居中判定阈值 | `geometry.js:1-3`：24px | `console.js:208`：28px | 🟡 | 对称缩放触发范围不同 |
| 8 | 顶栏拖动 / 双击切岛 | `shell/drag.js:2-30,192-196` | `console.js:551-557,631-635` | ✅ | 均无 5px 阈值（5px 只用于球/浮层） |
| 9 | 八向缩放 / 对称 / 迟滞 / 松手吸附 | `drag.js:44-158` | `console.js:566-692` | ✅ | 930/550/650/1030 阈值一致 |
| 10 | 双击边缘 / 四角 | `drag.js:71-111` | `console.js:672-692` | 🟡 | 高度上限 800/300 与 vh−16 对 820/360 与 vh−24；阈值 −12 对 −16 |
| 11 | 窗口过渡 | `surfaces.css:302-304`：320ms、按轴分属性 | `core.css:72-83`：340ms、全属性 | 🟡 | 跟手感与拖拽轴不同 |
| 12 | 跨档 FLIP | `motion/navigation.js:187-244`：280ms + 退场文字残影层 | `motion/responsive.js:22-75`：280ms，无残影层 | 🟡 | 大→小切换时 Console 有文字淡出层 |
| 13 | portrait / compact | `navigation.js:54`：仅 `layout==='small'` | `console.js:332`：small 或宽 <560 | 🟡 | Aether 拖拽中会提前进入竖屏 |
| 14 | 持久化字段 | `storage/window.js:1-28`：11 字段 + 160ms 防抖 + 校验 + GM 键 | `console.js:56-90`：7 字段，同步 save，无 GM 适配 | 🟡 | 缺 width、layoutHeights、open、minimized、当前页 |
| 15 | 窗口尺寸变化重算 | `ball.js:67-72` + `navigation.js:72` + ResizeObserver | 仅 `window.resize`（`console.js:795`） | 🟡 | 无 RO / visualViewport / pageshow |
| 16 | 顶栏状态区 | `window.js:26-45`：状态胶囊 + 运行胶囊 + 进度环 + 标题 + page-state | `console.js:120-138`：胶囊 + 进度环 + 标题 | 🟡 | 缺 run-pill、page-state、dot-sep |
| 17 | 商家快捷入口（直播/度假/酒店） | `window.js:49-51` | 无 | ⚪ | 业务专属；但「第三分区插槽」值得通用化 |
| 18 | 窗口圆角 | 展开 30（`theme.css:254-255`）、竖屏 26、最小化 27（`island.css:249-253`） | 展开 28（`core.css:41`）、最小化 27 | 🟡 | 展开态差 2px，竖屏差 2px |
| 19 | 顶栏高度 | 网格 64，但 `.topbar` 76（`theme.css:267-273`） | 64（`core.css:40`） | 🟡 | 留白与标题基线不同 |
| 20 | 舞台/卡片圆角 | 舞台 26、卡片 24 | 舞台 22、卡片 20 | 🟡 | 一眼睛可见的圆润度差 |
| 21 | 窗口外阴影 | 多层（`island.css:190-209` 最多 5 层） | 4 层（`core.css:42-48`） | 🟡 | 层数、扩散、透明度不同 |
| 22 | 基础字号/字重/行高 | 13 / 400 / 1.6（`surfaces.css:16`） | 13 / 450 / 1.55（`core.css:46-48`） | 🟡 | 正文密度与字重不同 |
| 23 | 页面标题 | 26（`base.css:288`），竖屏 22 | 22（`components.css:25`） | 🟡 | 大窗标题小 4px |
| 24 | 按钮/输入尺寸 | 按钮 37/14、输入 36/14 | 按钮 36/13、输入 12、无固定高 | 🟡 | 表单密度差 1–2px |
| 25 | 主题硬编码 | `theme.css` 25 处 Iris 蓝 + `.coupon-form{--accent:#4f86f7!important}` | 无硬编码 | ❌（Console 侧） | 切 Amber 后 Console 仍偏蓝；Aether 本身无此问题 |

### 2.2 灵动岛 / 悬浮球 / 光效 / 运行态

| # | 特性 | Console 证据 | Aether 证据 | 状态 | 差异 |
|---|---|---|---|---|---|
| 26 | 收起两段式 | `motion/island.js:45-50`：190ms tuck + spring(340,24,22) | `motion/island.js:111-116` | ✅ | 逐值一致 |
| 27 | 胶囊几何 | 宽 min(188,max(120,w·.42))、高 44、r=h/2 | 同 | ✅ | 逐字一致 |
| 28 | handoff 0.78 淡入淡出 | `motion/island.js:50,74,109-114` | `motion/island.js:116,141,177-182` | ✅ | fade ≥75ms 同 |
| 29 | 展开按压 | 90ms、0.955、spring(320,28,28) | 同 | ✅ | 缓动一致 |
| 30 | 进度环几何 | 28px、r=11、dash 69.115、−90°、.28s | 同 | ✅ | Aether 变量化渐变 |
| 31 | 进度语义 | `island.js:86-93`：有 total → max(6,pct)；无 total → 28% + `…`；title=名称·done/total | `console.js:430-444`：直接 clamp；无 total 时不显示岛环；无 title | 🟡 | 不确定态与最小弧缺失 |
| 32 | 运行胶囊 | `status.js:14-26`：`短名 done/total`、running 类、title | 无 | ❌ | Aether 只有 label 文本 |
| 33 | 导航运行点 | `status.js:28-42`：`.nav-run-dot` | 无 | ❌ | 运行时菜单没有呼吸点 |
| 34 | 页面识别状态 | `status.js:1-5`：`page-state`（ok/warn/muted） | 无 | ❌ | 顶栏少一个状态维度 |
| 35 | Aura 亮/灭 | 280ms / 220ms、`cubic-bezier(.22,.72,.28,1)` | 同（`console.js:221-223`） | ✅ | 逐字一致 |
| 36 | Aura 几何 | 窗口对角线 +16、圆角 27/24/32 | 视口对角线 +36、圆角取计算值 | 🟡 | 大屏合成开销与圆角略差 |
| 37 | 悬浮球尺寸/环 | 64px、环外扩 −5px、4 段渐变、状态点 | 60px、环内嵌 4px、3 段渐变、无点 | 🟡 | 球小一圈，细节少 |
| 38 | 球飞行 / 弹出 | 420ms / 460ms（0.82→1.1→1） | 同 | ✅ | 关键帧 offset 0/.5/.84/1 一致 |
| 39 | 岛呼吸 | `controls.js:1-10`（440ms，当前无调用点） | 无 | 🟡 | Console 有实现未接线，Aether 完全没有 |
| 40 | 后台暂停 | `island.css:560`、`services.js:56` | `core.css/aura.css`：`aether-paused` | ✅ | 语义一致 |
| 41 | 运行态 API | 内部 `isRunning()` 派生 | `setThinking({progress})` | 🟡 | 无法表达 done/total、任务名、页面状态 |

### 2.3 侧栏 / 导航 / 景深

| # | 特性 | Console 证据 | Aether 证据 | 状态 | 差异 |
|---|---|---|---|---|---|
| 42 | 60px 轨道 / 232px 毛玻璃 | `theme.css:385-435` | `core.css:93-137` | ✅ | blur(20px) saturate(150%) 一致 |
| 43 | 开合时长 | 460ms / 420ms、文字 300→320ms + 85ms 延迟 | 同 | ✅ | 逐值一致 |
| 44 | 分级菜单 | 三层（nav-branch + nav-category）；移出折叠；切换模块时 `restoreActiveNav()` 恢复当前路径 | 任意层 details；点击分支时展开含 active 的子层；不做非当前分支收起 | 🟡 | 路径恢复的触发时机不同 |
| 45 | 菜单滑块 | 500ms，但 Console 3.0 已 `display:none` | 可见，CSS transition 500ms | 🟡 | Aether 反而保留了旧特性 |
| 46 | 收起仅一级图标 / 滚动复位 | `navigation.js:158-172,460-490` | `console.js:297-301,357-362` | ✅ | 行为一致 |
| 47 | 景深参数 | `motion/navigation.js:188-205`：28%、72–260px、.68/.59、47%、480/720/960/1320 | `motion/depth.js:56-97` | 🟡 | 离场位移 −dir·travel·.85 vs −enterX·.6；离场缓动 .22,.61,.36,1 vs .24,.10,.30,1 |
| 48 | 方向 / 连点打断 | 按菜单顺序、从当前姿态续接 | 同 | ✅ | 无重复层 |
| 49 | 几何变化中断景深 | `navigation.js:223-232`：RO + MutationObserver | 无 | ❌ | 拖拽缩放时新旧页叠影 |
| 50 | a11y / 焦点 / inert | `geometry.js:131-142,173`、`navigation.js:17-31` | 部分（无 content.inert、焦点回填） | 🟡 | 键盘与读屏体验差距 |
| 51 | Esc / 快捷键 | Esc 关菜单、Alt+Shift+L | 同（`console.js:751-785`） | ✅ | — |

### 2.4 通用控件 / 表单 / 日期时间

| # | 特性 | Console 证据 | Aether 证据 | 状态 | 差异 |
|---|---|---|---|---|---|
| 52 | 按钮 5 型 / 三态 / 弹簧 | `surfaces.css:83-99`、`motion/controls.js:44-46` | `components.css:86-145`、`spring.js:44-81` | ✅ | 均 260/12、0.94→1；Aether 少 `.tiny/.big` |
| 53 | 输入 / 选择 / 文本域 | 36px、radius 14、invalid 红环、disabled、select 自绘箭头、textarea 108 | padding 9/13、radius 12，无错误/禁用/箭头/最小高 | 🟡 | 状态位与密度缺失 |
| 54 | 开关 | 40×23、knob 19、位移 17、200/14、峰 1.35 | 44×24、18、20、200/14、峰 1.32 | 🟡 | 尺寸与峰值的差异可见 |
| 55 | 勾选框 | 凹陷面 + 300ms 弹跳 + 描边 | 凹陷面 + 300ms 弹跳，无描边绘制 | ✅ | 基本一致 |
| 56 | 单选 / 步进器 / 关键词 / 图片网格 | `theme.css:1367-1407`、`controls.css:269-281`、`base.css:371-396,536-570` | 无 | ❌ | 业务表单高频形态 |
| 57 | 分段控件 | 260ms `::before` 滑块、hover 预览层 | 380ms 独立滑块、跟随宽度/换行 | ✅ | Aether 更通用，Console 更快 |
| 58 | 日历 | 周一起始、固定六周、双月、区间预览、外点/Esc | 同 + min/max + today | ✅ | Aether 是超集 |
| 59 | 时间选择 | 仅优惠券弹层内三列 | 独立 `createTimePicker` + 三列 + 确定 | ✅ | Aether 更完整 |
| 60 | 融合日期时间 | 单弹层、左右半栏、确定、错误 4s、滚动让位/取消、compact | 单弹层、半栏、确定、错误常驻、无滚动让位/取消 | 🟡 | 4 个交互细节缺失 |
| 61 | 字段行 / 两列表单 | `controls.css:242-250`：`minmax(90px,8em)` 标签列 | `.aether-field` 仅纵向 | 🟡 | 横向表单要自己写 |
| 62 | 搜索框 / 空态 / 统计卡 / 动态列表 | `search-box`、`empty`、`home-stat`、`activity-*` | 仅 `.aether-stat` | ❌ | 总览页模板缺失 |
| 63 | 规则行 / 一键配置披露 | `rule-row`、`one-click-disclosure` | 无 | ❌ | 优惠券/一键处理的核心外壳 |

### 2.5 动效协同 / 队列 / 日志 / 浮层

| # | 特性 | Console 证据 | Aether 证据 | 状态 | 差异 |
|---|---|---|---|---|---|
| 64 | 条件面板伸缩 | `motion/conditional.js`：父 Grid 锁高、兄弟 translateY、嵌套 defer、inert、resize 补间，240ms | `components/widgets.js:38-55`：自身 height/opacity/margin，240ms | ❌ | 父容器会瞬间跳高 |
| 65 | 列表/网格换位 | `motion/reorder.js`：300ms + swap 映射 | `motion/responsive.js:77-97`：260ms 通用 FLIP | 🟡 | 时长、缓动、映射不同 |
| 66 | details 折叠 | 原生 `::details-content` + 240ms | JS 高度插值 + 240ms、可中断 | ✅ | 实现不同，观感接近 |
| 67 | 虚拟队列 | 阈值 100、缓冲 6、按 stride 测量、序号/ID/状态 pill、空态 | 阈值 100、缓冲 6、固定 36、仅 render 回调 | 🟡 | 行视觉与自适应行高缺失 |
| 68 | 增量日志 | 文本节点 append、follow 8px、上限 140/199 | 行 div、follow 24px、上限 500 | 🟡 | 行结构与阈值不同 |
| 69 | 日志坞 | `window.js:63-73` + `log-dock.js`：自动显隐、双向滚动同步、rAF 合并 | 无 | ❌ | 长任务核心体验 |
| 70 | 浮动操作区 | `actions.js:23-86`：回到顶部/继续/暂停、5px 拖动、越界回夹、按钮状态同步 | 仅回到顶部 | ❌ | 任务控制不在手边 |
| 71 | 滚动条三态 | 11px、min 36、inset 3→2→1.5、轨道跳转、滚轮透传 | 同值 + RO | ✅ | Aether 缺 resize 冲突守卫 |
| 72 | Toast | 底部居中 30px、深玻璃、2600ms、260/300ms | 右上 18px、卡片材质、2600ms、200/220ms | ✅ | 位置/材质是设计选择 |
| 73 | 后台标签页 | 清 handoff、暂停动画、任务继续 | 同 | ✅ | — |
| 74 | reduced-motion | 主要动效均有降级 | 同 | ✅ | 均非穷尽 |

### 2.6 主题 / 图标 / 业务外壳

| # | 特性 | Console 证据 | Aether 证据 | 状态 | 差异 |
|---|---|---|---|---|---|
| 75 | Token 桥 | `theme.css:9-58` 桥接 20 个 `--aether-*` | 40 个 token | ✅ | Aether 是上游 |
| 76 | Iris / Amber 浅深 | 无自有色值，全部 `var(--aether-*)` | 4 套完整色板 | ✅ | 同源 |
| 77 | 玻璃材质 | 展开 80%、blur 20px；运动 8px（实际未生效） | 同 | ✅ | 两边 8px 都是死 token |
| 78 | Logo 四层阴影 | 4 层，缺 Amber 暖影 | 4 层 + Amber 专用 | 🟡 | Console 深色/暖色下略脏 |
| 79 | 图标 | 38 个、stroke 1.7 | 19 个、stroke 1.75 | 🟡 | 缺 package/trash/shield/clock/room/filter 等 26 个 |
| 80 | 明暗模式 | 自写 `resolveColorMode`，只写 consoleEl | modeController + host 事件 | ✅ | Aether 更完整 |
| 81 | 激励单选卡 | `incentive-radio` 21px 描边 + 选中态 | 无 | ❌ | 可抽成 `createRadioCards` |
| 82 | 关键词 pill | `kw-*` 可编辑药丸 | 无 | ❌ | 可抽成 `createKeywordEditor` |
| 83 | 图片网格 + 拖拽排序 | `pic-grid`、drop-before/after | 无 | ❌ | 可抽成 `createImageGrid` |
| 84 | 规则行 | 五列 `rule-row` | 无 | ❌ | 可抽成 `createRuleList` |
| 85 | 一键配置披露 | `one-click-disclosure`（300ms 保存延迟） | 仅 details | ❌ | 可抽成 `createDisclosure` |
| 86 | 总览工具卡 | `tool-card`、`home-hero`、`activity-list` | 无 | ❌ | 下一个脚本的总览页要重写 |

---

## 3. 关键差异详解（按影响排序）

### 3.1 运行态语义：Aether 只有「思考」，没有「任务」

Console 的运行态是完整的：

- `updateRunPill()`（`status.js:14-26`）每 800ms 派生 `running`，输出 `短名 done/total`，并同步球环、岛环、导航点；
- 岛环有 `max(6, pct)` 最小弧；无 total 时用 28% 弧 + `…`，并写 `title=名称·done/total(pct)`；
- `nav-run-dot` 在对应菜单上呼吸；
- `page-state` 显示「正在识别页面 / 商品详情页 / 审核页」。

Aether 的 `setThinking(active, {progress,label})`（`console.js:427-446`）只接受百分比：

- 没有 `done/total`，跑批时无法显示 `12/40`；
- 无 total 时岛进度环直接隐藏（`console.js:436`），只剩球的 indeterminate 旋转；
- 没有 `title`、`role="status"`、`aria-live`；
- 没有运行胶囊、导航点、页面状态。

**影响**：任务型操作台最核心的「正在跑什么、跑到哪、在哪跑」在 Aether 里表达不出来。

### 3.2 条件面板：差的是父容器与兄弟节点

Console `motion/conditional.js`（221 行）做了四件事：

1. 折叠前测父 Grid 高度、展开后测新高度，对父容器做 240ms `height` 锁定（`:14-27`）；
2. 对下方可见兄弟做 `translateY(-n·rowGap)` 补偿（`:28-54`），消除末尾上跳；
3. 嵌套折叠用 `deferred` 先收子再收父（`:151-206`）；
4. 内容 resize 时补间（`:208-220`）。

Aether 的 `setConditionalVisible`（`widgets.js:38-55`）只对节点自身做 height/opacity/padding/margin 过渡，父容器高度会瞬变，兄弟会瞬移。优惠券「满减 ↔ 折扣」、预约阶梯、一键配置这些场景会明显顿挫。

### 3.3 日志坞与浮动操作区：操作台的「手」

Console：

- `log-dock`（`window.js:63-73`）在模块日志滚出视口时自动浮在底部，双向滚动比例同步（`log-dock.js:12-22`），rAF 合并、模块切换时暂停测量；
- `floating-actions`（`actions.js:23-86`）提供「回到顶部 / 继续 / 暂停」，可拖动、5px 阈值、越界回夹，并实时镜像当前任务按钮的 disabled/文案。

Aether 只有 `toTop` 按钮（`console.js:153,774-776`），没有 dock、没有任务操作区。长任务跑起来后，用户必须滚回顶部才能暂停。

### 3.4 表单状态位与横向字段行

Console 的输入面是「36px 高、radius 14、2px outline + 内凹双层阴影、invalid 红环、disabled 65%、select 自绘箭头、textarea min-height 108」。Aether 是「padding 9/13、radius 12、focus 软环」，没有错误/禁用/箭头/最小高；`.aether-field` 只有纵向排列，Console 的 `incentive-row` 是 `minmax(90px,8em) + 1fr` 的横向标签列。

**影响**：同一个表单，Aether 版会更松散、更「网页」，不像操作台的紧凑工具面板。

### 3.5 三档几何与最小尺寸

| 项 | Console | Aether |
|---|---|---|
| large / medium / small 宽 | 1180 / 780 / 420 | 1020 / 740 / 420 |
| 档位默认高 | 800 / 720 / 760 | 600（单值） |
| 最小尺寸 | 280 × 160 | 360 × 320 |
| 初始 top | 居中 −8 | 8 |
| 右界 | vw − 160 | vw − 120 |
| 居中阈值 | 24 | 28 |

大窗首屏窄 160px、矮 200px，视觉密度差一整档。

### 3.6 alpha23 视觉参数尚未回灌

| 项 | Console | Aether |
|---|---|---|
| 窗口圆角 | 展开 30 / 竖屏 26 / 最小化 27 | 展开 28 / 最小化 27 |
| 舞台圆角 | 26 | 22 |
| 卡片圆角 | 24 | 20 |
| 按钮 | 37 高 / radius 14 | 36 / 13 |
| 输入 | 36 高 / radius 14 | 12，无固定高 |
| 顶栏 | 76（padding-top 28） | 64（padding-top 16） |
| 页面标题 | 26（竖屏 22） | 22 |
| 正文 | 400 / 1.6 | 450 / 1.55 |
| 窗口阴影 | 最多 5 层（island.css） | 4 层 |

这不是「Aether 少一个功能」，而是「Aether 停在了 alpha22 的皮肤上」。Console 3.0-beta1 的 `theme.css` 已经把窗口圆角改成 30、顶栏改成 76、标题改成 26，但 Aether 1.4.0 没有跟。

### 3.7 持久化：刷新后回不到原样

Console 存 11 个字段：`activeTool/open/minimized/ballPosition/left/top/width/height/layout/layoutHeights/theme`，160ms 防抖，带合法性校验，键名区分商家/直播域。

Aether 存 7 个：`theme/mode/layout/left/top/height/ballPos`。缺 `width`、逐档 `layoutHeights`、`open`、`minimized`、当前页；`save` 同步调用，无 GM 适配器。

**影响**：下一个脚本刷新后：大窗变中窗、高度丢失、收起的窗口又弹开、当前页回到首页。

### 3.8 宿主生命周期与视口变化

Console 用 `MutationObserver(documentElement)` 检测 body 重建并重挂 host（`services.js:70-81`），并监听 `visualViewport`、`pageshow`。Aether 只在 `window.resize` 时重算。SPA 路由把 body 重绘、软键盘弹出、往返缓存恢复时，Aether 会错位或消失。

### 3.9 景深与窗口过渡的「最后一公里」

- 景深离场位移：Console `-dir·travel·0.85`，Aether `-enterX·0.6`；
- 离场缓动：Console `cubic-bezier(.22,.61,.36,1)`，Aether `cubic-bezier(.24,.10,.30,1)`；
- Console 在尺寸/节点变化时中断 handoff（`navigation.js:223-232`），Aether 没有；
- 窗口过渡：Console 320ms 且按 `data-resize-axis` 只过渡宽/高，Aether 340ms 全属性；
- Console 切档时有「退场文字残影层」，Aether 直接 FLIP。

单看每项都很小，叠起来就是「像」与「就是」的差别。

### 3.10 灵动岛/球的视觉收尾

- 球：64 vs 60；环外扩 −5px vs 内嵌 4px；4 段渐变（含 `#4ae3a8`）vs 3 段；运行状态点、hue 3.6s 流转缺失；
- 岛环：无 total 时 Console 显示 28% 弧 + `…`，Aether 直接隐藏；
- 岛呼吸：Console 有 440ms 实现（当前未接线），Aether 完全没有；
- Aura：Console 按窗口对角线 +16，Aether 按视口对角线 +36，大屏上 Aether 的纹理更大、合成开销更高。

### 3.11 业务外壳：下一个脚本会重写 500–1000 行

Console 里这些是「通用形态」，不是业务字段：

- `incentive-radio` 单选卡（21px 描边、选中渐变）；
- `kw-*` 关键词 pill（可编辑、限长、删除）；
- `pic-grid` 图片网格（缩略图、序号、拖拽 before/after）；
- `rule-row` 五列规则行（序号、字段、删除）；
- `one-click-disclosure` 一键配置披露（300ms 延迟保存）；
- `search-box`、`empty`、`home-hero`、`tool-card`、`activity-*`。

Aether 一个都没有。下一个脚本如果也是运营台，这些要重新写一遍。

### 3.12 主题：Console 的 Amber 是「假 Amber」

Console 的 `theme.css` 有 25 处 `rgba(79,134,247,…)`、2 处 `#4f86f7`，还有 `.coupon-form{--accent:#4f86f7!important}`。切到 Amber 后导航高亮、eyebrow 光点、dropzone、status-pill、日历仍是 Iris 蓝。Aether 本身没有这个问题，但**不要复制 Console 的 theme.css**，否则会把 bug 带进下一个脚本。

---

## 4. 缺失能力与建议 API

### 4.1 P0：不做就无法 1:1 复刻

| # | 能力 | 建议落点 | 建议 API / 实现 |
|---|---|---|---|
| 1 | 运行态 | `src/shell/console.js` + `src/styles/components.css` | `api.setRun({running, name, short, done, total, label})`；渲染 run-pill、岛环 6%/28%、`title`、`role=status`；导航 `nav-run-dot`；`api.setPageState({label, tone})` |
| 2 | 条件面板 v2 | 新建 `src/motion/conditional.js` | 父 Grid 锁高、兄弟 translateY、嵌套 deferred、inert、resize 补间；`setConditionalGroup` 保留兼容签名 |
| 3 | 日志坞 + 浮动操作区 | 新建 `src/shell/log-dock.js`、`src/shell/floating-actions.js` | `api.logDock.attach(sourceEl)` 自动显隐/双向滚动；`api.floatingActions({onResume,onPause})` 5px 拖动、越界回夹、按钮状态镜像 |
| 4 | 表单状态位 | `src/styles/components.css` | `.aether-input/.aether-select/.aether-textarea` 的 `:disabled`、`[aria-invalid]`、select 箭头、textarea 最小高；`.aether-field.horizontal` 90px/8em 标签列 |
| 5 | 几何/视觉回灌 | `src/shell/console.js`、`src/styles/core.css` | 1180/780/420、800/720/760、min 280×160、top−8、居中 24；圆角 30/26/24/14、顶栏 76、标题 26、正文字重 400/1.6 |

### 4.2 P1：影响「像不像」与稳定性

| # | 能力 | 建议落点 | 说明 |
|---|---|---|---|
| 6 | 持久化 v2 | `console.js` save/restore + `src/shell/persist.js` | 补 width/layoutHeights/open/minimized/activePage；160ms 防抖；GM 适配器与字段校验 |
| 7 | 宿主恢复 | `console.js` 生命周期 | MutationObserver 重挂 body；ResizeObserver、visualViewport、pageshow |
| 8 | 景深参数与中断 | `motion/depth.js` + `console.js` | 离场 ×.85、缓动 .22,.61,.36,1；尺寸/节点变化时 `clearDepthHandoff` |
| 9 | 窗口过渡 | `core.css` + `console.js` | 320ms、`data-resize-axis` 分轴、退场文字残影层 |
| 10 | 岛/球视觉 | `styles/aura.css`、`motion/island.js` | 球 64、环外扩、4 段渐变、运行点、hue；岛环 28%/6%/title；island-breathing |
| 11 | 无障碍 | `console.js` 模板与 setMenuOpen | content/rail inert、焦点回填、`aria-controls`、`aria-live`、backdrop tabindex |

### 4.3 P2：业务外壳通用化（下一个脚本的复用红利）

| # | 能力 | 建议 API |
|---|---|---|
| 12 | 单选卡 | `createRadioCards(el, {options, value, onChange})` |
| 13 | 步进器 | `createStepper(el, {min,max,step,value,onChange})` |
| 14 | 关键词编辑 | `createKeywordEditor(el, {max, placeholder, onChange})` |
| 15 | 图片网格 | `createImageGrid(el, {items, reorder:true, onChange})` |
| 16 | 规则行 | `createRuleList(el, {columns, rows, onChange})` |
| 17 | 配置披露 | `createDisclosure(el, {title, summary, delay:300})` |
| 18 | 搜索/空态/工具卡 | `createSearchBox`、`createEmptyState`、`createToolCard` |
| 19 | 总览页模板 | `createHomePage({hero, stats, activity, tips})` |
| 20 | 图标补齐 | 把 Console 的 package/trash/shield/clock/room/filter 等 26 个反向贡献 |

### 4.4 不建议进 Aether 的部分（⚪）

- 直播/度假/酒店快捷入口、优惠券档位、房型词典、商品审核字段、任务执行引擎；
- 这些是 Console 的业务，Aether 只应提供「第三分区插槽」「规则行」「单选卡」这类外壳。

---

## 5. 下一个脚本怎么用 Aether

### 5.1 现在就能直接用（不用改 Aether）

```js
const ui = AetherUI.createAetherConsole({
  theme: 'iris', mode: 'system',
  brand: {...}, pages: [...],
  persistence: { load, save }   // 自己接 GM
});

ui.setMinimized(true);          // 灵动岛
ui.setOpen(false);              // 悬浮球
ui.setLayout('medium');
ui.setTheme('amber'); ui.setMode('dark');
ui.setDepthDuration(720);
ui.toast('完成', 'success');
```

可直接复用的 UI：窗口/缩放/三档/灵动岛/球/侧栏/景深/主题/日历/时间/融合日期时间/分段/队列/增量日志/滚动条/Toast/details/弹簧。

可直接复用的 widget：`createVirtualQueue`、`createIncrementalLog`、`setConditionalGroup`（简单场景）、`createDateRangePicker`、`createDateTimePicker`、`createDateTimeRangePicker`、`createTimePicker`、`createSegmentedControl`、`createTaskToolbar`。

### 5.2 需要本地补的（在 P0 落地前）

- 运行态：自己维护 `running/done/total`，用 `setThinking(progress)` 只能表达百分比；
- 日志坞：自己监听日志元素位置，做一个 fixed 浮层；
- 浮动操作区：自己挂「回到顶部/暂停」；
- 表单错误态/横向字段行：自己写 CSS；
- 业务外壳：radio 卡、关键词、图片网格、规则行、一键披露。

### 5.3 建议的顺序

1. 先回灌 P0 的 5 项到 Aether（约 2–3 天）；
2. 用 Aether 起下一个脚本的壳，业务模块按 Console 的形态重写；
3. 再把 P1 的持久化/宿主恢复/景深中断补上（约 1–2 天）；
4. P2 的业务外壳按需抽，不要一次全做。

### 5.4 不要做的事

- 不要把 Console 的 `design/theme.css` 复制进新脚本：25 处 Iris 蓝 + `!important` 会让 Amber 失效；
- 不要用 Console 的 `surfaces.css` 作为基础：它是 Liquid Glass 遗留层，已被 `theme.css` 大量覆盖；
- 不要把 `setThinking` 当 `setRunning` 用：它没有 done/total、没有 title、没有导航点。

---

## 6. 附录

### 6.1 文件映射

| 能力 | Console | Aether |
|---|---|---|
| 宿主/窗口 | `src/runtime/shell/host.js`、`window.js`、`geometry.js`、`drag.js` | `src/shell/console.js` |
| 灵动岛/球 | `src/runtime/shell/island.js`、`ball.js`、`motion/island.js` | `src/motion/island.js`、`src/shell/console.js` |
| 弹簧 | `src/runtime/motion/spring.js`、`controls.js` | `src/motion/spring.js` |
| 景深 | `src/runtime/motion/navigation.js` | `src/motion/depth.js` |
| 侧栏/导航 | `src/runtime/shell/navigation.js`、`design/layout.css` | `src/shell/console.js`、`src/styles/core.css` |
| 条件/换位 | `src/runtime/motion/conditional.js`、`reorder.js` | `src/components/widgets.js`、`src/motion/responsive.js` |
| 队列/日志 | `src/runtime/components/task-list.js`、`shell/log-dock.js` | `src/components/widgets.js`、`src/shell/log-dock.js`（缺） |
| 控件 | `src/runtime/design/controls.css`、`forms.css`、`surfaces.css` | `src/styles/components.css` |
| 主题 | `src/runtime/design/theme.css`（桥接） | `src/tokens/themes.js`、`src/styles/themes.css` |
| 图标 | `src/runtime/shell/icons.js`（38） | `src/shell/icons.js`（19） |

### 6.1.1 选择器 / API 对照（写新脚本时直接查）

| Console | Aether | 备注 |
|---|---|---|
| `.console` | `.aether-console` | 窗口根 |
| `.rail` / `.nav-item` / `.nav-branch` | `.aether-rail` / `.aether-nav-item` / `.aether-nav-branch` | 侧栏 |
| `.topbar` / `.win-btn` | `.aether-topbar` / `.aether-win-btn` | 顶栏 |
| `.status-pill` / `.run-pill` | `.aether-pill`（无 running/done 变体） | 运行胶囊需补 |
| `.island-progress` | `.aether-island-progress` | 进度环 |
| `.ball` / `.ball-ring` | `.aether-ball` / `.aether-ball-ring` | 悬浮球 |
| `.toast` / `.toasts` | `.aether-toast` / `.aether-toasts` | 提示 |
| `.content-scrollbar` | `.aether-scrollbar` | 滚动条 |
| `.resize-*` | `.aether-resize-*` | 缩放热区 |
| `.card` / `.card-title` | `.aether-card` / `.aether-card-title` | 卡片 |
| `.btn` / `.btn.primary` | `.aether-btn` / `.aether-btn.primary` | 按钮 |
| `.field` / `.field-label` | `.aether-field` / `.aether-label` | 表单行（Aether 仅纵向） |
| `.switch` | `.aether-switch` | 开关 |
| `.seg-tabs` | `.aether-segment` | 分段 |
| `.queue-list` | `.aether-virtual-queue` | 队列 |
| `.log` | `.aether-incremental-log` | 增量日志 |
| `details` | `details.aether-details` | 折叠 |
| `.log-dock` | — | 需新增 |
| `.floating-actions` | — | 需新增 |
| `.page-state` / `.nav-run-dot` | — | 需新增 |

### 6.2 参数速查

| 项 | Console | Aether |
|---|---|---|
| large/medium/small 宽 | 1180/780/420 | 1020/740/420 |
| 档位默认高 | 800/720/760 | 600 |
| 最小尺寸 | 280×160 | 360×320 |
| 窗口圆角 | 30 / 26 / 27 | 28 / — / 27 |
| 舞台/卡片圆角 | 26 / 24 | 22 / 20 |
| 按钮 | 37 / 14 | 36 / 13 |
| 输入 | 36 / 14 | 12，无固定高 |
| 顶栏 | 76 | 64 |
| 标题 | 26（竖屏 22） | 22 |
| 正文 | 13 / 400 / 1.6 | 13 / 450 / 1.55 |
| 岛收起 | 190ms + spring(340,24,22) | 同 |
| 岛展开 | 90ms + spring(320,28,28) | 同 |
| 球飞行/弹出 | 420 / 460ms | 同 |
| 景深 | .68/.59、47%、28%、72–260px、480/720/960/1320 | 同，离场位移/缓动不同 |
| 侧栏 | 60→232、460/420ms、blur 20 | 同 |
| 条件面板 | 240ms + 父锁高 + 兄弟补偿 | 240ms 仅自身 |
| 换位 | 300ms + swap | 260ms 通用 |
| Toast | 底部居中 30px | 右上 18px |

### 6.3 已对齐清单（可直接复用）

- 灵动岛两段式形变、展开按压、胶囊几何、handoff；
- 窗口 ↔ 球 420/460ms、球拖拽 5px、Alt+Shift+L；
- Aura 280/220ms、后台暂停；
- 八向缩放、居中对称、930/550/650/1030 迟滞、松手吸附；
- 侧栏 60/232、460/420、blur 20、文字渐入；
- 景深 480/720/960/1320、.68/.59、47%、方向与连点打断；
- 按钮 260/12、开关 200/14、勾选 300ms、分段、详情折叠 240ms；
- 日历（含 min/max/today）、时间、融合日期时间主流程；
- 队列阈值 100/缓冲 6、增量日志、滚动条三态、Toast、reduced-motion。

### 6.4 未验证项

- 真实 Chrome 下两套 UI 的逐帧视觉等价（Console 自身也标注「视觉时序待验」）；
- `details::details-content` / `interpolate-size` 在目标浏览器的表现；
- Aether 的 `aether-paused` 是否真正暂停 WAAPI 动画（CSS 只暂停 CSS 动画）；
- Console 的 `island-breathing` 是否有构建期注入的调用点；
- 悬浮球/灵动岛在 4K、缩放 125%/150% 下的像素对齐；
- 真实任务运行时的 CPU/GPU 与长任务表现。

---

**审计结论**：Aether UI 1.4.0 已经把「以太交互体系」抽得相当完整，窗口/岛/球/导航/景深/基础控件的核心参数与 Console 高度一致；但它目前是「旗舰动效库」，不是「运营操作台模板」。下一个脚本若要做到来客操作台的完成度，P0 五项必须先补，P1 三项决定稳定性，P2 决定复用红利。
