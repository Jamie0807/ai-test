import "dotenv/config";

export type AppConfig = {
  openAIApiKey?: string;
  openAIBaseURL?: string;
  openAIModel: string;
  openAITimeoutMs: number;
  port: number;
};

export function loadConfig(): AppConfig {
  return {
    openAIApiKey: process.env.OPENAI_API_KEY,
    openAIBaseURL: process.env.OPENAI_BASE_URL,
    openAIModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
    openAITimeoutMs: Number(process.env.OPENAI_TIMEOUT_MS || 30000),
    port: Number(process.env.PORT || 8787)
  };
}
