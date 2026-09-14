import { CheckCircle2 } from "lucide-react";
import profile from "@/data/profile.json";
import { Reveal } from "./Reveal";
import { SectionKicker } from "./SectionKicker";

export function Experience() {
  return (
    <section id="experience" className="bg-bg px-6 py-24 sm:px-10 sm:py-32 lg:px-20 lg:py-40">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-14 sm:mb-20">
          <SectionKicker>Experience</SectionKicker>
          <h2 className="font-serif text-[2.6rem] font-normal leading-[1.02] tracking-[-0.01em] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
            Where I&rsquo;ve put it to work.
          </h2>
        </Reveal>

        {profile.experience.map((exp) => {
          const isCurrent = /present/i.test(exp.period);
          return (
            <Reveal key={exp.company}>
              <div className="rounded-[24px] bg-gradient-to-br from-accent via-accent-deep to-accent p-[1.5px] shadow-lifted">
                <div className="rounded-[22.5px] bg-panel p-8 sm:p-11">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.18em] text-accent-deep">
                        {exp.period} &middot; {exp.type}
                      </p>
                      <h3 className="mt-2 font-serif text-[1.9rem] font-medium text-ink sm:text-[2.4rem]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-[1.05rem] text-body">{exp.company}</p>
                    </div>

                    {isCurrent && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7B9B72]/30 bg-[#7B9B72]/10 px-3 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-wide text-[#7B9B72]">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7B9B72] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7B9B72]" />
                        </span>
                        Currently working
                      </span>
                    )}
                  </div>

                  <p className="mt-5 w-full text-[1rem] leading-relaxed text-body">{exp.summary}</p>

                  <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {exp.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-accent-deep/15 bg-accent-pale/40 px-3 py-4 text-center"
                      >
                        <p className="font-serif text-[1.6rem] font-medium text-accent-deep">{m.value}</p>
                        <p className="mt-0.5 text-[0.72rem] leading-tight text-muted">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[0.94rem] leading-relaxed text-body">
                        <CheckCircle2 size={16} className="mt-0.5 flex-none text-accent-deep" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-accent-deep/10 px-3 py-1 text-[0.78rem] font-medium text-accent-deep"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
