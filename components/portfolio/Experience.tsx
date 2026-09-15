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
            <Reveal key={exp.company} className="border-l-4 border-accent-deep py-1 pl-6 sm:pl-9">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.18em] text-accent-deep">
                    {exp.period} &middot; {exp.type}
                  </p>
                  <h3 className="mt-2 font-serif text-[1.9rem] font-medium text-ink sm:text-[2.4rem]">{exp.role}</h3>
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

              <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-body">{exp.summary}</p>

              <div className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
                {exp.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-serif text-[1.7rem] font-medium text-accent-deep">{m.value}</p>
                    <p className="mt-0.5 max-w-[10rem] text-[0.72rem] uppercase leading-tight tracking-wide text-muted">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[0.94rem] leading-relaxed text-body">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-[0.86rem] text-muted">{exp.tags.join(" · ")}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
