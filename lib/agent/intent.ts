import type { Intent } from "./types";
import { stem } from "./stem";

const INTENT_KEYWORDS: Record<Exclude<Intent, "general">, string[]> = {
  projects: ["project", "built", "build", "developed", "development", "app", "application", "repo", "repository", "innovest", "captcha", "swasthya"],
  skills: ["skill", "technology", "tech", "technical", "stack", "language", "tool", "know", "strongest", "proficient", "expertise", "expert", "familiar"],
  experience: ["experience", "work", "job", "role", "position", "intern", "internship", "realpage", "company", "career", "employer"],
  education: ["education", "degree", "college", "university", "cgpa", "gpa", "school", "study", "coursework", "academic", "graduate", "graduation"],
  certifications: ["certification", "certificate", "award", "achievement", "hackathon"],
  contact: ["contact", "email", "phone", "reach", "hire", "linkedin", "github", "connect", "location", "touch"],
  about: [
    "about",
    "who",
    "yourself",
    "background",
    "approach",
    "philosophy",
    "engineer",
    "learning",
    "currently",
    "kind",
    "candidate",
    "strengths",
    "makes",
    "special",
    "unique",
    "stand",
  ],
};

// Pre-stem the keyword lists once so runtime comparisons are just string equality.
const STEMMED_INTENT_KEYWORDS: Record<Exclude<Intent, "general">, Set<string>> = Object.fromEntries(
  Object.entries(INTENT_KEYWORDS).map(([intent, keywords]) => [intent, new Set(keywords.map(stem))]),
) as Record<Exclude<Intent, "general">, Set<string>>;

/**
 * Scores each intent by keyword overlap against RAW (unfiltered) tokens and
 * returns the strongest match, or "general" if nothing scores. Pass tokens
 * from `rawTokenize`, not `tokenize` — several intent keywords ("about",
 * "who", "currently") are deliberately treated as noise for content scoring
 * but are exactly the signal intent detection needs.
 *
 * Tokens are stemmed before comparison (see ./stem) so "achievements",
 * "certifications", "studying" etc. still match their singular/root keyword
 * without having to enumerate every variant by hand.
 */
export function detectIntent(tokens: string[]): Intent {
  const stemmedTokens = tokens.map(stem);
  let best: Intent = "general";
  let bestScore = 0;

  for (const [intent, keywords] of Object.entries(STEMMED_INTENT_KEYWORDS) as [Exclude<Intent, "general">, Set<string>][]) {
    const score = stemmedTokens.filter((t) => keywords.has(t)).length;
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  return best;
}
