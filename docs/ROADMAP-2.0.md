# Aether UI 2.0 · Iris / Amber 双产品线路线

> 状态：`2.0.0` 已发布（本地标签，未推送）；P2/P3 为 Console 侧迁移，进度见 Console 仓库。

> 基线：`1.6.0-beta1`（冻结，Iris）+ Console `3.0.0-beta104`（冻结）。
> 原则：**Console 是底，Aether 是从 Console 提取并做负载优化的公共层。** 提取过程中 Console 的视觉与动效不允许偏移。

## 1. 产品线定义

| 产品线 | 消费者 | 颜色 | 运行时主题切换 |
| :--- | :--- | :--- | :--- |
| **Aether Iris** | Console | Iris 鸢尾蓝粉 | 不提供（Console 固定 Iris） |
| **Aether Amber** | Printer 脚本 | Amber 琥珀暖金 | 不提供（构建时确定） |

两条线共享全部结构、几何、排版、动效与组件代码，**唯一差异是颜色 token**。因此实现上不是复制一份源码，而是在构建期选择主题并产出单主题产物：

```
dist/iris/   aether-ui.css / aether-ui.iife.js / tokens.css / manifest.json
dist/amber/  aether-ui.css / aether-ui.iife.js / tokens.css / manifest.json
```

在 2.0 完成前，`1.6.0-beta1` 继续保留双主题产物，供 Console 冻结基线使用。

## 2. 阶段

### P0 · 冻结与契约（已完成，2026-12-11）

- [x] Aether `1.6.0-alpha.19` → `1.6.0-beta1` 冻结并打标签。
- [x] Console 工作树冻结为 `3.0.0-beta104` 并打标签。
- [x] `dist/manifest.json`、CSS 版本注释、构建期版本一致性校验。
- [x] Console provenance 记录 `aether.version` 与消费产物哈希；移除 `node_modules` 陈旧回退。

### P1 · 单主题构建与主题纯度

- [x] 每次构建产出 `dist/iris/` 与 `dist/amber/` 两套自包含产物与 manifest（2.0.0-alpha2）。
- [x] 颜色 token 单源（JS 生成 CSS，2.0.0-alpha4），结构 token 独立为 `structure.css`。
- [x] 单主题产物内主题注册表受限：请求另一内置主题会回退到构建主题。
- [x] 语义色 token：success / warn / danger（含 ink/soft/grad/shadow）与日志级别色。
- [x] Amber 层次修正（stage / card / elevated 拉开色阶）与对比度达标。
- [x] 门禁：`check:tokens`（token 契约测试）、`check:purity`、`check:contrast`；Amber 泄漏由单主题产物测试覆盖。

### P2 · 组件层收敛（Console 逐步套用）

- [x] 先补 Console 需要的公共 API：`brand.mark`、`railFooter`；顶栏沿用 `api.shortcutsEl`。
- [ ] 按「按钮/输入/卡片 → 表单/日期 → 日志/队列/滚动条」分批替换 Console 本地实现。
- [x] Iris 计算样式基线（Aether 120 值 × 明暗）与 Console 对齐门禁（109 计算值 vs beta104）。
- [ ] 每批以冻结基线为参照做计算样式对照；业务逻辑与存储不改。
- [ ] 棘轮门禁：Console 的 `!important`、桥接变量、`.aether-*` 覆写只减不增。

### P3 · 外壳收敛与性能

- [ ] 用 `createAetherConsole` 替换 Console 窗口/灵动岛/悬浮球外壳。
- [ ] 负载对照：空闲、滚动、1000 行队列、景深切页四类场景，与 beta104 基线对比。
- [ ] 仅在数据不倒退时推进；视觉以冻结截图为准。

## 3. 验收门禁

| 门禁 | 说明 |
| :--- | :--- |
| `check:visual` | Iris 与 beta104 截图基线逐像素/阈值对照 |
| `check:motion` | 关键动效参数（时长、缓动、行程、原点）与基线一致 |
| `check:tokens` | JS/CSS token 集合一致，light/dark 键一致 |
| `check:theme-purity` | 组件 CSS 无颜色字面量、无主题条件选择器 |
| `check:contrast` | 文字 ≥ 4.5，大字/图标 ≥ 3.0 |
| `check:docs` | 文档版本号与 `package.json` 一致 |

## 4. 不做的事

- 不为 Console 引入运行时主题切换。
- 不为了「统一」而改变 Console 的既有像素、动效或交互。
- 不在冻结期修改 `1.6.0-beta1` / `3.0.0-beta104` 标签指向的内容。
