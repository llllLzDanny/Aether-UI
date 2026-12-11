# Aether UI 1.5.0 · 改造实施记录

状态：开发工作区，未发布。Console 已通过授权写入并完成 Iris 接入；本次增加公共动效复用及样式语义迁移。

| 组 | 已实现 | 尚待完成 |
|---|---|---|
| A | 三档几何、排版、圆角、窗口阴影、浮动材质、外置球环、图标、Toast 位置 | 精确像素对齐、Logo 与滚动条全状态复核、四色完整外观实测 |
| B | 景深离场、开关参数、分轴缩放、公共列表换位、条件面板父 Grid/兄弟协同与嵌套处理、UI 状态恢复 | FLIP 离场残影、菜单最终交互比对、动效压力测试 |
| C | 运行态、页面状态、单选卡、步进器、标签、搜索、排序列表（FLIP、DOM 复用、鼠标与键盘拖动）、图片网格拖动排序、可变及自动测量行高队列、浮动操作与日志坞接口（比例滚动同步）、输入错误/禁用、自动日志显隐与 shell 浮层集成、日期滚动避让 | 其余组件浏览器验收 |
| D | Iris-only Token、菜单落款、窗口配置兼容、3.0.0-beta3、CSS 旧变量重命名及主题桥去重、公共弹簧/换位/条件动效适配、悬浮操作材质公共 Token、日志比例同步 | 其余公共组件深度接入、硬编码材质数值对齐、真实后台验收 |
| E | 限制 Aura 纹理范围、移除常驻页面 will-change、扩展生命周期清理、队列 ID 索引及屏外更新跳过渲染 | 系统级 CPU/GPU 基准与真实后台压力回归（已建立 Chrome 渲染线程采样） |
| F | 版本、构建产物、README、CHANGELOG、设计规范、单元测试 | 真实后台、像素级视觉与发布验收 |

## Console 接入补丁

`console-iris-integration.patch` 基于 Console 提交 6704322，经过 git apply --check，为历史接入记录，相关修改已应用；不应重复应用。保留历史 UI 键作为迁移兼容，不修改业务数据。此次继续将公共换位和条件面板动效接入 Console，保留原调用签名。

## 验收

- npm run verify：Aether 构建与 16 项单元测试通过；Console lint、30 项单元测试、仅活跃 Beta 构建通过。
- Chrome E2E：授权后 Aether 浏览器场景通过（1000 条队列典型场景挂载 11–12 条）；早期多渠道历史回归不再作为发布证据；当前 Beta 12 组场景通过，Aether 新增排序身份、日志比例同步、页面浮层自动显隐与日期滚动避让场景也通过。Alpha/Release 冻结，禁止构建。
- 当前图片为原始实例图片，不是新版验收截图。
- 不宣称性能提升百分比或像素完全一致。

- 本轮新增真实鼠标拖动、键盘排序、图片点击与自动行高队列浏览器测试；Chrome 渲染线程采样见 [PERFORMANCE-1.5.md](PERFORMANCE-1.5.md)。

- 当前渠道规范见两项目 AGENTS.md；Console 历史 78 个文件已归档，构建来源受强制白名单与指纹校验。
- 新增连续 FLIP 动画取消及公共窗口、灵动岛、形变壳阴影 Token；Aether 16 项单元测试及 Chrome 完整场景通过（含日夜窗口、灵动岛阴影实际计算值断言）；Console Beta3 30 项单元测试、12 组 Chrome 模拟场景通过。

- 新增共享拟物边缘与分区阴影，响应式换位保留原透明度；本轮真实后台及逐帧视觉待验。
- 1.5.1：同步 Console 3.0 全部细节（窗口内流光二次确认弹窗 `createConfirmDialog`、三级弹簧预设 `AETHER_SPRING_PRESETS`、侧栏浮层 `window-shadow` 与箭头独立 `140ms` 淡出、图标文字 `18px` 中线对齐、禁用态 3D 拟物按钮、原生 `base-select` 下拉框、3D 单选框、凹陷统计槽、内嵌分区、拖拽上传区、GPU 滚动合成层与 `marketing`/`calendarCheck` 图标），并将 Console 残留活跃旧 Liquid Glass 元素统一迁移为 Aether UI。
- 1.5.2：同步 Console beta50–beta54 细节（复选框对称取消勾选回弹 `aether-checkbox-unpop` / 退笔擦除 `aether-check-erase` 及程序化清空辅助 `triggerCheckboxUncheck`、折叠标题圆角 `:focus-visible` 与普通按钮悬停主题强调色）。
- 1.5.3：修复灵动岛切换回窗口时导航栏激活滑块（`.aether-nav-slider`）在隐藏态被重置为 `0px` 且恢复后未重测导致的错位问题。
- 1.5.4：修复 `.aether-details` 原生 `::details-content` CSS 过渡与 `installDetailsMotion` JS 高度动画冲突导致的抽搐与掉帧，并完成全量动效冲突排查。
- 1.5.5：修复 `.aether-details > summary` 弹簧按压档位为 `soft`（按下 `0.975`、松手轻柔回弹），消除按下无压缩、松手拉扯回弹问题。
- 1.5.6：为 `.aether-details > summary` 设置 `transform-origin: left center` 消除右移弹跳，补充 `.aether-sortable-list` 与卡片标题行间距。
- 1.5.7：比对 Console beta57 当前工作树与 1.5.6。新增独立页签悬停预览、Unicode 计数输入、最少一行的关键词字段组、无绘制裁切的布局隔离工具类。原生折叠的 260ms 动画与复选框双向回弹已存在，未重复实现；持久化、重复关键词业务校验、图片读取与发布重试仍由应用负责。历史审计文档及存储兼容键原样保留。
- 1.5.8：公共 AutoSave 管理器、窗口状态及体验台独立预设接入。同步/异步回读校验、失败保留 dirty、合并写入、生命周期刷新；真实应用负责其业务键和素材提交适配。

- 折叠动效调整：标题与展开容器分离，取消折叠标题缩放；原生及回退路径统一 360ms 瀑布式高度过渡，分级菜单沿用 420ms 高度动画，普通按键弹簧不变。

- 2026-12-10：Console beta60 修正版只调整下拉浮层；公共 select 已同步 360ms 裁切进出场，其他折叠策略的差异保留待逐项验收。AutoSave ESM/IIFE 出口已修正。组件存在不表示 Console 已直接调用公共 API。
