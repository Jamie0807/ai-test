# 任务：Agent 聊天工具

**输入**：来自 `/specs/001-agent-chat/` 的设计文档

**前置条件**：plan.md、spec.md、research.md、data-model.md、contracts/

**测试**：为 API 校验和 agent 消息处理包含聚焦的单元测试。

**组织方式**：任务按用户故事分组，以支持独立实现和测试。

## 阶段 1：设置（共享基础设施）

**目的**：项目初始化和基础结构

- [x] T001 在 package.json 中创建 TypeScript 包元数据
- [x] T002 [P] 在 tsconfig.json 中配置 TypeScript
- [x] T003 [P] 在 index.html 和 vite.config.ts 中配置 Vite React 入口
- [x] T004 [P] 在 .env.example 中添加环境变量示例

---

## 阶段 2：基础能力（阻塞性前置条件）

**目的**：用户故事开始前必须完成的核心基础设施

- [x] T005 在 src/shared/chat.ts 中定义共享聊天请求和响应 schema
- [x] T006 在 src/server/config.ts 中实现服务端配置加载
- [x] T007 在 src/server/index.ts 中实现服务端启动和中间件
- [x] T008 在 src/client/main.tsx 和 src/client/App.tsx 中创建基础客户端应用外壳
- [x] T009 在 src/client/styles.css 中添加全局 UI 样式

---

## 阶段 3：用户故事 1 - 与 Agent 聊天（优先级：P1）MVP

**目标**：用户发送消息并收到助手回复。

**独立测试**：启动应用，发送一个有效提示，观察助手回复或清晰的设置错误。

### 用户故事 1 的测试

- [x] T010 [P] [US1] 在 tests/server/chat.test.ts 中添加请求校验测试

### 用户故事 1 的实现

- [x] T011 [US1] 在 src/server/agent.ts 中实现 LangChain agent 回复函数
- [x] T012 [US1] 在 src/server/index.ts 中添加 POST /api/chat 路由
- [x] T013 [US1] 在 src/client/App.tsx 中实现浏览器消息提交流程
- [x] T014 [US1] 在 src/client/App.tsx 中渲染用户、助手、加载和错误状态

---

## 阶段 4：用户故事 2 - 继续对话（优先级：P2）

**目标**：追问提示会使用最近的对话上下文。

**独立测试**：先提问，再提出一个依赖先前上下文的追问。

### 用户故事 2 的实现

- [x] T015 [US2] 从 src/client/App.tsx 发送最近聊天记录历史
- [x] T016 [US2] 在 src/server/agent.ts 中将请求历史转换为 LangChain 消息
- [x] T017 [US2] 在 src/client/App.tsx 中将客户端历史裁剪到有界的最近上下文

---

## 阶段 5：用户故事 3 - 使用内置工具（优先级：P3）

**目标**：Agent 可以调用安全的服务端当前时间工具。

**独立测试**：询问当前本地时间，并验证回复来自工具结果。

### 用户故事 3 的实现

- [x] T018 [US3] 在 src/server/agent.ts 中添加 current_time LangChain 工具
- [x] T019 [US3] 在 src/server/agent.ts 中更新系统提示以说明安全工具使用
- [x] T020 [US3] 在 specs/001-agent-chat/quickstart.md 中添加 quickstart 验证提示

---

## 阶段 6：打磨与横切事项

**目的**：文档、验证和最终清理

- [x] T021 [P] 使用设置和运行命令更新 README.md
- [x] T022 运行 npm test 并修复失败
- [x] T023 运行 npm run build 并修复失败
- [ ] T024 使用已配置的 API key 手动验证 quickstart

---

## 依赖与执行顺序

- 阶段 1 先于阶段 2。
- 阶段 2 先于所有用户故事。
- US1 是 MVP，应首先完成。
- US2 依赖 US1 的聊天请求流程。
- US3 依赖 US1 的 agent 设置。
- 打磨工作依赖已选择的用户故事。

## 并行机会

- T002、T003 和 T004 可以并行执行。
- T008 和 T009 可以在 T003 后执行，且无需触碰服务端文件。
- schema 存在后，T010 可以与 UI 实现并行执行。

## 实施策略

1. 完成设置和基础文件。
2. 将 US1 交付为可运行的聊天 MVP。
3. 为 US2 添加对话上下文。
4. 为 US3 添加工具使用能力。
5. 运行自动化检查和 quickstart 验证。
