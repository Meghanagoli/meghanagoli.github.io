/**
 * A deliberately tiny, rule-of-thumb stemmer — just enough to stop obvious
 * variants ("achievements" vs "achievement", "certifications" vs
 * "certificate") from missing an exact keyword match. Not linguistically
 * rigorous; good enough for matching short intent keywords.
 */
export function stem(word: string): string {
  // NOTE: deliberately no separate "-es" rule (e.g. boxes -> box) — none of
  // our vocabulary needs it, and it would wrongly mangle words that already
  // end in "e" before the "s" (languages -> languag instead of language).
  if (word.endsWith("ies") && word.length > 4) return word.slice(0, -3) + "y";
  if (word.endsWith("s") && !word.endsWith("ss") && word.length > 3) return word.slice(0, -1);
  if (word.endsWith("ing") && word.length > 5) return word.slice(0, -3);
  if (word.endsWith("ed") && word.length > 4) return word.slice(0, -2);
  return word;
}
