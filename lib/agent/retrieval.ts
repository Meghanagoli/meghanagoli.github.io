/**
 * Deterministic keyword retrieval over the portfolio's own data
 * (data/profile.json) — no embeddings, no vector DB, no LLM. Every project,
 * job, skill group, certification, and the about/contact info is pre-split
 * into small text chunks once at module load; a query is scored against
 * each chunk by token overlap (with light concept expansion and fuzzy
 * prefix matching) so the most relevant pieces surface first.
 */
import profile from "@/data/profile.json";
import { expandTokens } from "./concepts";
import type { Intent } from "./types";

export interface RetrievedChunk {
  id: string;
  section: Exclude<Intent, "general">;
  title: string;
  text: string;
  score: number;
}

interface RawChunk {
  id: string;
  section: Exclude<Intent, "general">;
  title: string;
  text: string;
  tokens: Set<string>;
}

const STOPWORDS = new Set(
  (
    "a an the is are was were be been being of for to in on at from with and or " +
    "but so as it its it's this that these those her she her's do does did has " +
    "have had can could would should will shall may might about tell me what " +
    "who where when why how you your i my please give explain describe list " +
    "show me my meghana's meghana"
  ).split(" "),
);

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9+.#]+/g) || [])
    // strip a trailing "." picked up from end-of-sentence punctuation (keeps
    // mid-token dots intact, e.g. "node.js", so only "realpage." -> "realpage")
    .map((t) => t.replace(/\.+$/, ""))
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

/**
 * Unfiltered tokenization used only for intent detection. Words like
 * "about", "who", or "tell" are noise for scoring content chunks (so
 * `tokenize` drops them), but they're exactly the signal that tells us
 * *which* section a generic question ("tell me about her", "who is she")
 * is asking about — so intent detection must see them.
 */
export function rawTokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9+.#]+/g) || [])
    .map((t) => t.replace(/\.+$/, ""))
    .filter((t) => t.length > 1);
}

function buildChunks(): RawChunk[] {
  const chunks: RawChunk[] = [];
  const push = (section: RawChunk["section"], title: string, id: string, text: string) => {
    chunks.push({ id, section, title, text, tokens: new Set(tokenize(`${title} ${text}`)) });
  };

  push("about", "About Meghana", "about-summary", profile.about.summary);
  push(
    "about",
    "How Meghana approaches work",
    "about-approach",
    profile.about.approach.map((a) => `${a.title}: ${a.description}`).join(" "),
  );

  for (const edu of profile.education) {
    push(
      "education",
      `Education at ${edu.institution}`,
      `edu-${edu.institution}`,
      `${edu.degree} at ${edu.institution}${edu.affiliation ? ` (affiliated to ${edu.affiliation})` : ""}, ${edu.location}, ${edu.period}. Key coursework: ${edu.coursework.join(", ")}.`,
    );
  }

  for (const exp of profile.experience) {
    push(
      "experience",
      `${exp.role} at ${exp.company}`,
      `exp-${exp.company}`,
      `${exp.role} at ${exp.company} (${exp.type}), ${exp.period}. ${exp.summary} Key contributions: ${exp.contributions.map((c) => `${c.title}: ${c.description} (${c.stack.join(", ")})`).join(" ")} Responsibilities: ${exp.bullets.join(" ")} Technologies used: ${exp.tags.join(", ")}. Metrics: ${exp.metrics.map((m) => `${m.value} ${m.label}`).join(", ")}.`,
    );
  }

  for (const p of profile.projects) {
    const period = "period" in p ? p.period : "";
    push(
      "projects",
      `Project: ${p.name}`,
      `proj-${p.id}`,
      `${p.name}${period ? ` (${period})` : ""} — ${p.tagline}. Role: ${p.role}. ${p.overview} ${"problem" in p ? p.problem : ""} ${"solution" in p ? p.solution : ""} Highlights: ${p.highlights.join(" ")} Built with: ${p.stack.join(", ")}. Metrics: ${p.metrics.map((m) => `${m.value} ${m.label}`).join(", ")}. Categories: ${p.categories.join(", ")}.`,
    );
  }

  for (const s of profile.skills) {
    push("skills", `Skills: ${s.title}`, `skill-${s.title}`, `${s.title}: ${s.items.join(", ")}.`);
  }

  for (const c of profile.certifications) {
    push(
      "certifications",
      c.title,
      `cert-${c.title}`,
      `${c.type === "achievement" ? "Achievement" : "Certification"}: ${c.title}. ${c.description}`,
    );
  }

  push(
    "contact",
    "Contact & links",
    "contact",
    `Location: ${profile.contact.location}. Email: ${profile.contact.email}. Profiles: ${profile.contact.socials.map((s) => `${s.label} (${s.href})`).join(", ")}. Career goal: ${profile.meta.careerGoal}`,
  );

  return chunks;
}

const CHUNKS = buildChunks();

function scoreChunk(chunk: RawChunk, qTokens: string[], qLower: string): number {
  let score = 0;
  for (const t of qTokens) {
    if (chunk.tokens.has(t)) {
      score += 2;
      continue;
    }
    for (const ct of chunk.tokens) {
      if (ct.length > 3 && t.length > 3 && (ct.startsWith(t) || t.startsWith(ct))) {
        score += 0.6;
        break;
      }
    }
  }
  if (qLower.length > 3 && chunk.text.toLowerCase().includes(qLower)) score += 1.5;
  return score;
}

/** Scores every chunk against a question, optionally restricted to one section, best-first. */
export function scoreChunks(question: string, section?: Exclude<Intent, "general">): RetrievedChunk[] {
  const qTokens = expandTokens(tokenize(question));
  const qLower = question.toLowerCase();
  const pool = section ? CHUNKS.filter((c) => c.section === section) : CHUNKS;

  return pool
    .map((chunk) => ({
      id: chunk.id,
      section: chunk.section,
      title: chunk.title,
      text: chunk.text,
      score: scoreChunk(chunk, qTokens, qLower),
    }))
    .sort((a, b) => b.score - a.score);
}

const MIN_SCORE = 1.2;
const MAX_RESULTS = 4;

/**
 * Retrieves the top scored matches for a question, restricted to `intent`'s
 * section when it names one. Returns an empty array if nothing clears the
 * relevance threshold — callers should fall back to `getSectionChunks` for
 * a specific intent, since "what experience does she have" carries no
 * scorable keywords of its own beyond naming the section.
 */
export function retrieve(question: string, intent: Intent): RetrievedChunk[] {
  const section = intent === "general" ? undefined : intent;
  const ranked = scoreChunks(question, section);
  return ranked.filter((c) => c.score >= MIN_SCORE).slice(0, MAX_RESULTS);
}

/** Every chunk in a section, unscored — the "just show me that section" default. */
export function getSectionChunks(section: Exclude<Intent, "general">): RetrievedChunk[] {
  return CHUNKS.filter((c) => c.section === section).map((c) => ({
    id: c.id,
    section: c.section,
    title: c.title,
    text: c.text,
    score: 0,
  }));
}
