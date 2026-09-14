# Meghana Goli — Portfolio + Portfolio Agent

A personal portfolio built with **Next.js 14 (App Router) + React + TypeScript + Tailwind CSS**, with a small chat assistant that answers questions about Meghana using **deterministic, keyword-based retrieval — no LLM, no API, no model download** — entirely inside the visitor's browser.

## Table of contents
- [Quick start](#quick-start)
- [Architecture — the most important part](#architecture--the-most-important-part)
- [How the portfolio agent works](#how-the-portfolio-agent-works)
- [Editing the profile / knowledge base](#editing-the-profile--knowledge-base)
- [Security & privacy](#security--privacy)
- [Deployment](#deployment)
- [Testing checklist](#testing-checklist)
- [Project structure](#project-structure)

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. No `.env` file, no API key, and no external service is required to run this locally or in production.

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run typecheck
npm run lint
```

## Architecture — the most important part

```
Visitor's browser
  → Deployed static/SSR Next.js portfolio (Vercel/Netlify/any static host)
  → Chat UI (React)
  → Query processor (lowercase, tokenize, strip stopwords)
  → Intent detector (projects / skills / experience / education / contact / ...)
  → Retrieval engine (keyword + concept-weighted scoring over data/profile.json)
  → Response builder (templates filled in with the matched profile data)
  → Answer, generated instantly, entirely on the visitor's device
```

**There is no AI model anywhere in this picture** — no LLM, no embeddings model,
no vector database, no API key, no GPU requirement, no download, and no
server beyond the static file host. The "agent" is a few hundred lines of
plain TypeScript plus `data/profile.json`. It answers instantly because
there's nothing to load.

This is deliberately *not* pitched as "LLM-powered RAG" — there's no LLM.
It's a **lightweight retrieval-augmented portfolio agent using deterministic
keyword-based retrieval**, and that's an honest, interesting engineering
choice in its own right: zero inference infrastructure, fully static-hostable,
and it can never hallucinate a fact that isn't already on the page.

## How the portfolio agent works

All of the logic lives in `lib/agent/`, with no framework beyond React:

1. **Query processing** (`lib/agent/retrieval.ts` → `tokenize()`) — lowercases
   the question, splits it into word/number tokens, and drops a stopword list
   (articles, pronouns, filler words).
2. **Concept expansion** (`lib/agent/concepts.ts`) — a token like `frontend`
   also implies `react`, `css`, `tailwind`, etc., so a question can match
   profile content that never uses the literal query word.
3. **Intent detection** (`lib/agent/intent.ts`) — scores the token list
   against keyword sets for `projects`, `skills`, `experience`, `education`,
   `certifications`, `contact`, and `about`, and picks the best match (or
   `general` if nothing stands out).
4. **Retrieval** (`lib/agent/retrieval.ts` → `retrieve()`) — `data/profile.json`
   is pre-split into small text chunks (one per project, job, skill group,
   certification, plus about/contact) once at module load. The query is
   scored against every chunk in the detected intent's section first
   (falling back to the whole knowledge base if nothing scores there), using
   token overlap + light fuzzy prefix matching + a substring bonus.
5. **Response building** (`lib/agent/responses.ts`) — the top-scoring chunks
   are mapped back to their original structured entry in `profile.json` and
   formatted into a readable reply. If nothing clears the relevance
   threshold, a fixed fallback message lists what the agent *can* help with
   — never a guess, never an invented fact.
6. **Portfolio interaction** (`components/ai/ChatPanel.tsx`) — when a reply
   matches a section, the page smooth-scrolls to it and briefly highlights it
   (see `.agent-highlight` in `app/globals.css`), so the agent doesn't just
   answer in a box — it points at the real thing on the page.

Because every fact comes directly from `data/profile.json` via string
matching, the agent **cannot invent** a project, date, or skill that isn't
already there — an unanswerable question always falls back to the same
fixed, honest message rather than guessing.

## Editing the profile / knowledge base

Everything the agent (and the rendered portfolio pages) knows lives in
[`data/profile.json`](data/profile.json) — one structured file, easy to
hand-edit, containing only information Meghana is comfortable making public
(see [Security & privacy](#security--privacy) below). To update the
portfolio's content, edit this file — the UI and the agent's retrieval corpus
both read from it directly, so there's only one place to keep in sync.

**Do not add anything here you wouldn't want a visitor to see** — anything
shipped in the client bundle can be inspected by anyone.

## Security & privacy

- `data/profile.json` contains **only public information** — no private
  documents, credentials, secrets, or anything not already shareable on a
  public resume/LinkedIn.
- There is **no API key of any kind** anywhere in this project — grepping the
  whole repo for `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, and
  `API_KEY` returns no matches.
- There is **no LLM, no model server, and no dependency on Ollama or any
  other server** in production — grepping for `ollama` / port `11434`
  returns no matches.
- `.gitignore` ignores `.env*.local` on principle, even though this project
  doesn't currently require any environment variables.

## Deployment

`next.config.mjs` sets `output: "export"`, so `npm run build` produces a
fully static site in `out/` — no Node server needed anywhere.

**GitHub Pages (current setup)** — this repo deploys to
`meghanagoli.github.io` via `.github/workflows/deploy.yml`: every push to
`main` builds the site and publishes `out/` with GitHub's official Pages
actions. One-time manual step: in the repo's **Settings → Pages**, set
**Build and deployment → Source** to **GitHub Actions** (not "Deploy from a
branch") — otherwise the workflow's deployment has nowhere to publish to.
`public/.nojekyll` is included so GitHub Pages doesn't run its default
Jekyll processing, which would otherwise ignore the `_next/` folder (any
path starting with `_` is skipped by Jekyll by default) and break every
script and stylesheet.

**Vercel** — also works great with this static export:
```bash
vercel
```
or connect the GitHub repo in the Vercel dashboard — no environment
variables need to be set.

**Netlify**
```bash
netlify deploy --build
```

No `.env` file, database, or background process is required on any of these
targets.

## Testing checklist

Performed before calling this project done:

- [x] `npm run build` completes with zero errors
- [x] `npm run start` serves the production build; homepage returns 200 and renders expected content
- [x] Grepped the repo for `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `API_KEY` — no matches
- [x] Grepped the repo for `ollama` / port `11434` — no matches
- [x] Agent tested directly against: a normal profile question per intent (projects/skills/experience/education/contact), an unrelated question (fallback message), empty input, and an oversized input
- [x] Confirmed the agent has zero async loading — no model, no network request, ready the instant the panel opens

## Project structure

```
app/
  layout.tsx          — fonts (self-hosted), metadata, root shell
  page.tsx            — assembles all portfolio sections + the agent widget
  globals.css
components/
  portfolio/          — Nav, Hero, About, Skills, Experience, Work, Education, Contact, Footer, Reveal, SectionKicker
  ai/                 — ChatButton, ChatPanel, ChatMessageBubble, AskMeghanaAI (entry point)
lib/
  hooks.ts            — useReveal, useCountUp, useIsMobile
  utils.ts            — cn()
  icon-map.tsx        — explicit lucide-react icon lookup (tree-shake friendly)
  skill-captions.ts   — hand-written hover captions for the Skills section
  agent/
    types.ts          — ChatMessage, Intent, AgentResult
    concepts.ts        — query-expansion concept map (frontend/backend/ai/...)
    intent.ts          — keyword-based intent classifier
    retrieval.ts        — chunk-building + keyword/fuzzy scoring over profile.json
    responses.ts        — templated response builder + fallback message
    agent.ts            — orchestrates query → intent → retrieval → response
data/
  profile.json        — the single source of truth for both the UI and the agent's knowledge base
public/
  fonts/              — self-hosted variable font files (Cormorant Garamond, Manrope, Space Mono)
```
