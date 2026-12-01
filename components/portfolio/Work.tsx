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

function getList(p: Project, k: "screenshots"): string[] {
  return k in p ? ((p as unknown as Record<string, string[]>)[k] ?? []) : [];
}
function getStr(p: Project, k: "thumbnail" | "demo" | "contribution"): string | undefined {
  return k in p ? (p as unknown as Record<string, string>)[k] : undefined;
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
            const thumb = getStr(p, "thumbnail");
            const shots = getList(p, "screenshots");
            const demo = getStr(p, "demo");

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

                  {thumb && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumb}
                      alt={`${p.name} screenshot`}
                      className="hidden h-16 w-28 flex-none rounded-lg border border-body/10 object-cover object-top shadow-sm sm:block"
                    />
                  )}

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
                      {shots.length > 0 && (
                        <div className="mb-6 flex flex-col gap-4">
                          {shots.map((src, n) => (
                            <a
                              key={src}
                              href={src}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="block w-full max-w-3xl overflow-hidden rounded-xl border border-body/10 bg-panel shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={src} alt={`${p.name} screenshot ${n + 1}`} className="w-full" />
                            </a>
                          ))}
                        </div>
                      )}

                      <p className="font-serif text-[1.25rem] font-medium text-ink">{p.name}</p>

                      <p className="mt-3 text-[0.96rem] leading-relaxed text-body">
                        {problem ? (
                          <>
                            <span className="font-semibold text-ink">Problem: </span>
                            {problem}
                          </>
                        ) : (
                          p.overview
                        )}
                      </p>
                      {solution && (
                        <p className="mt-2 text-[0.96rem] leading-relaxed text-body">
                          <span className="font-semibold text-ink">Solution: </span>
                          {solution}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.stack.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-body/[0.07] px-2.5 py-1 text-[0.8rem] font-semibold text-ink"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <p className="mt-6 font-serif text-[1.1rem] font-semibold text-ink">Key outcomes</p>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-body">
                            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-ink" />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-3">
                        {demo && (
                          <a
                            href={demo}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-2 rounded-full bg-accent-deep px-5 py-2.5 text-[0.86rem] font-semibold text-bg transition-opacity duration-300 hover:opacity-90"
                          >
                            Live demo <ArrowUpRight size={15} />
                          </a>
                        )}
                        <a
                          href={p.repo}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full border border-accent-deep px-5 py-2.5 text-[0.86rem] font-semibold text-accent-deep transition-colors duration-300 hover:bg-panel"
                        >
                          GitHub repository <ArrowUpRight size={15} />
                        </a>
                      </div>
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
