# Meghana Goli — Portfolio

My personal portfolio, with a built-in assistant that answers questions about my work.

**Live site:** https://meghanagoli.github.io

## Features

- **Single-page portfolio** — Hero, About, Skills, Experience, Selected Work, Education & Achievements, Contact.
- **Featured RealPage experience** — internship highlights with visuals.
- **Project showcase** — each project has screenshots, a problem and solution, tech used, key outcomes and a GitHub link.
- **Portfolio assistant** — a chat window that answers recruiter-style questions and scrolls to the matching section.
- **Two resumes** — a dropdown to download the SDE or AI version.
- **Hire me button** — opens the visitor's email app with my address and a subject already filled in.
- **Light and dark theme**, responsive on phones and desktops.

## Tech stack

Next.js 14 (App Router) · React · TypeScript · Tailwind CSS · lucide-react

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 (Next.js picks the next free port if 3000 is busy).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `out/` |
| `npm run typecheck` | Check TypeScript |
| `npm run lint` | Run the linter |

No `.env` file or API key is needed.

## The portfolio assistant

The assistant does **not** use an AI model or any API. It runs in the browser using simple keyword matching over my own data, so it answers instantly and can't make things up.

1. If the question matches one of the curated recruiter questions (for example "What did Meghana work on at RealPage?"), it gives that written answer.
2. Otherwise it works out the topic (projects, skills, experience, education, contact), finds the best-matching entries in `data/profile.json`, and replies with them.
3. If nothing matches, it says it doesn't know and shares my email instead of guessing.
4. When an answer relates to a section, the page scrolls to it and highlights it.

The code is in `lib/agent/`.

## Update the content

Almost everything on the site, and everything the assistant knows, comes from one file: [`data/profile.json`](data/profile.json). Edit it to change experience, projects, skills, achievements, contact details or the assistant's curated answers (`faq`).

- **Project screenshots:** add images to `public/projects/` and list them in the project's `screenshots` field.
- **Resumes:** replace `public/resume-sde.pdf` and `public/resume-ai.pdf`, keeping the same filenames.

Only add information you're happy for anyone to see. Everything here is public.

## Deployment

The site is a static export (`output: "export"` in `next.config.mjs`), so it needs no server. Every push to `main` builds it and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

It also deploys as-is to Vercel or Netlify.

## Project structure

```
app/                 Page layout, global styles
components/
  portfolio/         Page sections (Hero, Experience, Work, Education, ...)
  ai/                Chat button, panel and message bubbles
lib/agent/           Assistant logic (intent, retrieval, FAQ, responses)
data/profile.json    All site content and the assistant's knowledge
public/              Fonts, resumes, project screenshots
```

## Contact

meghanagoli05@gmail.com · [LinkedIn](https://www.linkedin.com/in/meghana-goli) · [GitHub](https://github.com/meghanagoli)
