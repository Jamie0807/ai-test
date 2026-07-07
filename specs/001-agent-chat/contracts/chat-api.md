# 聊天 API 契约

## POST `/api/chat`

将当前用户消息和最近对话历史发送给服务端 agent，并返回助手回复。

### 请求

```json
{
  "message": "现在几点？",
  "history": [
    {
      "role": "user",
      "content": "你好"
    },
    {
      "role": "assistant",
      "content": "你好。需要我帮什么？"
    }
  ]
}
```

规则：

- `message` 为必填，且必须包含非空白文本。
- `history` 为可选，可包含最近的 `user`、`assistant` 或 `system` 消息。
- 永远不从浏览器接收提供商凭据。

### 成功响应

```json
{
  "message": {
    "role": "assistant",
    "content": "当前时间是 2026-06-16T10:00:00.000Z。"
  }
}
```

### 错误响应

```json
{
  "error": "未配置 OPENAI_API_KEY。"
}
```

状态码：

- `200`：已返回助手回复。
- `400`：请求无效。
- `500`：服务端、提供商或 agent 失败。
