import { Fragment } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/agent/types";

/** Renders `**bold**` segments as <strong> — the only inline markup the agent's templates use. */
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Splits text into paragraphs; lines starting with "•" become spaced bullet rows. */
function renderBody(text: string) {
  return text.split(/\n{2,}/).map((block, bi) => (
    <div key={bi} className="space-y-2">
      {block.split("\n").map((line, li) =>
        line.startsWith("•") ? (
          <p key={li} className="flex gap-2.5">
            <span className="mt-[0.55em] h-1.5 w-1.5 flex-none rounded-full bg-accent-deep" />
            <span>{renderInline(line.replace(/^•\s*/, ""))}</span>
          </p>
        ) : (
          <p key={li}>{renderInline(line)}</p>
        ),
      )}
    </div>
  ));
}

export function ChatMessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex items-end gap-2.5", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <span className="mb-1 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-panel text-accent-deep shadow-soft">
          <Sparkles size={15} />
        </span>
      )}
      <div
        className={cn(
          "max-w-[88%] space-y-3.5 rounded-3xl px-5 py-3.5 text-[0.95rem] leading-[1.65] shadow-soft",
          isUser ? "rounded-br-md bg-accent-deep text-bg" : "rounded-bl-md border border-accent-deep/15 bg-panel text-body",
        )}
      >
        {renderBody(message.content)}
      </div>
    </div>
  );
}
