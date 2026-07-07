# 实施计划：Agent 聊天工具

**分支**：`001-agent-chat` | **日期**：2026-06-16 | **规格**：[spec.md](./spec.md)

**输入**：来自 `/specs/001-agent-chat/spec.md` 的功能规格

## 摘要

使用 LangChain.js 构建一个基于本地 Web 的 agent 聊天工具。应用将提供浏览器聊天界面、Express API 端点、支持 OpenAI 兼容聊天模型的 LangChain `createAgent` 运行时、短期对话上下文，以及一个安全的当前时间工具。

## 技术上下文

**语言/版本**：TypeScript on Node.js 20+

**主要依赖**：Express、Vite、React、LangChain.js、`@langchain/openai`、Zod

**存储**：内存/浏览器会话中的对话状态；不使用数据库

**测试**：使用 Vitest，为 API 校验和消息处理编写聚焦的单元测试

**目标平台**：带 Node.js 服务端的本地桌面浏览器

**项目类型**：包含后端 API 和前端 UI 的 Web 应用

**性能目标**：聊天 UI 保持响应；非流式回复在不阻塞浏览器线程的情况下返回提供商结果

**约束**：API key 仅保留在服务端；一个安装命令和一个开发命令；除模型提供商外不依赖外部基础设施

**规模/范围**：单用户本地开发工具，一个活跃浏览器会话

## 宪章检查

*门禁：必须在阶段 0 研究前通过。阶段 1 设计后重新检查。*

- 用户可见的 agent 价值：通过。功能以浏览器聊天和工具支持的回复为中心。
- 安全的模型集成：通过。服务端端点持有提供商凭据。
- 以 LangChain 为中心的设计：通过。Agent 编排使用 LangChain.js `createAgent` 和 `tool`。
- 可测试的对话行为：通过。计划包含单元测试和 quickstart 验证。
- 简单的本地优先运行：通过。Vite 和 Express 通过一个 npm 开发命令运行。

## 项目结构

### 文档（此功能）

```text
specs/001-agent-chat/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── chat-api.md
└── tasks.md
```

### 源代码（仓库根目录）

```text
src/
├── server/
│   ├── agent.ts
│   ├── config.ts
│   ├── index.ts
│   └── types.ts
├── client/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
└── shared/
    └── chat.ts

tests/
└── server/
    └── chat.test.ts
```

**结构决策**：使用单个 TypeScript 项目，并通过 `src/server`、`src/client` 和 `src/shared` 保持本地设置轻量，同时分离 API、UI 和共享消息契约。

## 复杂度跟踪

无宪章违规。
