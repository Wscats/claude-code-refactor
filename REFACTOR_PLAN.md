# Claude Code 渐进式重构计划

> 项目规模：1,884 文件 / 512,664 行 TypeScript 代码
> 技术栈：TypeScript + React/Ink + Bun + Commander.js

---

## 方案 A：结构重组

### A-1：src/ 根目录散落文件归位

将 18 个散落在 `src/` 根目录的文件归入对应模块目录：

| 原路径 | 目标路径 | 理由 |
|---|---|---|
| `src/commands.ts` | `src/commands/registry.ts` | 命令注册表，属于 commands 模块 |
| `src/tools.ts` | `src/tools/registry.ts` | 工具注册表，属于 tools 模块 |
| `src/Tool.ts` | `src/tools/types.ts` | 工具类型定义，属于 tools 模块 |
| `src/Task.ts` | `src/tasks/types.ts` | 任务类型定义，属于 tasks 模块 |
| `src/tasks.ts` | `src/tasks/registry.ts` | 任务注册表，属于 tasks 模块 |
| `src/QueryEngine.ts` | `src/query/QueryEngine.ts` | 查询引擎，属于 query 模块 |
| `src/query.ts` | `src/query/queryLoop.ts` | 查询主循环，属于 query 模块 |
| `src/context.ts` | `src/context/systemContext.ts` | 系统上下文，属于 context 模块 |
| `src/cost-tracker.ts` | `src/services/cost/costTracker.ts` | 成本追踪服务 |
| `src/costHook.ts` | `src/hooks/useCost.ts` | React Hook，属于 hooks 模块 |
| `src/history.ts` | `src/services/history/history.ts` | 历史记录服务 |
| `src/ink.ts` | `src/ink/render.ts` | Ink 渲染器，属于 ink 模块 |
| `src/setup.ts` | `src/entrypoints/setup.ts` | 初始化设置，属于 entrypoints |
| `src/projectOnboardingState.ts` | `src/state/projectOnboarding.ts` | 项目状态，属于 state 模块 |
| `src/dialogLaunchers.tsx` | `src/screens/dialogs/launchers.tsx` | 对话框启动器，属于 screens |
| `src/interactiveHelpers.tsx` | `src/screens/helpers.tsx` | 交互辅助，属于 screens |
| `src/replLauncher.tsx` | `src/screens/replLauncher.tsx` | REPL 启动器，属于 screens |

### A-2：巨型文件拆分（>2000行）

| 文件 | 行数 | 拆分方案 |
|---|---|---|
| `cli/print.ts` | 5,594 | → `cli/print/headless.ts`, `cli/print/permissions.ts`, `cli/print/mcp.ts`, `cli/print/messages.ts`, `cli/print/streaming.ts` |
| `utils/messages.ts` | 5,512 | → `utils/messages/factory.ts`, `utils/messages/constants.ts`, `utils/messages/normalize.ts`, `utils/messages/system.ts`, `utils/messages/context.ts` |
| `utils/sessionStorage.ts` | 5,105 | → `utils/sessionStorage/storage.ts`, `utils/sessionStorage/search.ts`, `utils/sessionStorage/transcript.ts`, `utils/sessionStorage/migration.ts` |
| `utils/hooks.ts` | 5,022 | → `utils/hooks/executor.ts`, `utils/hooks/matcher.ts`, `utils/hooks/lifecycle.ts`, `utils/hooks/types.ts` |
| `screens/REPL.tsx` | 5,005 | → 方案 B 详细处理 |
| `main.tsx` | 4,683 | → 方案 B 详细处理 |
| `utils/bash/bashParser.ts` | 4,436 | → `utils/bash/parser/tokenizer.ts`, `utils/bash/parser/ast.ts`, `utils/bash/parser/evaluator.ts` |
| `utils/attachments.ts` | 3,997 | → `utils/attachments/processor.ts`, `utils/attachments/imageHandler.ts`, `utils/attachments/fileHandler.ts` |
| `services/api/claude.ts` | 3,419 | → `services/api/claude/client.ts`, `services/api/claude/streaming.ts`, `services/api/claude/retry.ts` |
| `services/mcp/client.ts` | 3,348 | → `services/mcp/client/connection.ts`, `services/mcp/client/tools.ts`, `services/mcp/client/resources.ts` |
| `utils/plugins/pluginLoader.ts` | 3,302 | → `utils/plugins/loader/resolver.ts`, `utils/plugins/loader/validator.ts`, `utils/plugins/loader/installer.ts` |
| `commands/insights.ts` | 3,200 | → `commands/insights/index.ts`, `commands/insights/analyzer.ts`, `commands/insights/renderer.ts` |
| `bridge/bridgeMain.ts` | 2,999 | → `bridge/main/handler.ts`, `bridge/main/protocol.ts`, `bridge/main/lifecycle.ts` |

---

## 方案 B：核心模块拆分

### B-1：main.tsx 拆分 (4,683行)

```
src/main.tsx (精简为 ~200行，仅保留入口逻辑)
├── src/entrypoints/cli/parser.ts        # Commander.js CLI 参数解析
├── src/entrypoints/cli/options.ts       # CLI 选项定义
├── src/entrypoints/cli/subcommands.ts   # 子命令注册
├── src/entrypoints/prefetch.ts          # 预取逻辑 (startDeferredPrefetches)
├── src/entrypoints/migrations.ts        # 迁移逻辑 (runMigrations)
├── src/entrypoints/settings.ts          # 设置加载逻辑
├── src/entrypoints/telemetry.ts         # 遥测初始化
└── src/entrypoints/startup.ts           # 启动流程编排
```

### B-2：REPL.tsx 拆分 (5,005行)

```
src/screens/REPL.tsx (精简为 ~300行，仅保留组件骨架)
├── src/screens/REPL/hooks/useREPLState.ts       # REPL 状态管理
├── src/screens/REPL/hooks/useKeyboardHandlers.ts # 键盘事件处理
├── src/screens/REPL/hooks/useQueryEngine.ts      # 查询引擎集成
├── src/screens/REPL/hooks/useMessageHandlers.ts  # 消息处理
├── src/screens/REPL/components/TranscriptMode.tsx # 转录模式组件
├── src/screens/REPL/components/SearchBar.tsx      # 搜索栏组件
├── src/screens/REPL/components/TerminalTitle.tsx  # 终端标题组件
└── src/screens/REPL/types.ts                      # 类型定义
```

### B-3：print.ts 拆分 (5,594行)

```
src/cli/print.ts (精简为 ~200行，仅保留入口)
├── src/cli/print/headless.ts        # runHeadless + runHeadlessStreaming
├── src/cli/print/permissions.ts     # createCanUseToolWithPermissionPrompt + getCanUseToolFn
├── src/cli/print/mcp.ts            # handleMcpSetServers + reconcileMcpServers
├── src/cli/print/messages.ts       # loadInitialMessages + removeInterruptedMessage
├── src/cli/print/channels.ts       # handleChannelEnable + reregisterChannelHandlerAfterReconnect
├── src/cli/print/initialization.ts # handleInitializeRequest + handleRewindFiles
└── src/cli/print/types.ts          # DynamicMcpState + SdkMcpState + McpSetServersResult
```

---

## 方案 C：架构层面重构

### C-1：建立清晰的分层架构

```
src/
├── domain/              # 领域层 - 核心业务逻辑（无外部依赖）
│   ├── models/          # 领域模型 (Message, Tool, Task, etc.)
│   ├── interfaces/      # 领域接口定义
│   └── events/          # 领域事件
│
├── application/         # 应用层 - 用例编排
│   ├── commands/        # 命令处理器
│   ├── queries/         # 查询处理器
│   └── services/        # 应用服务
│
├── infrastructure/      # 基础设施层 - 外部集成
│   ├── api/             # API 客户端
│   ├── mcp/             # MCP 协议
│   ├── storage/         # 存储（文件系统、会话）
│   ├── auth/            # 认证
│   └── telemetry/       # 遥测
│
└── presentation/        # 表现层 - UI
    ├── screens/         # 屏幕组件
    ├── components/      # 通用组件
    ├── hooks/           # React Hooks
    └── cli/             # CLI 输出
```

### C-2：解决循环依赖

当前已知的循环依赖：
- `main.tsx` ↔ `utils/teammate.ts` ↔ `state/AppState.tsx`
- `commands.ts` ↔ 各 command 模块 ↔ `tools.ts`

解决方案：
1. 引入依赖注入容器
2. 使用接口隔离原则
3. 将共享类型提取到独立的 `types/` 模块

### C-3：建立模块边界

每个顶级模块目录添加 `index.ts` 作为公共 API，内部实现对外不可见。

---

## 方案 D：代码质量提升

### D-1：清理编译产物

- 移除 React Compiler 生成的 `_c` 函数和 `$[n]` 缓存数组
- 还原为标准 React 组件写法

### D-2：统一错误处理

- 建立统一的 `AppError` 基类
- 按模块定义错误类型
- 统一错误日志格式

### D-3：提取公共接口和类型

- 将分散在各文件中的 `type` 和 `interface` 集中到 `types/` 目录
- 建立模块间的类型契约

### D-4：统一命名规范

- 文件名：`camelCase.ts` (工具函数) / `PascalCase.tsx` (组件)
- 目录名：`camelCase/`
- 导出：具名导出优先于默认导出

---

## 执行顺序

1. **Phase 1 (A-1)**: 散落文件归位 + 更新所有 import 路径
2. **Phase 2 (A-2)**: 巨型文件拆分
3. **Phase 3 (B)**: 核心模块深度拆分
4. **Phase 4 (C)**: 架构分层重构
5. **Phase 5 (D)**: 代码质量提升
