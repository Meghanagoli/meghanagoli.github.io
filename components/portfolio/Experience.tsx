import type { ReactNode } from "react";
import profile from "@/data/profile.json";
import { Reveal } from "./Reveal";
import { SectionKicker } from "./SectionKicker";

const TILE =
  "relative aspect-[767/450] w-full flex-none overflow-hidden rounded-2xl border border-body/10 sm:w-64";

function WebTile() {
  return (
    <div className={`${TILE} bg-[#1b1530]`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hysea-summit.png"
        alt="HYSEA Annual Summit & Awards 2026 website"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

function CodeTile() {
  return (
    <div className={`${TILE} bg-[#12141c] p-3 font-mono text-[0.5rem] leading-[1.6] text-white/80`}>
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        </div>
        <span className="text-white/40">migrate.sh</span>
      </div>

      <p className="mt-2 text-white/40">$ upgrade --from 3.5 --to 3.13</p>

      <div className="mt-1.5 flex items-center gap-2">
        <span className="rounded bg-[#e58f8f]/20 px-1.5 py-0.5 text-[#e58f8f] line-through">py 3.5</span>
        <span className="text-[#a79cc0]">━━━━━━▶</span>
        <span className="rounded bg-[#8fd19e]/20 px-1.5 py-0.5 text-[#8fd19e]">py 3.13</span>
      </div>

      <div className="mt-1.5 space-y-0.5">
        <p><span className="text-[#8fd19e]">✔</span> dependencies updated</p>
        <p><span className="text-[#8fd19e]">✔</span> modules refactored</p>
        <p><span className="text-[#8fd19e]">✔</span> API endpoints validated</p>
      </div>

      <div className="mt-1.5 flex items-center gap-2">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-full rounded-full bg-gradient-to-r from-[#a79cc0] to-[#8fd19e]" />
        </span>
        <span className="text-[#8fd19e]">tests 100%</span>
      </div>
    </div>
  );
}

function BiTile() {
  return (
    <div className={`${TILE} bg-gradient-to-br from-[#1d1830] to-[#2c2347] p-3 text-white`}>
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        </div>
        <span className="rounded bg-[#8fd19e]/20 px-1.5 py-0.5 font-mono text-[0.45rem] text-[#8fd19e]">
          ⬇ .xlsx
        </span>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[
          ["+18%", "Revenue"],
          ["92%", "Occupancy"],
          ["4", "Reports"],
        ].map(([v, l]) => (
          <div key={l} className="rounded bg-white/10 px-1.5 py-1">
            <p className="font-serif text-[0.8rem] leading-none">{v}</p>
            <p className="mt-0.5 text-[0.4rem] uppercase tracking-wider text-white/60">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-2 flex gap-2">
        <svg viewBox="0 0 100 40" className="h-14 flex-1 rounded bg-white/5">
          {[12, 22, 16, 30, 24, 34, 28].map((h, i) => (
            <rect key={i} x={6 + i * 13} y={38 - h} width="8" height={h} rx="1.5" fill="#a79cc0" opacity={0.5 + i * 0.07} />
          ))}
          <polyline
            points="8,26 21,20 34,24 47,12 60,16 73,6 86,10"
            fill="none"
            stroke="#e9b8ad"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90">
          <circle cx="18" cy="18" r="12" fill="none" stroke="#e9b8ad" strokeWidth="7" />
          <circle cx="18" cy="18" r="12" fill="none" stroke="#a79cc0" strokeWidth="7" strokeDasharray="48 76" />
          <circle cx="18" cy="18" r="12" fill="none" stroke="#8fd19e" strokeWidth="7" strokeDasharray="14 76" strokeDashoffset="-48" />
        </svg>
      </div>

      <div className="mt-2 space-y-1">
        {[0, 1].map((r) => (
          <div key={r} className="flex items-center gap-1.5">
            <span className="h-1.5 w-1/4 rounded bg-white/20" />
            <span className="h-1.5 flex-1 rounded bg-white/10" />
            <span className="rounded bg-[#a79cc0]/30 px-1 text-[0.4rem]">✎</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const TILES: Record<string, ReactNode> = { "01": <WebTile />, "02": <CodeTile />, "03": <BiTile /> };

export function Experience() {
  return (
    <section id="experience" className="bg-bg px-6 py-24 sm:px-10 sm:py-32 lg:px-20 lg:py-40">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 sm:mb-16">
          <SectionKicker>Experience</SectionKicker>
          <h2 className="font-serif text-[2.6rem] font-normal leading-[1.02] tracking-[-0.01em] text-ink sm:text-[3.4rem] lg:text-[4.5rem]">
            Where I&rsquo;ve put it to work.
          </h2>
        </Reveal>

        {profile.experience.map((exp) => (
          <Reveal
            key={exp.company}
            className="overflow-hidden rounded-3xl border border-accent-deep/25 bg-panel shadow-lifted"
          >
            <div className="h-1.5 bg-gradient-to-r from-accent-deep via-accent to-[#c9a7a0]" />
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="font-serif text-[1.6rem] font-medium text-ink sm:text-[2rem]">{exp.company}</p>
                <span className="rounded-full bg-[#7B9B72]/15 px-3 py-1 font-mono text-[0.68rem] font-semibold text-[#5f8157]">
                  {exp.period} &middot; {exp.type}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-[2rem] font-normal leading-tight text-accent-deep sm:text-[2.8rem]">
                {exp.role}
              </h3>

              <div className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-y border-body/10 py-5">
                {exp.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-serif text-[1.8rem] leading-none text-accent-deep">{m.value}</p>
                    <p className="mt-1.5 text-[0.68rem] uppercase tracking-wide text-muted">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-body/10">
                {exp.contributions.map((c) => (
                  <div key={c.id} className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:gap-7">
                    {TILES[c.id]}
                    <div>
                      <p className="font-mono text-[0.66rem] font-bold uppercase tracking-[0.18em] text-accent-deep">
                        {c.kicker}
                      </p>
                      <h4 className="mt-1 font-serif text-[1.35rem] font-medium text-ink sm:text-[1.6rem]">
                        <span className="text-accent-deep">{c.id}.</span> {c.title}
                      </h4>
                      <p className="mt-2 text-[0.96rem] leading-relaxed text-body">{c.description}</p>
                      <p className="mt-3 font-mono text-[0.72rem] text-muted">{c.stack.join(" · ")}</p>
                      {c.badge && (
                        <p className="mt-3 inline-block rounded-full border border-[#7B9B72]/30 bg-[#7B9B72]/10 px-3 py-1 text-[0.74rem] font-medium text-[#5f8157]">
                          {c.badge}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
