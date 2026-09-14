/**
 * Query expansion: broadens a query token into related terms so a question
 * like "show me your frontend work" can match project/skill entries that
 * say "React" or "Tailwind" without ever using the literal word "frontend".
 */
export const CONCEPTS: Record<string, string[]> = {
  frontend: ["react", "next.js", "nextjs", "javascript", "typescript", "html", "css", "tailwind", "ui"],
  backend: ["node", "express", "flask", "java", "python", "api", "rest", "server"],
  database: ["sql", "mongodb", "mysql", "postgresql", "database", "dbms", "data"],
  ai: ["ai", "ml", "machine", "learning", "neural", "nlp", "llm", "rag", "prompt", "model", "ocr", "agentic", "agent"],
  cloud: ["aws", "docker", "deployment", "cloud"],
};

/** Expands a token list with any related concept terms, de-duplicated. */
export function expandTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const t of tokens) {
    const related = CONCEPTS[t];
    if (related) for (const r of related) expanded.add(r);
  }
  return [...expanded];
}
