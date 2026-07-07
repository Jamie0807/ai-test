import { Bot, Clock, Send, UserRound } from "lucide-react";
import { FormEvent, useMemo, useRef, useState } from "react";
import type { ChatHistoryMessage, ChatResponse } from "../shared/chat";

type UiMessage = ChatHistoryMessage & {
  id: string;
  createdAt: string;
};

const starterPrompts = [
  "总结一下你能做什么。",
  "给我一个测试聊天应用的三步计划。",
  "现在本地时间是多少？"
];

function makeMessage(role: UiMessage["role"], content: string): UiMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    createdAt: new Date().toISOString()
  };
}

export function App() {
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const history = useMemo<ChatHistoryMessage[]>(
    () =>
      messages
        .filter((message) => message.role === "user" || message.role === "assistant")
        .slice(-20)
        .map(({ role, content }) => ({ role, content })),
    [messages]
  );

  async function sendMessage(nextInput = input) {
    const text = nextInput.trim();
    if (!text || isSending) return;

    const userMessage = makeMessage("user", text);
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history
        })
      });

      const payload = (await response.json()) as Partial<ChatResponse> & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || "聊天请求失败。");
      }

      setMessages((current) => [...current, makeMessage("assistant", payload.message?.content || "")]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "聊天请求失败。");
    } finally {
      setIsSending(false);
      inputRef.current?.focus();
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  return (
    <main className="app-shell">
      <section className="conversation-panel" aria-label="Agent 聊天">
        <header className="topbar">
          <div>
            <h1>Agent 聊天</h1>
            <p>使用本地服务端工具的 LangChain.js agent</p>
          </div>
          <div className="status-pill">
            <Clock size={16} aria-hidden="true" />
            本地会话
          </div>
        </header>

        <div className="messages" aria-live="polite">
          {messages.length === 0 ? (
            <div className="empty-state">
              <Bot size={34} aria-hidden="true" />
              <div>
                <h2>开始对话</h2>
                <p>可以提问、继续追问，或尝试需要工具支持的提示。</p>
              </div>
              <div className="prompt-row">
                {starterPrompts.map((prompt) => (
                  <button key={prompt} type="button" onClick={() => void sendMessage(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <article className={`message ${message.role}`} key={message.id}>
                <div className="avatar" aria-hidden="true">
                  {message.role === "user" ? <UserRound size={18} /> : <Bot size={18} />}
                </div>
                <div className="bubble">
                  <p>{message.content}</p>
                  <time>{new Date(message.createdAt).toLocaleTimeString()}</time>
                </div>
              </article>
            ))
          )}

          {isSending ? (
            <article className="message assistant">
              <div className="avatar" aria-hidden="true">
                <Bot size={18} />
              </div>
              <div className="bubble pending">
                <span />
                <span />
                <span />
              </div>
            </article>
          ) : null}
        </div>

        {error ? <div className="error-banner">{error}</div> : null}

        <form className="composer" onSubmit={onSubmit}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void sendMessage();
              }
            }}
            placeholder="给 agent 发送消息..."
            rows={2}
          />
          <button type="submit" disabled={isSending || !input.trim()} title="发送消息" aria-label="发送消息">
            <Send size={20} aria-hidden="true" />
          </button>
        </form>
      </section>
    </main>
  );
}
