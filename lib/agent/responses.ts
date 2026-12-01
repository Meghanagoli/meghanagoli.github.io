import profile from "@/data/profile.json";
import type { RetrievedChunk } from "./retrieval";
import type { AgentResult, Intent } from "./types";

const SECTION_ANCHOR: Record<Exclude<Intent, "general">, string> = {
  projects: "#work",
  skills: "#skills",
  experience: "#experience",
  education: "#education",
  certifications: "#education",
  contact: "#contact",
  about: "#about",
};

const FALLBACK_TEXT =
  "I don't have that information in Meghana's portfolio, and I won't guess. I can help with her:\n\n" +
  "• Experience at RealPage\n• Projects\n• Skills\n• Education & certifications\n\n" +
  `For anything else, you can reach her directly at ${profile.contact.email}.`;

function describeChunk(chunk: RetrievedChunk): string {
  switch (chunk.section) {
    case "projects": {
      const id = chunk.id.replace("proj-", "");
      const p = profile.projects.find((proj) => proj.id === id);
      if (!p) return chunk.text;
      return `**${p.name}** — ${p.tagline}\n${p.overview}\nStack: ${p.stack.join(", ")}`;
    }
    case "skills": {
      const title = chunk.id.replace("skill-", "");
      const s = profile.skills.find((g) => g.title === title);
      if (!s) return chunk.text;
      return `**${s.title}**: ${s.items.join(", ")}`;
    }
    case "experience": {
      const company = chunk.id.replace("exp-", "");
      const e = profile.experience.find((exp) => exp.company === company);
      if (!e) return chunk.text;
      const work = e.contributions.map((c) => `• **${c.title}** — ${c.description}`).join("\n");
      return `**${e.role} at ${e.company}** (${e.period})\n${e.summary}\n\n${work}`;
    }
    case "education": {
      const institution = chunk.id.replace("edu-", "");
      const edu = profile.education.find((ed) => ed.institution === institution);
      if (!edu) return chunk.text;
      const affiliation = edu.affiliation ? ` (affiliated to ${edu.affiliation})` : "";
      return `**${edu.institution}**${affiliation} — ${edu.degree} (${edu.period})`;
    }
    case "certifications": {
      const title = chunk.id.replace("cert-", "");
      const c = profile.certifications.find((cert) => cert.title === title);
      if (!c) return chunk.text;
      return `**${c.title}**\n${c.description}`;
    }
    case "contact":
      return `Email: ${profile.contact.email}\nLocation: ${profile.contact.location}\n${profile.meta.careerGoal}`;
    case "about":
      if (chunk.id === "about-approach") {
        return profile.about.approach.map((a) => `• **${a.title}** ${a.description}`).join("\n");
      }
      return chunk.text;
    default:
      return chunk.text;
  }
}

const INTENT_INTRO: Record<Exclude<Intent, "general">, string> = {
  projects: "Here are the projects most relevant to your question:",
  skills: "Here's what's relevant from her skill set:",
  experience: "Here's the relevant experience I found:",
  education: "Here's the relevant education info:",
  certifications: "Here's what I found:",
  contact: "Here's how to reach her:",
  about: "Here's a bit about her:",
};

export function buildResponse(intent: Intent, chunks: RetrievedChunk[]): AgentResult {
  if (chunks.length === 0) {
    return { text: FALLBACK_TEXT, matched: false };
  }

  const intro = intent !== "general" ? INTENT_INTRO[intent] : "Here's what I found:";
  const body = chunks.map(describeChunk).join("\n\n");
  const topSection = chunks[0]!.section;

  return {
    text: `${intro}\n\n${body}`,
    scrollTo: SECTION_ANCHOR[topSection],
    matched: true,
  };
}
