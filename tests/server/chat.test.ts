import { describe, expect, it } from "vitest";
import { chatRequestSchema } from "../../src/shared/chat";
import { createCurrentTimeTool } from "../../src/server/agent";

describe("chat request schema", () => {
  it("rejects empty messages", () => {
    expect(() => chatRequestSchema.parse({ message: "   ", history: [] })).toThrow();
  });

  it("accepts a valid message with recent history", () => {
    const payload = chatRequestSchema.parse({
      message: "继续这个话题",
      history: [{ role: "assistant", content: "上一条回复" }]
    });

    expect(payload.message).toBe("继续这个话题");
    expect(payload.history).toHaveLength(1);
  });
});

describe("current time tool", () => {
  it("returns an ISO timestamp", async () => {
    const currentTime = createCurrentTimeTool();
    const result = await currentTime.invoke({ timezone: "UTC" });
    const parsed = JSON.parse(String(result)) as { iso: string; timezone: string };

    expect(parsed.timezone).toBe("UTC");
    expect(Number.isNaN(Date.parse(parsed.iso))).toBe(false);
  });
});
