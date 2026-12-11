# Aether UI · Agent 开发规范

- 从当前工作树的 package.json、CHANGELOG、docs/IMPLEMENTATION-STATUS-1.5.md 和 src 继续；保留未提交的用户修改。禁止从历史产物、旧补丁或截图反推源码覆盖现有实现。
- Aether 是公共设计系统，不包含 Console 业务。Iris 与 Amber 独立主题产物保留，Console 只消费 Iris 与公共组件/动效。
- 仅修改用户要求的范围；保留原 UI 美学、交互、公共 API 和应用数据兼容性。先编辑 src，再运行 npm run verify 生成 dist；不手改 dist。
- 同步 Console 时遵循该项目 AGENTS.md 与 config/channel-state.json：日常修改只构建当前 Beta；Alpha 仅作为重大实验分支从当前可用版本初始化；Release 必须从明确批准、已验收的最新 Beta 晋级。禁止批量构建冻结渠道。
- 构建、静态测试、Chrome 模拟、真实后台和系统级性能证据分别记录；不能将旧版对照视为当前需求或发布来源。
- 未获授权不发布、不推送、不部署；保留原 Logo，重大视觉/组件升级后按用户要求同步更新示例截图。文档和构建产物同步更新。

## 双项目协同开发规范（Aether UI × Console）
- **公共层唯一权威**：所有通用 UI、动效、光效、窗口外壳的唯一权威源码在 `Aether-UI/src`。Console 允许做实验性 UI，但验收后必须回流至 Aether UI，禁止维护第二套公共实现。
- **光效全局统一原则**：光效由 `data-aura` 独立控制，默认统一为 `default`（Console 当前样式），禁止在主题文件（`iris` / `amber` 等）中硬编码差异化炫光；新光效只能通过 `registerAura` 入口扩展。
- **性能不倒退原则**：公共样式与动效必须继承低负载规则（禁止全窗大面积 `backdrop-filter`、保持 60-120fps 缩放与灵动岛形变）。
- **版本与渠道红线**：重构全程在 `alpha` / `beta` 渠道推进，严禁未经同意触碰 `release`；每次有效变更必须同步递增版本号。
