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
import { matchFaq } from "./faq";
import type { AgentResult } from "./types";

export const MAX_INPUT_CHARS = 300;

// Matches a message that is *only* a greeting (with light punctuation), not
// one that happens to start with "hi" before a real question — "hi, what
// are her skills?" should still go through normal retrieval below.
const GREETING_PATTERN =
  /^(hi+|hey+|hello+|yo+|howdy|greetings|sup|what'?s up|good\s?(morning|afternoon|evening)|namaste)(\s+(there|everyone|friend))?[!.?\s]*$/i;

const GREETING_RESPONSE =
  "Hey there! I'm Meghana's portfolio agent — ask me about her projects, skills, experience, or education and I'll dig up the details.";

const THANKS_PATTERN = /^(thanks|thank\s?you|thx|ty|cheers|appreciate it)[!.\s]*$/i;
const THANKS_RESPONSE = "You're welcome! Let me know if there's anything else you'd like to know about Meghana.";

const BYE_PATTERN = /^(bye|goodbye|see\s?ya|see\s?you|cya|later|take care)[!.\s]*$/i;
const BYE_RESPONSE = "Thanks for stopping by! Feel free to come back anytime with more questions about Meghana.";

export function runAgent(rawQuestion: string): AgentResult {
  const question = rawQuestion.trim().slice(0, MAX_INPUT_CHARS);

  if (!question) {
    return {
      text: "Ask me something about Meghana — her projects, skills, experience, or education are all fair game.",
      matched: false,
    };
  }

  if (GREETING_PATTERN.test(question)) {
    return { text: GREETING_RESPONSE, matched: true };
  }
  if (THANKS_PATTERN.test(question)) {
    return { text: THANKS_RESPONSE, matched: true };
  }
  if (BYE_PATTERN.test(question)) {
    return { text: BYE_RESPONSE, matched: true };
  }

  const faq = matchFaq(question);
  if (faq) return faq;

  const intent = detectIntent(rawTokenize(question));
  let chunks = retrieve(question, intent);

  if (chunks.length === 0 && intent !== "general") {
    chunks = getSectionChunks(intent);
  }

  return buildResponse(intent, chunks);
}
