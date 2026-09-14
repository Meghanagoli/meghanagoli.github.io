import { Fragment } from "react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/agent/types";

/** Renders `**bold**` segments as <strong> — the only markup the agent's templates use. */
function renderFormatted(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function ChatMessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.92rem] leading-relaxed",
          isUser ? "rounded-br-sm bg-accent-deep text-bg" : "rounded-bl-sm bg-accent-pale text-ink",
        )}
      >
        {renderFormatted(message.content)}
      </div>
    </div>
  );
}
