/**
 * Curated recruiter questions. Answers are written once in data/profile.json
 * (grounded in the same facts shown on the page), so the agent never has to
 * improvise on the questions recruiters ask most. A question matches either
 * exactly (suggestion chips) or when it hits enough of an entry's keywords.
 */
import profile from "@/data/profile.json";
import { rawTokenize } from "./retrieval";
import { stem } from "./stem";
import type { AgentResult } from "./types";

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const ENTRIES = profile.faq.map((f) => ({
  ...f,
  normQuestion: norm(f.question),
  stems: new Set(f.keywords.map((k) => stem(k))),
}));

const MIN_HITS = 2;

export function matchFaq(question: string): AgentResult | null {
  const nq = norm(question);
  const tokens = new Set(rawTokenize(question).map(stem));

  let best: (typeof ENTRIES)[number] | null = null;
  let bestHits = 0;

  for (const e of ENTRIES) {
    if (e.normQuestion === nq) {
      best = e;
      bestHits = Infinity;
      break;
    }
    let hits = 0;
    for (const t of tokens) if (e.stems.has(t)) hits++;
    if (hits > bestHits) {
      best = e;
      bestHits = hits;
    }
  }

  if (!best || bestHits < MIN_HITS) return null;

  return {
    text: `${best.answer}\n\n→ See the ${best.linkLabel} section for more.`,
    scrollTo: best.link,
    matched: true,
  };
}
