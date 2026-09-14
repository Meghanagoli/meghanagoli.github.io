"use client";

import { Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-[70] flex items-center gap-3 sm:bottom-8 sm:right-8">
      {!open && (
        <span className="hidden rounded-full bg-contrast px-4 py-2 text-[0.82rem] font-medium text-on-contrast shadow-soft sm:inline-block">
          Ask my assistant
        </span>
      )}
      <button
        onClick={onClick}
        aria-label={open ? "Close Meghana's Assistant" : "Open Meghana's Assistant — ask about her work"}
        aria-expanded={open}
        aria-controls="ai-chat-panel"
        className={cn(
          "relative flex h-14 w-14 flex-none items-center justify-center rounded-full shadow-lifted transition-all duration-300 hover:-translate-y-0.5",
          open ? "bg-contrast text-on-contrast" : "bg-accent-deep text-bg",
        )}
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
        {!open && (
          <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-accent" />
          </span>
        )}
      </button>
    </div>
  );
}
