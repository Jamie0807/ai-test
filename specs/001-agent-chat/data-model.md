# 数据模型：Agent 聊天工具

## ChatMessage

- `id`：客户端唯一标识符。
- `role`：`user`、`assistant` 或 `system`。
- `content`：显示在聊天记录中的消息文本。
- `createdAt`：用于显示和排序的 ISO 时间戳。

校验：

- `content` 去除首尾空白后必须非空。
- 用户提交内容在发送到 API 前会限制长度。
- 只有受支持的角色可以发送到 API。

## ChatSession

- `messages`：有序的 `ChatMessage` 列表。
- `status`：`idle`、`sending` 或 `error`。
- `error`：可选的用户可见错误消息。

规则：

- 新用户消息会在 API 调用前追加。
- API 成功响应后追加助手消息。
- 失败请求会保留用户消息，并显示可恢复的错误。
- 只有最近消息会发送到服务端作为模型上下文。

## AgentTool

- `name`：稳定的工具标识符。
- `description`：提供给 agent 的说明文本。
- `schema`：Zod 输入 schema。
- `handler`：返回文本的服务端函数。

初始工具：

- `current_time`：返回当前 ISO 时间戳和本地时区标签。
