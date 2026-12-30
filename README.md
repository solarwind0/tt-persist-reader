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
