"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/agent/types";
import { runAgent, MAX_INPUT_CHARS } from "@/lib/agent/agent";
import { ChatMessageBubble } from "./ChatMessageBubble";

const WELCOME_MESSAGE =
  "Hi! Ask me about Meghana's projects, skills, experience, or education, and I'll help you find what you're looking for.";

const SUGGESTIONS = [
  "What has Meghana built?",
  "What are her technical skills?",
  "Tell me about her experience at RealPage.",
  "What AI projects has she worked on?",
];

function makeId() {
  return Math.random().toString(36).slice(2);
}

function scrollToAndHighlight(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.classList.add("agent-highlight");
  window.setTimeout(() => el.classList.remove("agent-highlight"), 1600);
}

export function ChatPanel({ open }: { open: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 150);
      return () => clearTimeout(t);
    }
  }, [open]);

  function handleSend(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;

    setInput("");
    const userMsg: ChatMessage = { id: makeId(), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);

    const result = runAgent(trimmed);
    setMessages((prev) => [...prev, { id: makeId(), role: "assistant", content: result.text }]);

    if (result.scrollTo) scrollToAndHighlight(result.scrollTo);
  }

  function clearConversation() {
    setMessages([{ id: "welcome", role: "assistant", content: WELCOME_MESSAGE }]);
  }

  return (
    <div
      id="ai-chat-panel"
      role="dialog"
      aria-modal="false"
      aria-label="Meghana's portfolio agent"
      className={cn(
        "fixed bottom-24 right-4 z-[65] flex w-[calc(100%-2rem)] max-w-[400px] flex-col overflow-hidden rounded-[22px] border border-body/10 bg-panel shadow-lifted transition-all duration-300 sm:bottom-28 sm:right-8",
        "h-[min(600px,calc(100dvh-8rem))]",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <header className="flex items-center justify-between gap-3 border-b border-body/10 bg-accent-pale/60 px-5 py-4">
        <div>
          <p className="font-serif text-[1.15rem] font-medium text-ink">Meghana&rsquo;s Assistant</p>
          <p className="text-[0.7rem] text-muted">Ask about her projects, skills, or experience</p>
        </div>
        <button
          onClick={clearConversation}
          aria-label="Clear conversation"
          className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-muted transition-colors hover:bg-panel/60 hover:text-accent-deep"
        >
          <Trash2 size={15} />
        </button>
      </header>

      <div ref={scrollRef} className="chat-scroll flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-3">
          {messages.map((m) => (
            <ChatMessageBubble key={m.id} message={m} />
          ))}

          {messages.length === 1 && (
            <div className="mt-2 flex flex-col gap-2">
              <p className="text-[0.72rem] uppercase tracking-wide text-muted">Try asking</p>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="rounded-xl border border-body/15 bg-panel/70 px-3.5 py-2.5 text-left text-[0.85rem] text-body transition-colors hover:border-accent hover:bg-accent-pale"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-body/10 p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-end gap-2"
        >
          <label htmlFor="ai-chat-input" className="sr-only">
            Ask a question about Meghana
          </label>
          <textarea
            id="ai-chat-input"
            ref={inputRef}
            value={input}
            maxLength={MAX_INPUT_CHARS}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend(input);
              }
            }}
            placeholder="Ask about Meghana's work…"
            rows={1}
            className="max-h-28 flex-1 resize-none rounded-xl border border-body/15 bg-panel/70 px-3.5 py-2.5 text-[0.9rem] text-ink outline-none transition-colors focus:border-accent"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-accent-deep text-bg transition-opacity disabled:opacity-40"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
