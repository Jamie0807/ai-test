import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";
import { tool } from "@langchain/core/tools";
import { createAgent } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { z } from "zod";
import type { AppConfig } from "./config";
import type { AgentInput, AgentResult } from "./types";

const systemPrompt =
  "你是一个简洁的本地 agent 聊天助手。对于事实性或实用类问题，如果可用工具有帮助，请使用工具。回答要实用、直接，并优先使用中文。";

export function createCurrentTimeTool() {
  return tool(
    async ({ timezone }: { timezone?: string }) => {
      const now = new Date();
      const requestedTimezone = timezone?.trim() || Intl.DateTimeFormat().resolvedOptions().timeZone;

      return JSON.stringify({
        iso: now.toISOString(),
        timezone: requestedTimezone,
        display: new Intl.DateTimeFormat("zh-CN", {
          dateStyle: "full",
          timeStyle: "long",
          timeZone: requestedTimezone
        }).format(now)
      });
    },
    {
      name: "current_time",
      description: "获取当前日期和时间，可选择指定 IANA 时区。",
      schema: z.object({
        timezone: z.string().optional().describe("可选的 IANA 时区，例如 Asia/Shanghai 或 America/New_York。")
      })
    }
  );
}

function toLangChainMessages(history: AgentInput["history"], message: string) {
  const recentHistory = history.slice(-20).map((item) => {
    if (item.role === "user") return new HumanMessage(item.content);
    if (item.role === "assistant") return new AIMessage(item.content);
    return new SystemMessage(item.content);
  });

  return [new SystemMessage(systemPrompt), ...recentHistory, new HumanMessage(message)];
}

function getTextContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part === "object" && "text" in part) {
          return String((part as { text: unknown }).text);
        }
        return "";
      })
      .filter(Boolean)
      .join("\n");
  }
  return String(content ?? "");
}

export async function runAgent(input: AgentInput, config: AppConfig): Promise<AgentResult> {
  if (!config.openAIApiKey) {
    throw new Error("未配置 OPENAI_API_KEY。");
  }

  const model = new ChatOpenAI({
    apiKey: config.openAIApiKey,
    configuration: config.openAIBaseURL ? { baseURL: config.openAIBaseURL } : undefined,
    model: config.openAIModel,
    timeout: config.openAITimeoutMs,
    maxRetries: 0,
    temperature: 0.2
  });

  const agent = createAgent({
    model,
    tools: [createCurrentTimeTool()]
  });

  const result = await agent.invoke({
    messages: toLangChainMessages(input.history, input.message)
  });

  const messages = Array.isArray(result.messages) ? result.messages : [];
  const lastMessage = messages[messages.length - 1];
  const content = getTextContent(lastMessage?.content).trim();

  return {
    content: content || "我无法生成回复。"
  };
}
