# TauriTavern Persist Reader（持久化文件阅读器）

面向 [TauriTavern](https://github.com/Darkatse/TauriTavern) Agent 模式的只读 `persist/` 沉浸式 Markdown 阅读器与楼层版本差异对比扩展。

## 核心特性

- **严格只读 & 零 Token 消耗**：不写入工作区、不修改聊天消息、不修改 SillyTavern 设置、不触发模型或内置工具；所有 HTML 均经 `DOMPurify` 清洗。
- **5 套内置独立阅读皮肤 & 排版自由调节**：
  - **Claude 暖纸**（象牙宣纸 + 暖燕麦侧栏 + 陶土红点缀）
  - **墨韵暗纸**（暖橄榄炭灰夜间阅读，补偿行高与字距）
  - **书卷羊皮**（古籍麻纸 + 全书衬线宋体）
  - **Notion 极简**（纯白画布 + 清晰文档层次）
  - **Obsidian 黑曜**（深邃黑曜 + 紫晶高光）
  - 顶栏外观浮层支持一键切换皮肤、6 种字体风格（跟随皮肤 / 宋标黑文 / 全宋体 / 全黑体 / 跟随系统 / 跟随酒馆）、正文字号（`13px–22px`）、栏宽（紧凑 / 舒适 / 宽阔），以及一键收起左右侧栏进入**沉浸阅读**。
- **楼层与多 Swipe 版本浏览**：通过 `api.chat.current.handle().history` 从磁盘分页读取最近 N 轮（默认 10 轮，支持“加载更早”翻页）带持久化快照的 AI 楼层，支持展开并切换同楼层多个 swipe。
- **运行中稳定兜底 & 智能刷新**：最新一轮运行中时自动展示上一轮已完成版本的稳定态；运行完成后，若当前停留在最新稳定版则自动跟进，若正在翻看/对比旧楼层则仅在顶部提示“有新版本可切换”。
- **精准低噪声 `persist/` 文件清单还原**：优先沿已加载祖先链重放 `persistent_changes_committed`（0 次文件试读）；当祖先超出当前历史窗口时，自动通过单次 `input/persist_snapshot.json` 基准快照加尾页最新提交净差还原完整文件树与精确 `sha256`（带负缓存与并发合并，彻底移除约定路径盲探与旧工具结果盲读，杜绝无谓后端错误弹窗），并支持按版本隔离的手动路径打开。
- **支持 `/fix` 原地修订与强一致性缓存**：版本身份绑定 `runId + persistStateId`，`/fix` 修订或删除楼层后自动刷新事件、清单与正文缓存，且绝不把已变更工作区的新正文误展示给旧历史状态。
- **双模式差异对比（Diff）**：支持精确按 `persistBaseStateId` 定位父版本对比（未加载时支持自动向前补载）及任意两版本/swipe 自由配对；左侧文件树清晰区分新增/修改/删除/未知差异（`?`），右侧支持行级 **Unified Diff** 与宽屏 **Split Diff**（窄屏自动切为 Unified 不污染桌面偏好），精确识别 CRLF/CR 与末尾换行变化并自动折叠未改动上下文。
- **大文件防卡死（专为上千行 `summaries.md` 优化）**：
  - 基于 Marked 词法分析器按顶层块边界结构化分块（不截断表格/代码块/引用块）并生成唯一 TOC 锚点；Raw 视图完整保留 Frontmatter 原文并与“复制原文”完全一致；配合 `IntersectionObserver` 与 `content-visibility: auto` 渐进加载，支持 TOC 跨块跳转与“直达底部”。
  - Diff 采用 O(N) 公共前后缀快速剥离 + 上下文折叠 + 词级高亮限流 + 超大差异熔断保护。
- **双轨 Markdown 渲染 & 跨文件锚点内链**：默认独立 GFM 渲染器（保留单换行、支持任务列表复选框、支持跨块引用链接），设置中可切回 `ctx.messageFormatting`；支持点击 `persist/` 相对路径及 `#锚点` 直接跳转目标文件并定位章节。
- **双入口 & 多端适配**：可拖拽记忆位置的悬浮球 + 聊天框左下角魔法棒菜单（`#extensionsMenu`）+ Extensions 抽屉设置面板（偏好存入 `api.extension.store`）；桌面端居中大浮层，移动端遵循 Layout ABI v2 自适应三标签页布局。

## 可选能力：记忆召回与调试台（v0.3.x）

默认关闭、按需开启，全程对 `persist/` 工作区与聊天历史保持严格只读，不写入工作区文件或聊天记录。

- **滑窗宏 `{{persist_summaries}}` / `{{persist_summaries::31::60}}`**：在生成前通过双阶段单飞预热（`GENERATION_STARTED` → `generate_interceptor` → `GENERATE_AFTER_DATA`）冻结当前分支已提交的 `summaries.md` 快照至 `env.extra`，按倒序逻辑行区间切片并以正序输出，自动转义嵌套宏语法；兼容新版宏引擎与旧版无参 `registerMacro` 降级，精准处理 `regenerate` / `swipe` 基准回退与 `dryRun` 零外部请求保护。
- **既视感推送宏 `{{persist_recall}}`**：基于最近用户输入与尾部摘要在预热阶段执行低延迟混合召回，自动排除近窗已覆盖的最近若干条摘要（邻接上下文不越界），将命中结果冻结注入本次提示词及子 Agent 独立预设工作副本。
- **Agent 批量检索工具 `extension/tt-persist-reader:search_summaries`**：以扩展工具形式注册（启用后可在 Agent Profile 中勾选），支持单次调用传入 1–6 条批量查询；按 **Embedding 向量 + 中文 BM25 + 随 `topK` 动态扩容的 RRF 融合 + 单查询并发 Reranker（单条失败自动回退 RRF）+ Round-Robin 整行预算去重** 召回结果，并按时间正序合并连续物理行块（`[L45]` / `[L45-L47]`）输出；运行中直接读取当次 Run 的 `input/persist_snapshot.json` 与工作区事件，严格按当前分支存活条目哈希过滤，杜绝跨分支幽灵记忆。
- **独立模型接入与 `/proxy/` 兼容**：支持独立配置 OpenAI 兼容的 `/v1/embeddings` 与 `/v1/rerank` 端点、模型名、可选动态维度（MRL 留空即使用模型原生维度）与阈值，支持可选的**仅查询端任务指令前缀（Query Instruction）**（按 `Instruct: ...\nQuery: ...` 仅作用于查询向量，提供小说摘要推荐预设，修改指令无需重建文档向量缓存），内置 TauriTavern `/proxy/` 跨域代理开关与连接延迟/维度测试。
- **隔离凭证存储**：API Key 仅存于 `api.extension.store` 独立私有表 `recall-secrets-v1` 或纯内存 `session` 模式（关闭页面即销毁），严格区分“未配置”与存储读写错误，模式切换采用先读后删与事务回滚保护，绝不写入 `localStorage`、阅读器/召回配置、追踪日志、工具输出或控制台错误。
- **模型指纹分片向量缓存**：按聊天与 Embedding 模型指纹（endpoint + model + dimensions）隔离存储增量向量分片，切换模型自动识别旧模型残留，支持带进度条与取消能力的增量重建与「强制全量重建」（自动修复维度漂移或损坏分片），以及按「旧模型 / 当前聊天 / 全部」分级清理。
- **三标签页记忆召回与调试台**：内置于阅读器顶栏「记忆召回」视图及 Extensions 抽屉快捷入口，包含 **模型与索引**（支持离开弹窗/切页前自动提交非密钥草稿与保存失败一键重试）、**召回日志**（默认按当前聊天隔离并支持切至全部、分阶段耗时分解、结构化错误原因本地化提示与默认折叠正文）与 **在线试搜沙盒**（支持多行批量试搜、草稿跨页保留、实际生效参数回显及不落盘的 Rerank 临时覆写对比）。

### v0.3.3 界面视觉与表单一致性优化

- **宿主暗色 CSS 表单隔离护盾**：为全部 5 套阅读皮肤补齐 ID 作用域表单表面令牌与样式护盾，隔离宿主暗色全局表单样式，确保浅色与深色主题下的输入框、多行文本框与单箭头 `<select>` 高度、对齐及色彩完全统一。
- **胶囊式无障碍拨动开关**：将记忆召回调试台及 Extensions 抽屉中的主要启用项与覆写开关统一升级为具备 `role="switch"` 语义的圆角胶囊开关，状态反馈更直观清晰。
- **等高模型卡片与清晰密钥区布局**：优化 Embedding / Rerank 双卡等高排版与单行卡片头、两行式 API Key 凭证录入区（占位文本完整展示）、中性健康状态徽章，以及召回视图隐藏阅读器专用底部提示。

### v0.3.2 稳定性与体验加固

- **召回安全与一致性**：加固凭证存储队列串行化、迁移回滚与读写错误显性提示；切换聊天即时取消在途重建/试搜并按实时活跃聊天执行缓存清理；`search_summaries` 精简返回载荷（`renderedText` 单份正文 + 精简 `hits` 元数据），严守含 `[L...]` 行号头的精确 `maxTotalChars` 预算与长行多切块 RRF 逻辑行去重；动态预算拉取运行中事件并在截断/失败时明确标注 `partial`。
- **配置与缓存完整性**：修复启动异步加载完成前切换总开关覆盖已存配置的问题，分离内存态实时生效与 120ms 落盘防抖（不中断即刻发起的模型测试或旧模型清理）；支持自动维度漂移检测与强制全量重建修复损坏分片。
- **阅读器 Diff、调试台与本地安装**：修复版本间同名路径在文件/目录切换时的 Diff 文件树碰撞与重复键问题，隔离手动路径探测与父版本查找避免抢占阅读器选中态；控制台补充草稿防丢落盘、按聊天隔离日志、常见模型维度/批量提示与结构化错误码中文/英文翻译；`install:local` 升级为预校验 + 临时暂存逐文件字节校验 + 失败自动回滚的安全安装流程。

## 安装方式

### 方式一：TauriTavern 内置 Git 一键安装（推荐）
1. 打开 TauriTavern → 顶部 **扩展（Extensions）** 抽屉 → **安装扩展（Install extension）**。
2. 填入本仓库地址：
   ```text
   https://github.com/solarwind0/tt-persist-reader
   ```
3. 安装完成后重载前端页面即可。后续也可在「管理扩展」中直接检查并拉取更新。

### 方式二：本地开发与调试拷贝

```bash
git clone https://github.com/solarwind0/tt-persist-reader.git
cd tt-persist-reader
npm install
npm test
npm run build

# 自动探测本机 TauriTavern 默认数据目录并覆盖安装
npm run install:local
# 如使用了自定义数据目录，可显式指定：
# npm run install:local -- --target "<你的TauriTavern数据目录>\default-user\extensions\tt-persist-reader"
```

## 开发命令

```bash
npm run dev           # 监听模式增量构建 dist/
npm run typecheck     # vue-tsc 严格类型检查
npm test              # 运行 Vitest 单元测试
npm run build         # 类型检查 + 生产构建（dist/index.js + dist/style.css）
npm run install:local # 拷贝 manifest.json + dist/ 到本机 TauriTavern 扩展目录
```

## 许可

[MIT](LICENSE)
