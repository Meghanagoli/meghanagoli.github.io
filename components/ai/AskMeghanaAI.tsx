"use client";

import { useState } from "react";
import { ChatButton } from "./ChatButton";
import { ChatPanel } from "./ChatPanel";

/**
 * Entry point mounted once in the page layout. The assistant is a
 * deterministic, keyword-based retrieval agent (see lib/agent/) — no LLM,
 * no model download, no network request. It's ready the instant the panel
 * opens.
 */
export function AskMeghanaAI() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ChatButton open={open} onClick={() => setOpen((v) => !v)} />
      <ChatPanel open={open} />
    </>
  );
}
