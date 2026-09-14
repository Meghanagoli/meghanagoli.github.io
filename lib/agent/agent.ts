/**
 * Orchestrates the whole "portfolio RAG without embeddings" pipeline:
 *
 *   question -> detect intent (raw tokens) -> scored retrieval in that
 *   section -> if nothing scores, fall back to that section's full content
 *   (a generic "what experience does she have" carries no scorable keywords
 *   beyond naming the section it wants) -> templated response
 *
 * There is no LLM anywhere in this file. Every answer is assembled from
 * data/profile.json via plain keyword matching, so it can never invent a
 * fact that isn't already on the page — and it never needs a network
 * request, an API key, or a model download to work.
 */
import { detectIntent } from "./intent";
import { retrieve, rawTokenize, getSectionChunks } from "./retrieval";
import { buildResponse } from "./responses";
import type { AgentResult } from "./types";

export const MAX_INPUT_CHARS = 300;

export function runAgent(rawQuestion: string): AgentResult {
  const question = rawQuestion.trim().slice(0, MAX_INPUT_CHARS);

  if (!question) {
    return {
      text: "Ask me something about Meghana — her projects, skills, experience, or education are all fair game.",
      matched: false,
    };
  }

  const intent = detectIntent(rawTokenize(question));
  let chunks = retrieve(question, intent);

  if (chunks.length === 0 && intent !== "general") {
    chunks = getSectionChunks(intent);
  }

  return buildResponse(intent, chunks);
}
