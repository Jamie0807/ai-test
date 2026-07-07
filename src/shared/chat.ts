import { z } from "zod";

export const chatRoleSchema = z.enum(["system", "user", "assistant"]);

export const chatHistoryMessageSchema = z.object({
  role: chatRoleSchema,
  content: z.string().trim().min(1).max(8000)
});

export const chatRequestSchema = z.object({
  message: z.string().trim().min(1, "消息不能为空。").max(8000),
  history: z.array(chatHistoryMessageSchema).max(20).default([])
});

export const chatResponseSchema = z.object({
  message: z.object({
    role: z.literal("assistant"),
    content: z.string()
  })
});

export type ChatRole = z.infer<typeof chatRoleSchema>;
export type ChatHistoryMessage = z.infer<typeof chatHistoryMessageSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatResponse = z.infer<typeof chatResponseSchema>;
