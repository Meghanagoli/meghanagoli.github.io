/**
 * Hand-written, flavorful captions shown when hovering a skill chip.
 * Not factual claims about Meghana — just stylistic framing for each
 * technology. Falls back to a grounded, data-derived caption (see
 * findUsage in components/portfolio/Skills.tsx) for anything not listed here.
 */
type Caption = { quote: string } | { tags: string };

export const SKILL_CAPTIONS: Record<string, Caption> = {
  Java: { quote: "Where I first learned that types keep you honest." },
  Python: { quote: "When the problem is bigger than the boilerplate." },
  JavaScript: { tags: "web apps · APIs · anywhere the browser reaches" },
  TypeScript: { quote: "For catching mistakes before they ship." },
  C: { quote: "Where I learned how the machine actually works underneath." },
  SQL: { tags: "queries · schemas · making sense of data" },

  "React.js": { quote: "For interfaces that need to stay sane as they grow." },
  "Next.js": { tags: "full-stack apps · routing · this very site" },
  "Tailwind CSS": { quote: "Styling without leaving the markup." },
  HTML5: { tags: "the structure everything else stands on" },
  CSS3: { tags: "layout · motion · the last five percent" },

  "Node.js": { tags: "APIs · servers · the JavaScript backend" },
  "Express.js": { tags: "routing · middleware · REST endpoints" },
  Flask: { quote: "Lightweight, and just enough for the job." },
  "REST APIs": { tags: "the contract between frontend and backend" },

  MongoDB: { tags: "flexible schemas · document data" },
  MySQL: { tags: "relational data · structured records" },
  PostgreSQL: { quote: "When the data deserves to be taken seriously." },

  "Machine Learning (CNN & ANN)": { tags: "image and pattern recognition" },
  "Neural Networks (ANN, CNN)": { tags: "the models behind the predictions" },
  OCR: { quote: "Teaching a computer to actually read." },
  "Recommendation Systems": { tags: "matching people to the right thing" },
  "Data Preprocessing": { tags: "cleaning the mess before the model sees it" },
  "LLM Systems": { tags: "prompting · grounding · making models useful" },
  RAG: { tags: "retrieval, so models stop guessing" },
  MCP: { tags: "giving models real tools to use" },
  "Prompt Engineering": { quote: "Half writing, half debugging." },

  Git: { tags: "version control · the undo button for code" },
  GitHub: { tags: "collaboration · pull requests · code review" },
  "GitHub Copilot": { tags: "a second pair of hands while coding" },
  Claude: { tags: "pairing on ideas, code, and this portfolio" },
  Docker: { tags: "consistent environments, every time" },
  Postman: { tags: "testing APIs before they ship" },
  "VS Code": { tags: "where all of this gets written" },
  "AWS (Basic)": { tags: "cloud basics · deployment fundamentals" },

  "Data Structures & Algorithms": { quote: "The part that makes everything else easier." },
  OOP: { tags: "structuring code around real-world concepts" },
  DBMS: { tags: "how data actually gets stored and queried" },
  "Operating Systems": { tags: "processes, memory, and what's really happening" },
  "Computer Networks": { tags: "how it all gets from A to B" },
};

export function getSkillCaption(name: string): string | null {
  const entry = SKILL_CAPTIONS[name];
  if (!entry) return null;
  return "quote" in entry ? `“${entry.quote}”` : entry.tags;
}
