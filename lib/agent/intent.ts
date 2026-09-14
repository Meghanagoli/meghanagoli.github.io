import type { Intent } from "./types";

const INTENT_KEYWORDS: Record<Exclude<Intent, "general">, string[]> = {
  projects: ["project", "projects", "built", "build", "developed", "app", "apps", "application", "innovest", "captcha", "swasthya"],
  skills: ["skill", "skills", "technology", "technologies", "tech", "technical", "stack", "language", "languages", "tool", "tools", "know", "strongest", "proficient"],
  experience: ["experience", "worked", "work", "job", "role", "intern", "internship", "realpage", "company", "career"],
  education: ["education", "degree", "college", "university", "cgpa", "gpa", "school", "study", "studied", "coursework"],
  certifications: ["certification", "certifications", "certificate", "award", "awards", "achievement", "hackathon"],
  contact: ["contact", "email", "phone", "reach", "hire", "linkedin", "github", "connect", "location"],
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

/**
 * Scores each intent by keyword overlap against RAW (unfiltered) tokens and
 * returns the strongest match, or "general" if nothing scores. Pass tokens
 * from `rawTokenize`, not `tokenize` — several intent keywords ("about",
 * "who", "currently") are deliberately treated as noise for content scoring
 * but are exactly the signal intent detection needs.
 */
export function detectIntent(tokens: string[]): Intent {
  let best: Intent = "general";
  let bestScore = 0;

  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS) as [Exclude<Intent, "general">, string[]][]) {
    const score = tokens.filter((t) => keywords.includes(t)).length;
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  return best;
}
