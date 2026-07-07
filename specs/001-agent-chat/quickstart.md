# 快速开始：Agent 聊天工具

## 前置条件

- Node.js 20 或更高版本
- `OPENAI_API_KEY` 中配置 OpenAI 兼容 API key

## 设置

```bash
npm install
cp .env.example .env
```

编辑 `.env` 并设置 `OPENAI_API_KEY`。

## 本地运行

```bash
npm run dev
```

打开终端中显示的 Vite 地址。

## 验证用户故事 1

1. 发送：`总结一下你能做什么。`
2. 预期：聊天记录中出现助手回复。

## 验证用户故事 2

1. 询问：`给我一个测试聊天应用的三步计划。`
2. 追问：`把第二步写得更详细。`
3. 预期：第二次回答引用了之前的计划。

## 验证用户故事 3

1. 询问：`现在本地时间是多少？`
2. 预期：回复中包含由服务端工具提供的当前时间。

## 运行检查

```bash
npm test
npm run build
```
