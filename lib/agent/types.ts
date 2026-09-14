export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

export type Intent =
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "certifications"
  | "contact"
  | "about"
  | "general";

export interface AgentResult {
  text: string;
  /** CSS selector of the section to scroll to and highlight, if any. */
  scrollTo?: string;
  matched: boolean;
}
