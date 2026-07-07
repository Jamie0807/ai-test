import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ZodError } from "zod";
import { chatRequestSchema } from "../shared/chat";
import { runAgent } from "./agent";
import { loadConfig } from "./config";

export function createApp() {
  const app = express();
  const config = loadConfig();

  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const payload = chatRequestSchema.parse(req.body);
      const result = await runAgent(payload, config);

      res.json({
        message: {
          role: "assistant",
          content: result.content
        }
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ error: error.issues[0]?.message || "聊天请求无效。" });
        return;
      }

      const message = error instanceof Error ? error.message : "Agent 请求失败。";
      const status = message.includes("OPENAI_API_KEY") ? 500 : 500;
      res.status(status).json({ error: message });
    }
  });

  const dirname = path.dirname(fileURLToPath(import.meta.url));
  const clientDir = path.resolve(dirname, "../../dist/client");
  app.use(express.static(clientDir));
  app.get(/.*/, (_req, res) => {
    res.sendFile(path.join(clientDir, "index.html"));
  });

  return { app, config };
}

if (process.env.NODE_ENV !== "test") {
  const { app, config } = createApp();
  app.listen(config.port, () => {
    console.log(`Agent 聊天服务正在监听 http://localhost:${config.port}`);
  });
}
