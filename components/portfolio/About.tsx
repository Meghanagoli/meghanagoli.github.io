import profile from "@/data/profile.json";
import { Reveal } from "./Reveal";
import { SectionKicker } from "./SectionKicker";

export function About() {
  const [item0, item1, item2, item3] = profile.about.approach;

  return (
    <section id="about" className="flex min-h-screen flex-col justify-center bg-bg px-6 py-16 sm:px-10 lg:px-20">
      <div className="mx-auto w-full max-w-5xl">
        <Reveal>
          <SectionKicker>About</SectionKicker>
          <h2 className="whitespace-nowrap font-serif text-[1.6rem] font-normal leading-[1.05] tracking-[-0.01em] text-ink sm:text-[2.6rem] lg:text-[3.6rem]">
            The thinking behind the code.
          </h2>
        </Reveal>

        <Reveal delayMs={100} className="mt-10 text-center sm:mt-14 sm:hidden">
          <h3 className="font-serif text-[1.75rem] font-normal text-ink">The way I build.</h3>
        </Reveal>

        <div className="mt-8 flex flex-col gap-8 sm:mt-14 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-x-10 sm:gap-y-10 sm:[grid-template-areas:'a_divider_b'_'c_divider_d']">
          {item0 && (
            <Reveal className="relative border-t border-body/10 pt-4 sm:[grid-area:a]">
              <span className="font-mono text-[0.78rem] font-bold tracking-[0.14em] text-accent">01</span>
              <h4 className="mt-2 font-serif text-[1.45rem] font-medium leading-tight text-ink">{item0.title}</h4>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{item0.description}</p>
            </Reveal>
          )}

          <div className="relative hidden flex-col items-center justify-center gap-3 py-2 sm:flex sm:[grid-area:divider]">
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-body/15" />
            <span className="relative bg-bg px-2 font-serif text-[1.45rem] font-normal text-ink">The</span>
            <span className="relative bg-bg px-2 font-serif text-[1.45rem] font-normal text-ink">Way</span>
            <span className="relative bg-bg px-2 font-serif text-[1.45rem] font-normal text-ink">I Build</span>
          </div>

          {item1 && (
            <Reveal delayMs={90} className="relative border-t border-body/10 pt-4 sm:[grid-area:b]">
              <span className="font-mono text-[0.78rem] font-bold tracking-[0.14em] text-accent">02</span>
              <h4 className="mt-2 font-serif text-[1.45rem] font-medium leading-tight text-ink">{item1.title}</h4>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{item1.description}</p>
            </Reveal>
          )}

          {item2 && (
            <Reveal delayMs={180} className="relative border-t border-body/10 pt-4 sm:[grid-area:c]">
              <span className="font-mono text-[0.78rem] font-bold tracking-[0.14em] text-accent">03</span>
              <h4 className="mt-2 font-serif text-[1.45rem] font-medium leading-tight text-ink">{item2.title}</h4>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{item2.description}</p>
            </Reveal>
          )}

          {item3 && (
            <Reveal delayMs={270} className="relative border-t border-body/10 pt-4 sm:[grid-area:d]">
              <span className="font-mono text-[0.78rem] font-bold tracking-[0.14em] text-accent">04</span>
              <h4 className="mt-2 font-serif text-[1.45rem] font-medium leading-tight text-ink">{item3.title}</h4>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{item3.description}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
