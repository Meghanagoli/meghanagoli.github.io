import { ArrowUpRight, Trophy, Cloud, GraduationCap, Medal } from "lucide-react";
import profile from "@/data/profile.json";
import { Reveal } from "./Reveal";
import { SectionKicker } from "./SectionKicker";

const CERT_ICONS = { trophy: Trophy, medal: Medal, cloud: Cloud, "graduation-cap": GraduationCap } as const;

export function Education() {
  return (
    <section id="education" className="bg-bg px-6 py-24 sm:px-10 sm:py-32 lg:px-20 lg:py-40">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionKicker>Education</SectionKicker>
          <h2 className="font-serif text-[2.6rem] font-normal leading-[1.02] tracking-[-0.01em] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
            Where it started.
          </h2>
        </Reveal>

        {profile.education.map((ed) => (
          <Reveal key={ed.institution} delayMs={100} className="mt-9 flex gap-5">
            <div className="flex flex-none flex-col items-center pt-1.5">
              <span className="h-2.5 w-2.5 flex-none rounded-full bg-accent" />
              <span className="mt-1.5 w-px flex-1 bg-body/15" />
            </div>
            <div className="pb-2">
              <p className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.18em] text-accent-deep">
                {ed.period}
              </p>
              <h3 className="mt-2 font-serif text-[1.6rem] font-medium text-ink sm:text-[1.8rem]">
                {ed.institution}
                {ed.affiliation && (
                  <span className="ml-2 align-middle text-[0.7rem] font-mono font-normal uppercase tracking-wide text-muted">
                    Affiliated to {ed.affiliation}
                  </span>
                )}
              </h3>
              <p className="mt-1 text-[0.96rem] text-body">
                {ed.degree} · {ed.location}
              </p>
              <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">
                <span className="font-semibold text-accent-deep">Coursework:</span> {ed.coursework.join(" · ")}
              </p>
            </div>
          </Reveal>
        ))}

        <Reveal delayMs={150} className="mt-16 sm:mt-20">
          <SectionKicker>Recognition</SectionKicker>
          <h2 className="font-serif text-[2.6rem] font-normal leading-[1.02] tracking-[-0.01em] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
            Certifications &amp; Achievements.
          </h2>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {profile.certifications.map((c, i) => {
            const Icon = CERT_ICONS[c.icon as keyof typeof CERT_ICONS] ?? Trophy;
            const url = "url" in c ? c.url : undefined;
            const badge = "badge" in c ? c.badge : undefined;
            return (
              <Reveal
                key={c.title}
                delayMs={200 + i * 80}
                className="flex flex-col gap-3 rounded-[16px] border border-body/10 bg-panel p-6 shadow-soft sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-accent bg-accent-pale">
                    <Icon size={20} className="text-accent-deep" />
                  </span>
                  {badge && (
                    <span className="rounded-full bg-gradient-to-r from-[#e9c46a] to-[#f4a261] px-3.5 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#3a2a08] shadow-soft">
                      {badge}
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="font-serif text-[1.15rem] font-medium leading-snug text-ink">{c.title}</h4>
                  <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted">{c.description}</p>
                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-3 inline-flex items-center gap-1 text-[0.82rem] font-semibold text-accent-deep transition-colors duration-300 hover:text-accent"
                    >
                      View certificate <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
