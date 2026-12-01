"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Send, Sparkles, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/agent/types";
import { runAgent, MAX_INPUT_CHARS } from "@/lib/agent/agent";
import { ChatMessageBubble } from "./ChatMessageBubble";

const WELCOME_MESSAGE =
  "Hi! Ask me about Meghana's RealPage work, projects, skills or education. I only answer from her portfolio, so you will never get made-up details.";

const SUGGESTIONS = [
  "What did Meghana work on at RealPage?",
  "Explain her backend modernization experience.",
  "What is her strongest full-stack project?",
  "What practical experience does she have with GenAI?",
  "What makes her different from other freshers?",
  "What technologies can she work with independently?",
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
        "fixed bottom-24 right-4 z-[65] flex w-[calc(100%-2rem)] max-w-[620px] flex-col overflow-hidden rounded-[26px] border-2 border-accent-deep/40 bg-[rgb(var(--color-chat))] shadow-[0_30px_80px_-12px_rgba(48,44,57,0.55)] ring-1 ring-black/5 transition-all duration-300 sm:bottom-28 sm:right-8",
        "h-[min(720px,calc(100dvh-7rem))]",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <header className="flex items-center justify-between gap-3 border-b border-accent-deep/25 bg-accent-deep/15 px-6 py-5">
        <div className="flex items-center gap-3.5">
          <span className="relative flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent-deep text-bg shadow-soft">
            <Sparkles size={20} />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-panel bg-[#7B9B72]" />
          </span>
          <div>
            <p className="font-serif text-[1.25rem] font-medium leading-tight text-ink">Meghana&rsquo;s Assistant</p>
            <p className="mt-0.5 text-[0.76rem] text-muted">Answers only from her portfolio</p>
          </div>
        </div>
        <button
          onClick={clearConversation}
          aria-label="Clear conversation"
          className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-muted transition-colors hover:bg-body/10 hover:text-accent-deep"
        >
          <Trash2 size={16} />
        </button>
      </header>

      <div ref={scrollRef} className="chat-scroll flex-1 overflow-y-auto px-5 py-6">
        <div className="flex flex-col gap-5">
          {messages.map((m) => (
            <ChatMessageBubble key={m.id} message={m} />
          ))}

          {messages.length === 1 && (
            <div className="mt-1 flex flex-col gap-2.5">
              <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.18em] text-accent-deep">Try asking</p>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-body/15 bg-panel px-4 py-3 text-left text-[0.92rem] leading-snug text-body transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-deep hover:shadow-soft"
                >
                  {s}
                  <ArrowUpRight size={15} className="flex-none text-accent-deep opacity-50 transition-opacity group-hover:opacity-100" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-accent-deep/25 bg-accent-deep/10 p-5">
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
            className="max-h-32 flex-1 resize-none rounded-2xl border border-accent-deep/30 bg-panel px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-accent"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent-deep text-bg transition-opacity disabled:opacity-40"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
