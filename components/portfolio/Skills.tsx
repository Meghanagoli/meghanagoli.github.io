"use client";

import { useMemo, useState } from "react";
import profile from "@/data/profile.json";
import { Reveal } from "./Reveal";
import { SectionKicker } from "./SectionKicker";
import { cn } from "@/lib/utils";
import { getIcon } from "@/lib/icon-map";
import { getSkillCaption } from "@/lib/skill-captions";

const DEFAULT_CAPTION = "Hover a skill to see how I use it →";

/** Finds real usages of a skill across experience + projects, grounded in profile data (no invented claims). */
function findUsage(skill: string): string {
  const lower = skill.toLowerCase();
  const matchesTag = (tag: string) => {
    const t = tag.toLowerCase();
    return t === lower || t.includes(lower) || lower.includes(t);
  };

  const projectHits = profile.projects.filter((p) => p.stack.some(matchesTag)).map((p) => p.name);
  const expHits = profile.experience.filter((e) => e.tags.some(matchesTag)).map((e) => e.company);

  const all = [...expHits, ...projectHits];
  if (all.length === 0) return "Part of my core technical foundation.";
  return `Used in ${all.join(" and ")}.`;
}

export function Skills() {
  const [active, setActive] = useState(0);
  const group = profile.skills[active]!;
  const Icon = getIcon(group.icon);
  const [caption, setCaption] = useState(DEFAULT_CAPTION);

  const usageMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const g of profile.skills) for (const item of g.items) map.set(item, getSkillCaption(item) ?? findUsage(item));
    return map;
  }, []);

  return (
    <section id="skills" className="bg-accent-pale/70 px-6 py-24 sm:px-10 sm:py-32 lg:px-20 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 sm:mb-16">
          <SectionKicker>Skills &amp; Expertise</SectionKicker>
          <h2 className="whitespace-nowrap font-serif text-[1.5rem] font-normal leading-[1.05] tracking-[-0.01em] text-ink sm:text-[2.3rem] lg:text-[3.2rem]">
            What I know my way around
          </h2>
        </Reveal>

        <Reveal delayMs={100} className="grid items-center gap-6 sm:grid-cols-[260px_1fr] sm:gap-10">
          <div className="flex flex-col gap-1.5">
            <p className="mb-2 text-[0.74rem] uppercase tracking-wide text-muted">Choose a category</p>
            {profile.skills.map((g, i) => {
              const GroupIcon = getIcon(g.icon);
              return (
                <button
                  key={g.title}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-300",
                    active === i
                      ? "translate-x-1 border-accent bg-panel"
                      : "border-body/10 bg-transparent hover:border-accent/40",
                  )}
                >
                  <GroupIcon size={18} className="flex-none text-accent-deep" />
                  <span className="font-serif text-[1.25rem] text-ink">{g.title}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-[20px] border border-body/10 bg-panel p-7 shadow-soft sm:p-10">
            <Icon
              size={170}
              strokeWidth={1}
              aria-hidden
              className="pointer-events-none absolute -bottom-6 -right-4 text-accent/[0.08]"
            />
            <div className="relative flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent bg-accent-pale">
                <Icon size={21} className="text-accent-deep" />
              </span>
              <h3 className="font-serif text-[1.7rem] font-medium text-ink sm:text-[2.1rem]">{group.title}</h3>
            </div>

            <div className="relative mt-6 h-px bg-body/10" />

            <div className="relative mt-6 flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <button
                  key={item}
                  onMouseEnter={() => setCaption(usageMap.get(item) ?? DEFAULT_CAPTION)}
                  onFocus={() => setCaption(usageMap.get(item) ?? DEFAULT_CAPTION)}
                  onMouseLeave={() => setCaption(DEFAULT_CAPTION)}
                  onBlur={() => setCaption(DEFAULT_CAPTION)}
                  className="inline-flex cursor-default items-center gap-2 rounded-full border border-body/15 bg-panel/70 px-4 py-2.5 text-[0.9rem] text-body transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent-pale hover:text-accent-deep"
                >
                  <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                  {item}
                </button>
              ))}
            </div>

            <p className="relative mt-5 min-h-[1.4em] text-[0.85rem] text-muted transition-opacity duration-300">
              {caption}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
