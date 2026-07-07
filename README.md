# Agent 聊天工具

一个本地运行的浏览器 agent 聊天工具。前端使用 React 和 Vite，后端使用 Express，agent 运行时基于 LangChain.js，并通过 OpenAI 兼容聊天模型生成回复。

## 功能

- 浏览器聊天界面，支持连续追问和短期上下文。
- 服务端 `/api/chat` 端点负责模型调用，API key 不暴露给浏览器。
- LangChain.js agent 集成 `current_time` 工具，可回答当前时间相关问题。
- 使用 Zod 校验请求结构和消息长度。

## 技术栈

- Node.js 20+
- TypeScript
- React 19
- Vite
- Express 5
- LangChain.js、`@langchain/openai`
- Vitest

## 项目结构

```text
src/
├── client/      # React 聊天界面
├── server/      # Express API、配置和 LangChain agent
└── shared/      # 前后端共享的聊天契约

tests/
└── server/      # API 和 agent 行为测试

specs/
└── 001-agent-chat/  # 功能规格、计划和快速开始文档
```

## 环境变量

先复制示例配置：

```bash
cp .env.example .env
```

可用变量：

| 变量 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `OPENAI_API_KEY` | 是 | 无 | OpenAI 或 OpenAI 兼容服务的 API key。 |
| `OPENAI_BASE_URL` | 否 | 无 | OpenAI 兼容代理或第三方服务地址。 |
| `OPENAI_MODEL` | 否 | `gpt-4o-mini` | 聊天模型名称。 |
| `OPENAI_TIMEOUT_MS` | 否 | `30000` | 模型请求超时时间，单位毫秒。 |
| `PORT` | 否 | `8787` | Express 服务端口。 |

## 安装

```bash
npm install
```

## 开发运行

```bash
npm run dev
```

该命令会同时启动：

- Express API 服务：`http://localhost:8787`
- Vite 前端服务：`http://localhost:5173`

打开终端中显示的 Vite 地址即可使用。开发环境下，Vite 会把 `/api` 请求代理到 Express 服务。

## 常用命令

```bash
npm test
npm run build
npm run preview
```

- `npm test`：运行 Vitest 测试。
- `npm run build`：执行 TypeScript 检查并构建前端到 `dist/client`。
- `npm run preview`：预览生产构建。

## API

### `GET /api/health`

返回服务健康状态。

### `POST /api/chat`

请求体：

```json
{
  "message": "现在本地时间是多少？",
  "history": [
    {
      "role": "user",
      "content": "总结一下你能做什么。"
    },
    {
      "role": "assistant",
      "content": "我可以回答问题、协助规划，并在需要时使用当前时间工具。"
    }
  ]
}
```

响应体：

```json
{
  "message": {
    "role": "assistant",
    "content": "..."
  }
}
```

`history` 最多保留 20 条消息；单条消息最多 8000 个字符。

## 验证流程

启动开发服务后，可以在页面中尝试：

1. 发送 `总结一下你能做什么。`，确认可以收到助手回复。
2. 发送 `给我一个测试聊天应用的三步计划。`，再追问 `把第二步写得更详细。`，确认上下文生效。
3. 发送 `现在本地时间是多少？`，确认 agent 可使用服务端当前时间工具。
