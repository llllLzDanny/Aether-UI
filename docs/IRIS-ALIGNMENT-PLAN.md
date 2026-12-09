# Aether/Iris 对齐改造清单（可逐项选择）

> 目标态：**Aether UI = 唯一 UI 层；Console = 业务布局 + Aether/Iris 皮肤。**
> Console 固定使用 Aether/Iris，不保留 Amber 分支；业务能力不进入 Aether。
> 本清单只列 UI/设计语言改造，不含商品、房型、优惠券、直播等业务逻辑。
> 日期：2026-12-09 ｜ 基线：Aether 1.4.0 / Console 3.0.0-beta1

---

## 0. 先定 4 个方向（D 项）

| ID | 决策 | 选项 | 建议 |
|---|---|---|---|
| D1 | 设计真源 | ① Console 当前 Iris → 回灌 Aether；② Aether 当前值 → 覆盖 Console | **①**：Console 是验收基线，先做到「Console 视觉零变化」，再让新脚本复用 Aether |
| D2 | 清理路线 | ① 快速收敛：换 token + 删明显玻璃；② 结构重构：拆 surfaces/theme 再删文件 | **先 ① 后 ②**：① 1–2 天可验收，② 4–6 天 |
| D3 | Amber | ① Console 删除所有 Amber 代码/注释/产物；② 保留但不用 | **①**：脚本内不出现 `amber` |
| D4 | 菜单下方落款 | ① 采用 Aether `.aether-rail-foot` 数值；② 采用 Console `.rail-foot` 数值回灌 Aether | 若坚持视觉零变化选 **②**；若以 Aether 为准选 **①** |

以下 A/C 项默认 **D1=①、D2=①、D3=①、D4=②**。

---

## 1. 什么叫「Liquid Glass 残留」

满足任意一条即算残留，改造后应全部为 0（侧栏 hover 的 20px 毛玻璃除外）：

1. 出现 `--lg-*`、`--glass-1/2/hi`、`--beta-glass-*`；
2. 非侧栏/浮层的 `backdrop-filter`（尤其全窗 36px blur）；
3. `rgba(255,255,255,.8+)` 的 1px 外边框或 `inset 0 1px 1px` 白色内高光；
4. 硬编码 `#fe2c55`、`#c42b65`、`rgba(79, 134, 247, …)`、`#4f86f7`；
5. 表面叠 pastel radial/linear 渐变或 `--beta-glass-grain` 噪点；
6. 注释出现 `Liquid Glass`、`Alpha 2.7.3`、`Beta Dynamic Island`。

改造后只允许：

- 颜色/材质：`--aether-shell-bg`、`--aether-stage-bg`、`--aether-card-bg`、`--aether-card-elevated`、`--aether-surface-hover`、`--aether-input-bg`、`--aether-island-bg`；
- 线条：`--aether-hairline`、`--aether-line`；
- 阴影：`--aether-card-shadow`、`--aether-btn-shadow`、`--aether-glass-shadow`、`--aether-stage-shadow`、`--aether-rail-flyout-shadow`；
- 强调：`--aether-accent`、`--aether-accent-2`、`--aether-accent-soft`、`--aether-accent-glow`、`--aether-primary-grad`；
- 文本：`--aether-text`、`--aether-muted`、`--aether-muted-2`；
- 日志/光环：`--aether-log-bg/text`、`--aether-ring-stop-*`、`--aether-aura-*`。

**当前残留量（按 CSS 文件统计）**

| 残留 | 分布 | 合计 |
|---|---|---:|
| `--lg-*` | controls 4、surfaces 20 | 24 |
| `--glass-1/2/hi` | base 31、surfaces 14、controls 3、layout 3、marketing 1、room 1 | 53 |
| `--beta-glass-*` | controls 25、island 2、theme 2 | 29 |
| `--surface-soft` | base 23、surfaces 6、marketing 3、controls 2、forms/layout/room 各 1 | 37 |
| Iris 硬编码 | theme 27 | 27 |
| `#fe2c55` | base 13、island 1 | 14 |
| `#c42b65` | surfaces 2 | 2 |

---

## 2. Aether 侧：把 Console 当前 Iris 设计语言搬过去（A 项）

> 目的：让 Aether 1.5 的外观与 Console 3.0-beta1 一致；Console 之后只消费 Aether。
> 每项都应做到「Console 截图不变，Aether 截图变成 Console」。

| ID | 动作 | 位置 | 现状 → 目标 | 依赖 | 验收 |
|---|---|---|---|---|---|
| A1 | 三档几何 | `src/shell/console.js:31,42,72-78,208,322-325,682-684` | 1020/740/420、600、360×320、阈值 28 → **1180/780/420、800/720/760、280×160、阈值 24**；`top` 居中 −8；右界 vw−160；窗口上限 vw−32 → **vw−16** | D1 | 1280×800 下三档宽高与 Console 一致 |
| A2 | 圆角/顶栏/排版 | `src/styles/core.css:40-48`、`src/styles/components.css:25,56` | 28 → **30**（竖屏 26、最小化 27）；舞台 22→**26**；卡片 20→**24**；标题 22→**26**；正文 450/1.55→**400/1.6**；顶栏内容盒 64→**76**（padding 28/18/12/14；网格行仍 64） | A1 | 三档×浅深截图与 Console 对齐 |
| A3 | 顶栏三分区 | `console.js:119-147`、`core.css:405-437` | 左（菜单/状态/进度/标题/页状态）+ 右（快捷入口/控件）；新增 `shortcuts` 注入口、`dot-sep`、`page-state` | A4 | 小/中/大三档不换行、不挤压标题 |
| A4 | 运行态 API | `console.js:427-446`、`components.css:359-377` | `setThinking(progress)` → `setRun({running,name,short,done,total,label})`；岛环 28%/6%/title/`aria-live`；球环 2%/12%；`nav-run-dot` | — | 无 total、有 total、结束、暂停 4 态 |
| A5 | 条件面板 v2 | 新建 `src/motion/conditional.js`；`components/widgets.js:38-55` 转调 | 仅自身高度 → **父 Grid 锁高 + 兄弟 translateY + 嵌套 deferred + inert + resize 补间**（240ms） | — | 满减↔折扣、阶梯展开、连续点击 |
| A6 | 日志坞 + 浮动操作区 | 新建 `src/shell/log-dock.js`、`src/shell/floating-actions.js` | 无 → **日志浮层自动显隐 + 双向滚动同步**；**回到顶部/继续/暂停**、5px 拖动、越界回夹 | A4 | 长日志滚动、拖动、暂停/继续 |
| A7 | 表单状态位 | `components.css:148-186` | 仅纵向 field → **disabled / `[aria-invalid]` / select 箭头 / textarea 最小高 / `.aether-field.horizontal`** | A2 | 错误、禁用、两列、窄窗 |
| A8 | 球/岛视觉收尾 | `styles/aura.css:270-341`、`motion/island.js` | 球 60→**64**；环内嵌→**外扩 −5px**；3 段→**4 段渐变**；补运行点、hue 流转、岛呼吸；岛环 28%/6% | A4 | 运行/空闲/暂停三态 |
| A9 | 景深/窗口过渡 | `motion/depth.js:56-97`、`core.css:72-83` | 离场 `−0.6` → **−0.85**；离场缓动 → **`cubic-bezier(.22,.61,.36,1)`**；窗口 340ms 全属性 → **320ms + `data-resize-axis` 分轴** | — | 翻页、拖拽缩放、快速连点 |
| A10 | 持久化/宿主恢复 | `console.js:56-90,795-796` | 7 字段 → **width、layoutHeights、open、minimized、activePage**；补 host 重挂、RO、visualViewport、pageshow | A1 | 刷新后尺寸/页面/收起态恢复 |
| A11 | 菜单下方落款 | `core.css:289-320` | Aether 10/6/2、10.5px、`#22c55e` → 按 D4 选择 Console 的 12/8/0、11px、`#10b981` | D4 | hover 展开时字体/间距/状态点一致 |
| A12 | 图标补齐 | `src/shell/icons.js` | 19 → 补通用图标（trash/clock/search/download/shield/filter/drag/copy/alert/rotate/pause/maximize/restore 等，约 15–18 个）；业务图标留在 Console；stroke 1.75 对齐 1.7 | — | 名称/尺寸/线宽 |

---

## 3. Console 侧：去 Liquid Glass 与旧 token（C 项）

> 原则：**先换 token，再删视觉声明，最后删文件**；每一步都单独截图验收。
> `surfaces.css` 是「旧皮肤 + 独有结构」混合体：311 个 `{}` 块里约 154 块纯结构、47 块混合、58 块纯皮肤，其余为 `@` 规则/键帧，不能整文件直接删。

### 3.1 Token 层（低风险，先做）

| ID | 动作 | 位置 | 现状 → 目标 | 依赖 | 验收 |
|---|---|---|---|---|---|
| C1 | 补齐 legacy → Aether 桥 | `theme.css:8-110` | 只桥 20 个 → 补 `--line/--hairline/--glass-*/--input/--surface-soft/--lg-*/--log-*` | D1 | 旧规则自动变成 Aether 颜色 |
| C7 | 替换 27 处 Iris 硬编码 | `theme.css`（210/242/250/327/332/470/583/591/693/744/756/807/908/1048/1181/1233/1247/1252/1254/1273/1306/1309/1333/1402/1415/1416/1694） | `rgba(79,134,247,x)` → `color-mix(in srgb, var(--aether-accent) x%, transparent)`；`#4f86f7` → `var(--aether-accent)`；删 `.coupon-form{--accent:#4f86f7!important}` | C1 | grep 0 |
| C8 | 替换旧品牌色 | `base.css:24` + 13 处；`surfaces.css:4` + 2 处 | `#fe2c55` / `#c42b65` → `var(--aether-accent)` | C1 | grep 0 |
| C9 | 删旧变量定义 | `base.css:24-36,86-95,926-936`；`surfaces.css:3-10,24-28` | 删除 `--glass-*`/`--surface-soft`/`--input`/`--line` 的旧值，只保留 Aether 别名 | C1/C7/C8 | grep 旧定义 0 |

**C1 建议写法**（放在 `theme.css` 现有桥接块内）：

```css
.console[data-theme] {
  --line: var(--aether-line);
  --hairline: var(--aether-hairline);
  --glass-1: var(--aether-card-elevated);
  --glass-2: var(--aether-surface-hover);
  --glass-hi: var(--aether-card-elevated);
  --input: var(--aether-input-bg);
  --surface-soft: var(--aether-surface-hover);
  --lg-edge: var(--aether-hairline);
  --lg-card: var(--aether-card-bg);
  --lg-shadow: var(--aether-shadow-tint);
  --log-bg: var(--aether-log-bg);
  --log-text: var(--aether-log-text);
}
```

### 3.2 皮肤层（中风险，逐块删）

| ID | 动作 | 位置 | 现状 → 目标 | 依赖 | 验收 |
|---|---|---|---|---|---|
| C2 | 删窗口基底旧皮 | `surfaces.css:1-33` | 全窗 radial 渐变、36px backdrop、白边、4 层旧阴影、`::before/::after` → 只留 `--window-radius`/grid/字体 + `background: var(--aether-shell-bg)`、`box-shadow: var(--aether-stage-shadow)`、`border:0` | C1 | 窗口底色/阴影与 Aether 一致 |
| C3 | 删侧栏/品牌/顶栏旧皮 | `surfaces.css:34-73` | 侧栏渐变、白边、旧 win-btn 底色 → Aether rail/topbar token | C1 | 侧栏 60/232、顶栏透明 |
| C4 | 删卡片/按钮/输入/首页旧皮 | `surfaces.css:74-150` | `linear-gradient(--glass-*)`、`inset 白高光`、旧 card/btn/input → `--aether-card-*`/`--aether-btn-shadow`/`--aether-input-*` | C1 | 卡片/按钮/输入与 Aether 一致 |
| C5 | 删最小化/竖屏/导航/队列/日志/滚动旧皮 | `surfaces.css:151-380` | 旧玻璃底、旧白边、旧阴影 → Aether token；结构规则保留 | C1 | 三档+最小化+竖屏 |
| C6 | 删 `--beta-glass-*` 块 | `controls.css:166-196`；`island.css:257,267`；`theme.css:56/107` | 噪点+双极渐变+`--beta-glass-background` → `background: var(--aether-island-bg)` | C1 | 岛/窗/形变壳同色 |
| C10 | 删白边/内高光 | `surfaces.css:12`；`theme.css:254-263` | `border:1px solid rgba(255,255,255,.88)`、`inset 0 1px 1px #fff` → `border:0` + `0 0 0 1px var(--aether-hairline)` | C2 | 白底网页上无白圈 |
| C11 | 清岛文件 Liquid Glass | `island.css:1-2,211,248,257,267` | 注释与 `--beta-glass-background` → Aether/Iris 注释 + `--aether-island-bg` | C6 | grep `Liquid Glass` 0 |

### 3.3 结构层（路线 ②，最后做）

| ID | 动作 | 位置 | 现状 → 目标 | 依赖 | 验收 |
|---|---|---|---|---|---|
| C14 | 拆 surfaces 再删文件 | `surfaces.css` 全文 | 311 块拆成 `structure.css`（154 纯结构 + 47 混合中的结构声明）与删除清单；`surfaces.css` 删除 | C2-C5 | 构建后无 surfaces.css，三档回归通过 |
| C13 | 修剪 `theme.css` 冗余 `!important` | `theme.css` 1832 行 | C2-C14 后大量覆盖变冗余；按 1–10 节逐段删 | C14 | 视觉 diff = 0 |
| C12 | 清 layout/marketing/room/forms 旧变量 | `layout.css:13,130`；`marketing.css:193`；`room.css:135`；`forms.css` | `--glass-*`/`--surface-soft`/`--input` → Aether token | C1 | grep 0 |

### 3.4 Amber 与注释（零风险，可先做）

| ID | 动作 | 位置 | 现状 → 目标 | 依赖 | 验收 |
|---|---|---|---|---|---|
| C15 | 删 Amber 代码 | `src/runtime/shell/geometry.js:226-255` | `aetherTheme`/`setAetherTheme`/`iris\|amber` → 固定 `iris` | D3 | grep `amber` 0 |
| C16 | 删 Amber 注释 | `theme.css:8` | `(Aether Iris default / Amber optional)` → `(Aether Iris)` | D3 | grep 0 |
| C17 | 只注入 Iris tokens | `scripts/runtime.mjs:18-24` | `aether-tokens.css` 含 Iris+Amber 4 段 → 过滤 `[data-aether-theme="amber"]` 块，或改用 Aether 的 `aether-tokens-iris.css` | D3 | 产物 CSS 无 amber |
| C18 | 全仓 Amber 检查 | `src`、`config`、`scripts`、`docs` | 3 处 + 构建产物 → 0 | C15-C17 | 扫描命令 0 命中 |
| C21 | 清 legacy 注释 | `theme.css:1-7,130`；`surfaces.css:1`；`island.css:1-2,211,248,368` | `Liquid Glass / Alpha 2.7.3 / Beta Dynamic Island` → `Aether UI · Iris` | — | grep 0 |
| C22 | 统一文件头（可选） | 9 个 design CSS | 旧 Alpha/Beta 版本注释 → 统一「Aether UI · Iris · 用途」 | C21 | 文件头一致 |

### 3.5 菜单下方注释/落款（D4 方向）

| ID | 动作 | 位置 | 现状 → 目标 | 依赖 | 验收 |
|---|---|---|---|---|---|
| C19 | 落款视觉对齐 | `base.css:212-216`；`surfaces.css:58-59`；`theme.css:476,1824,1830` | Console：12/8/0、11.5px、11px/1.7、`#10b981`；Aether：10/6/2、10.5px、`#22c55e` → 按 D4 统一 | D4 | hover 展开时字体/间距/状态点一致 |
| C20 | 落款文案 | `src/runtime/shell/window.js:18-21` | 两行 `Built by…<br>v…` → 一行 `Built by <b>Danny Liang</b> · v3.0.0-beta1`（可选） | D4 | 单行不换行、不挤压 |

---

## 4. 验收（V 项，每批结束都跑）

| ID | 内容 | 命令/方法 | 通过标准 |
|---|---|---|---|
| V1 | 构建与静态 | `npm run lint && npm test && npm run build:beta` | 全绿；产物 20,9xx 行级别不异常 |
| V2 | 残留扫描 | 见下方命令 | `amber`、`--lg-`、`--beta-glass`、`Liquid Glass`、`#fe2c55`、`#c42b65`、`rgba(79, 134, 247` 均 0 |
| V3 | 像素回归 | 三档 × 浅/深共 6 组截图，改造前后 diff | 清理项 diff = 0；回灌项 diff 仅来自预期参数 |
| V4 | 交互回归 | 窗口拖动/八向缩放/双击边缘/岛↔窗/球↔窗/菜单分级/景深/条件面板/日志坞/表单错误 | 与 beta1 行为一致 |
| V5 | 参数断言 | `getDiagnostics()` + 计算样式 | 1180/780/420、800/720/760、280×160、30/26/24、76、26 等命中 |
| V6 | 真机 | Tampermonkey 安装 beta，商家/直播双域 | 无 pageerror；无白边/漏色；刷新恢复 |

**V2 扫描命令**（在 Console 根目录）：

```bash
grep -rn "amber" src config scripts || true
grep -rn -- "--lg-\|--glass-\|--beta-glass" src/runtime/design || true
grep -rn "Liquid Glass\|Alpha 2\.7\|Beta Dynamic" src/runtime/design || true
grep -rn "#fe2c55\|#c42b65\|rgba(79, 134, 247\|#4f86f7" src/runtime/design || true
```

---

## 5. 推荐批次（可整批选，也可只选单项）

| 批次 | 内容 | 预估 | 风险 | 产出 |
|---|---|---:|---|---|
| **B0** | C15、C16、C18、C21、C22 | 0.5h | 极低 | 脚本里不再出现 Amber / Liquid Glass 字样 |
| **B1** | C1、C7、C8、C9 | 2h | 低 | 旧规则全部吃到 Aether 颜色，肉眼变化小 |
| **B2** | C2、C3、C6、C10、C11 | 3h | 中 | 窗口/侧栏/岛不再有旧玻璃底、白边、噪点 |
| **B3** | A1、A2、A3、A4 | 1d | 中 | Aether 三档几何/顶栏/运行态与 Console 一致 |
| **B4** | A5、A6、A7、A8、A9 | 2d | 中 | Aether 具备条件面板/日志坞/表单/球岛/景深完整能力 |
| **B5** | A10、C19、C20、D4 | 1d | 低 | 持久化/宿主恢复/落款稳定 |
| **B6** | C4、C5、C12、C13、C14 | 2–3d | 高 | surfaces.css 退场，Console 只剩业务布局 + Aether 皮肤 |

> 建议顺序：**B0 → B1 → B2 → B3 → B4 → B5 → B6**。
> B6 之前不要删 `surfaces.css`；它是「结构 + 皮肤」混合体，先拆结构再删。

---

## 6. 怎么选

直接回复编号即可，例如：

- `A1 A2 A3 A4` —— 只做 Aether 回灌；
- `B0 B1 B2` —— 只做 Console 去玻璃；
- `C15 C17 C18` —— 只去 Amber；
- `B0 开始` —— 按推荐批次连续做。

我会按「改前截图 → 改 → 构建/扫描 → 改后截图 → diff」逐项交付，每项单独可回滚。
