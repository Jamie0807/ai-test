import type { ChatHistoryMessage } from "../shared/chat";

export type AgentInput = {
  message: string;
  history: ChatHistoryMessage[];
};

export type AgentResult = {
  content: string;
};
