"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { FiSend, FiCpu, FiUser, FiTerminal, FiTrash2 } from "react-icons/fi";

interface ChatMessage {
  role: "user" | "ai";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What are Anish's key skills?",
  "Tell me about his projects",
  "What's his experience?",
  "What certifications does he have?",
];

const SUGGESTED_QUESTIONS_JP = [
  "アニッシュのスキルは？",
  "プロジェクトについて教えて",
  "経験は何ですか？",
  "資格は何ですか？",
];

export default function AIChatSection() {
  const { lang } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  // Scroll only the chat container (not the page)
  const scrollChatToBottom = useCallback(() => {
    const container = chatContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, []);

  // Auto-scroll chat container when messages change
  useEffect(() => {
    scrollChatToBottom();
  }, [messages, scrollChatToBottom]);

  const handleSend = async (text?: string) => {
    const question = text || input.trim();
    if (!question || isStreaming) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setIsStreaming(true);

    // Add empty AI message placeholder
    setMessages((prev) => [...prev, { role: "ai", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });

      if (!res.ok) {
        throw new Error("API error");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error("No reader");

      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n").filter((l) => l.trim() !== "");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              if (parsed.content) {
                accumulated += parsed.content;
                const newContent = accumulated;
                setMessages((prev) => {
                  const updated = [...prev];
                  updated[updated.length - 1] = {
                    role: "ai",
                    content: newContent,
                  };
                  return updated;
                });
              }
            } catch {
              // Skip malformed
            }
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "ai",
          content:
            lang === "jp"
              ? "申し訳ありませんが、接続に問題があります。もう一度お試しください。"
              : "Sorry, I'm having trouble connecting. Please try again.",
        };
        return updated;
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  const suggestions = lang === "jp" ? SUGGESTED_QUESTIONS_JP : SUGGESTED_QUESTIONS;

  return (
    <section id="ai" ref={sectionRef} className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="jp-accent block mb-2">人工知能</span>
          <h2 className="text-4xl md:text-5xl font-bold text-soft-white mb-4">
            {lang === "jp" ? "AI アシスタント" : "Ask My AI"}
          </h2>
          <p className="text-xl text-muted-gray font-mono max-w-lg mx-auto">
            {lang === "jp"
              ? "私について何でも聞いてください。"
              : "Ask anything about me — powered by AI."}
          </p>
          <div className="section-divider mt-6" />
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative"
        >
          {/* Terminal Window */}
          <div className="terminal-window overflow-hidden" style={{ border: "1px solid rgba(0, 245, 255, 0.2)" }}>
            {/* Terminal Header */}
            <div className="terminal-header justify-between">
              <div className="flex items-center gap-2">
                <div className="terminal-dot bg-neon-red" />
                <div className="terminal-dot bg-yellow-500" />
                <div className="terminal-dot bg-green-500" />
                <span className="text-muted-gray text-xs font-mono ml-2 flex items-center gap-1">
                  <FiTerminal size={12} />
                  anish_ai_assistant.exe
                </span>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={clearChat}
                  className="text-muted-gray hover:text-neon-red transition-colors p-1"
                  title="Clear chat"
                  suppressHydrationWarning
                >
                  <FiTrash2 size={14} />
                </button>
              )}
            </div>

            {/* Messages Area — scrollable container */}
            <div
              ref={chatContainerRef}
              className="p-4 md:p-6 min-h-[300px] max-h-[500px] overflow-y-auto space-y-4"
              style={{
                background: "rgba(0, 0, 0, 0.6)",
                scrollbarWidth: "thin",
                scrollbarColor: "#00F5FF20 transparent",
              }}
            >
              {/* Welcome message */}
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                    style={{
                      background: "linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(255, 102, 204, 0.1))",
                      border: "1px solid rgba(0, 245, 255, 0.2)",
                    }}
                  >
                    <FiCpu size={28} className="text-neon-cyan" />
                  </motion.div>
                  <p className="text-muted-gray font-mono text-sm mb-6">
                    {lang === "jp"
                      ? "こんにちは！アニッシュについて何でも聞いてください。"
                      : "Hi! I'm Anish's AI assistant. Ask me anything about his skills, projects, or experience."}
                  </p>

                  {/* Suggested Questions */}
                  <div className="flex flex-wrap justify-center gap-2">
                    {suggestions.map((q, i) => (
                      <motion.button
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        onClick={() => handleSend(q)}
                        suppressHydrationWarning
                        className="px-3 py-2 text-xs font-mono rounded-lg transition-all duration-300 hover:scale-[1.03]"
                        style={{
                          background: "rgba(0, 245, 255, 0.05)",
                          border: "1px solid rgba(0, 245, 255, 0.15)",
                          color: "rgba(0, 245, 255, 0.7)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "rgba(0, 245, 255, 0.12)";
                          e.currentTarget.style.borderColor = "rgba(0, 245, 255, 0.4)";
                          e.currentTarget.style.color = "#00F5FF";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "rgba(0, 245, 255, 0.05)";
                          e.currentTarget.style.borderColor = "rgba(0, 245, 255, 0.15)";
                          e.currentTarget.style.color = "rgba(0, 245, 255, 0.7)";
                        }}
                      >
                        {q}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Messages — no AnimatePresence to avoid re-render glitches during streaming */}
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  style={{
                    animation: "fade-in 0.3s ease-out",
                  }}
                >
                  {/* AI Avatar */}
                  {msg.role === "ai" && (
                    <div
                      className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-1"
                      style={{
                        background: "linear-gradient(135deg, rgba(0, 245, 255, 0.15), rgba(255, 102, 204, 0.15))",
                        border: "1px solid rgba(0, 245, 255, 0.25)",
                      }}
                    >
                      <FiCpu size={14} className="text-neon-cyan" />
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-xl text-sm font-mono leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "text-soft-white"
                        : "text-soft-white/90"
                    }`}
                    style={
                      msg.role === "user"
                        ? {
                            background: "linear-gradient(135deg, rgba(255, 59, 59, 0.15), rgba(255, 102, 204, 0.1))",
                            border: "1px solid rgba(255, 59, 59, 0.25)",
                          }
                        : {
                            background: "rgba(255, 255, 255, 0.03)",
                            border: "1px solid rgba(255, 255, 255, 0.06)",
                          }
                    }
                  >
                    {msg.content || (
                      <span className="text-neon-cyan/60 thinking-dots">
                        {lang === "jp" ? "考え中" : "Thinking"}
                      </span>
                    )}
                  </div>

                  {/* User Avatar */}
                  {msg.role === "user" && (
                    <div
                      className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-1"
                      style={{
                        background: "rgba(255, 59, 59, 0.1)",
                        border: "1px solid rgba(255, 59, 59, 0.25)",
                      }}
                    >
                      <FiUser size={14} className="text-neon-red" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div
              className="p-4 flex gap-3 items-center"
              style={{
                background: "rgba(0, 245, 255, 0.02)",
                borderTop: "1px solid rgba(0, 245, 255, 0.1)",
              }}
            >
              <span className="text-neon-cyan font-mono text-sm hidden sm:block">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isStreaming}
                suppressHydrationWarning
                className="flex-1 bg-transparent border-none outline-none text-soft-white font-mono text-sm placeholder-muted-gray/40"
                placeholder={
                  isStreaming
                    ? lang === "jp"
                      ? "応答を待っています..."
                      : "Waiting for response..."
                    : lang === "jp"
                      ? "アニッシュについて聞いてください..."
                      : "Ask about Anish..."
                }
              />
              <button
                onClick={() => handleSend()}
                disabled={isStreaming || !input.trim()}
                suppressHydrationWarning
                className={`p-2.5 rounded-lg transition-all duration-300 ${
                  isStreaming || !input.trim()
                    ? "opacity-30 cursor-not-allowed"
                    : "hover:scale-110"
                }`}
                style={{
                  background: isStreaming || !input.trim()
                    ? "rgba(0, 245, 255, 0.05)"
                    : "rgba(0, 245, 255, 0.1)",
                  border: "1px solid rgba(0, 245, 255, 0.2)",
                  color: "#00F5FF",
                }}
              >
                <FiSend size={16} />
              </button>
            </div>
          </div>

          {/* Decorative glow */}
          <div
            className="absolute -inset-1 rounded-xl -z-10 opacity-20 blur-xl"
            style={{
              background: "linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(255, 102, 204, 0.05))",
            }}
          />
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-muted-gray/50 text-xs font-mono mt-4 tracking-wide"
        >
          {lang === "jp"
            ? "⚡ NVIDIA AI により駆動 — ポートフォリオデータに基づいて回答"
            : "⚡ Powered by NVIDIA AI — Responses based on portfolio data"}
        </motion.p>
      </div>
    </section>
  );
}
