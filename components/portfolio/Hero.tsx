"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const COMMAND = "cat /etc/meghana";

const OUTPUT_LINES = [
  "NAME          = Meghana Goli",
  "ROLE          = Software Engineer",
  "FOCUS         = Full-Stack + AI",
  "STACK         = React · Node · Python · SQL",
  "",
  "CURRENTLY     = Building · Learning · Experimenting",
  "",
  "BUGS_FIXED    = countless",
  "BUGS_CREATED  = let's not talk about it",
  "TABS_OPEN     = 37",
  "STATUS        = shipping things \u{1F680}",
];

const DASH = "—";

function Prompt({ children }: { children?: ReactNode }) {
  return (
    <span>
      <span className="text-accent-deep">meghana</span> <span className="text-muted">~</span>{" "}
      <span className="text-accent">%</span> {children}
    </span>
  );
}

function HeroTerminal() {
  const [phase, setPhase] = useState<"typing-command" | "revealing" | "idle" | "resetting">("typing-command");
  const [commandText, setCommandText] = useState("");
  const [revealedLines, setRevealedLines] = useState(0);
  const [reduced, setReduced] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setCommandText(COMMAND);
      setRevealedLines(OUTPUT_LINES.length);
      setPhase("idle");
      return;
    }

    if (phase === "typing-command") {
      if (commandText.length < COMMAND.length) {
        timeoutRef.current = setTimeout(() => setCommandText(COMMAND.slice(0, commandText.length + 1)), 55);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("revealing"), 300);
      }
    } else if (phase === "revealing") {
      if (revealedLines < OUTPUT_LINES.length) {
        timeoutRef.current = setTimeout(() => setRevealedLines((n) => n + 1), 110);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("idle"), 4000);
      }
    } else if (phase === "idle") {
      timeoutRef.current = setTimeout(() => setPhase("resetting"), 2600);
    } else {
      setCommandText("");
      setRevealedLines(0);
      setPhase("typing-command");
    }

    return () => clearTimeout(timeoutRef.current);
  }, [phase, commandText, revealedLines, reduced]);

  return (
    <div className="min-h-[288px] overflow-x-auto p-5 pb-6 font-mono text-[0.76rem] leading-[1.75] text-body sm:text-[0.82rem]">
      <div className="whitespace-nowrap">
        <Prompt>
          <span className="text-ink">
            {commandText}
            {phase === "typing-command" && <Caret />}
          </span>
        </Prompt>
      </div>

      {revealedLines > 0 && (
        <div className="mt-2 whitespace-pre text-body">
          {OUTPUT_LINES.slice(0, revealedLines).map((line, i) => (
            <div key={i}>{line || " "}</div>
          ))}
        </div>
      )}

      {phase === "idle" && (
        <div className="mt-2">
          <Prompt>
            <Caret />
          </Prompt>
        </div>
      )}
    </div>
  );
}

function Caret() {
  return (
    <span className="ml-0.5 inline-block h-[1.05em] w-2 translate-y-[2px] animate-blink bg-accent align-middle" />
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-bg px-6 pb-24 pt-32 [background:radial-gradient(62%_58%_at_82%_18%,rgba(167,156,192,0.16),transparent_66%),radial-gradient(52%_52%_at_6%_88%,rgba(201,167,160,0.14),transparent_70%),rgb(var(--color-bg))] sm:px-10 lg:px-20"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 sm:gap-16 md:grid-cols-2">
        <div>
          <p className="mb-7 flex items-center font-mono text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent-deep">
            Code {"·"} Ship {"·"} Repeat
          </p>
          <h1 className="text-shimmer whitespace-nowrap pb-1 font-serif text-[2.4rem] font-normal leading-[1.15] tracking-[-0.015em] animate-shimmer sm:text-[3.8rem] lg:text-[5rem]">
            Meghana Goli
          </h1>
          <p className="mt-7 max-w-lg text-balance text-[1.05rem] leading-relaxed text-body">
            I write code that ships,{" "}
            <span className="text-accent-deep">breaks less than expected</span>, and occasionally talks back{" "}
            {DASH} thanks to a growing obsession with AI.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-4 rounded-full border border-accent-deep py-1.5 pl-6 pr-1.5 text-[0.92rem] font-semibold text-accent-deep transition-all duration-500 hover:bg-accent-pale hover:shadow-[0_18px_46px_-20px_rgba(96,86,128,0.5)]"
            >
              View my work
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-deep text-bg transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 py-[15px] text-[0.92rem] font-semibold text-body underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-300 hover:text-accent-deep hover:decoration-accent-deep"
            >
              Get in touch <ArrowRight size={16} />
            </a>
          </div>
          <p className="mt-6 text-[0.85rem] text-muted">
            Or try the assistant in the corner — ask it anything about my work.
          </p>
        </div>

        <Reveal delayMs={200} className="relative flex items-center justify-center">
          <div className="relative w-full max-w-[540px]">
            <div
              aria-hidden
              className="absolute -inset-x-[8%] -inset-y-[10%] rounded-3xl blur-md [background:radial-gradient(60%_60%_at_65%_25%,rgba(167,156,192,0.15),transparent_70%)]"
            />
            <div className="relative animate-floaty overflow-hidden rounded-2xl border border-body/15 bg-panel shadow-lifted">
              <div className="flex items-center gap-3 border-b border-body/10 bg-accent/[0.07] px-4 py-3">
                <span className="flex flex-none gap-1.5">
                  <span className="h-[11px] w-[11px] rounded-full bg-body/20" />
                  <span className="h-[11px] w-[11px] rounded-full bg-body/15" />
                  <span className="h-[11px] w-[11px] rounded-full bg-body/10" />
                </span>
                <span className="flex-1 truncate font-mono text-[0.68rem] tracking-wide text-muted">
                  meghana@portfolio {DASH} zsh
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] text-muted">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#7B9B72]" /> live
                </span>
              </div>
              <HeroTerminal />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-muted sm:flex">
        <span className="text-[0.62rem] uppercase tracking-[0.28em]">Scroll</span>
        <span className="block h-10 w-px bg-gradient-to-b from-body/35 to-transparent" />
      </div>
    </section>
  );
}
