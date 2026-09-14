"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import profile from "@/data/profile.json";
import { Reveal } from "./Reveal";
import { SectionKicker } from "./SectionKicker";
import { cn } from "@/lib/utils";

type Project = (typeof profile.projects)[number];

const CATEGORIES = ["All", ...Array.from(new Set(profile.projects.flatMap((p) => p.categories)))];

function getProblem(p: Project): string | undefined {
  return "problem" in p ? p.problem : undefined;
}
function getSolution(p: Project): string | undefined {
  return "solution" in p ? p.solution : undefined;
}

export function Work() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<string | null>(null);

  const visible = filter === "All" ? profile.projects : profile.projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" className="bg-accent-pale/70 px-6 py-24 sm:px-10 sm:py-32 lg:px-20 lg:py-40">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div>
            <SectionKicker>Selected Work</SectionKicker>
            <h2 className="font-serif text-[2.6rem] font-normal leading-[1.02] tracking-[-0.01em] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
              A few things I&rsquo;ve built.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={
                  "rounded-full border px-4 py-2 text-[0.82rem] font-semibold tracking-wide transition-colors duration-300 " +
                  (filter === c
                    ? "border-accent bg-panel text-accent-deep"
                    : "border-body/15 bg-transparent text-muted hover:border-accent/50")
                }
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="border-t border-body/15">
          {visible.map((p, i) => {
            const isOpen = open === p.id;
            const problem = getProblem(p);
            const solution = getSolution(p);

            return (
              <Reveal key={p.id} delayMs={i * 70} className="border-b border-body/15">
                <button
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-5 py-6 text-left sm:py-8"
                >
                  <span className="flex-none font-mono text-[0.85rem] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block font-serif text-[1.6rem] font-medium leading-tight transition-colors duration-300 sm:text-[2.2rem]",
                        isOpen ? "text-accent-deep" : "text-ink group-hover:text-accent-deep",
                      )}
                    >
                      {p.name}
                    </span>
                    <span className="mt-1 block truncate text-[0.9rem] text-muted">{p.tagline}</span>
                  </span>

                  <ChevronDown
                    size={20}
                    className={cn(
                      "flex-none text-accent-deep transition-transform duration-300",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>

                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pl-0 sm:pb-10 sm:pl-[52px]">
                      <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.18em] text-accent-deep">
                        {p.role}
                      </p>

                      <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-body">{p.overview}</p>

                      <p className="mt-3 max-w-2xl text-[0.86rem] leading-relaxed text-muted">
                        <span className="font-semibold text-accent-deep">Built with:</span> {p.stack.join(", ")}
                      </p>

                      {problem && (
                        <div className="mt-5">
                          <p className="mb-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-accent-deep">
                            The problem
                          </p>
                          <p className="max-w-2xl text-[0.94rem] leading-relaxed text-body">{problem}</p>
                        </div>
                      )}
                      {solution && (
                        <div className="mt-4">
                          <p className="mb-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-accent-deep">
                            The solution
                          </p>
                          <p className="max-w-2xl text-[0.94rem] leading-relaxed text-body">{solution}</p>
                        </div>
                      )}

                      <ul className="mt-5 flex flex-col gap-2.5">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-body">
                            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-6">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-serif text-[1.5rem] font-medium text-accent-deep">{m.value}</p>
                            <p className="max-w-[9rem] text-[0.7rem] uppercase leading-tight tracking-wide text-muted">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-7 inline-flex items-center gap-2 rounded-full border border-accent-deep px-5 py-2.5 text-[0.86rem] font-semibold text-accent-deep transition-colors duration-300 hover:bg-panel"
                      >
                        View repository <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
