"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Download, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const RESUMES = [
  { href: "/resume-sde.pdf", file: "Meghana_Goli_Resume_SDE.pdf", title: "Software Engineer", sub: "SDE roles · full-stack & backend" },
  { href: "/resume-ai.pdf", file: "Meghana_Goli_Resume_AI.pdf", title: "AI Engineer", sub: "AI roles · GenAI & ML" },
];

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#education", label: "Education" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="fixed left-0 top-0 z-[60] h-[2px] bg-accent transition-[width] duration-150 ease-linear"
        style={{ width: `${progress}%` }}
      />
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-5 px-6 py-4 transition-all duration-500 sm:px-10 lg:px-20",
          scrolled ? "bg-bg/85 py-2.5 shadow-[0_1px_0_rgba(0,0,0,0.08)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <a href="#top" className="flex items-center text-ink">
          <span className="font-serif text-xl font-medium">Meghana Goli</span>
        </a>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-0.5 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3.5 py-2 text-[0.82rem] tracking-wide text-muted transition-colors duration-300 hover:bg-accent-pale hover:text-accent-deep"
              >
                {l.label}
              </a>
            ))}
          </div>
          <span aria-hidden className="mx-1 hidden h-5 w-px bg-body/15 md:inline-block" />
          <div
            className="relative hidden sm:block"
            onMouseLeave={() => setResumeOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setResumeOpen(false);
            }}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={resumeOpen}
              onClick={() => setResumeOpen((o) => !o)}
              onMouseEnter={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.82rem] tracking-wide text-muted transition-colors duration-300 hover:bg-accent-pale hover:text-accent-deep"
            >
              <Download size={15} /> Resume
              <ChevronDown size={13} className={cn("transition-transform duration-300", resumeOpen && "rotate-180")} />
            </button>
            <div
              role="menu"
              className={cn(
                "absolute right-0 top-full w-64 pt-2 transition-all duration-200",
                resumeOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
              )}
            >
              <div className="overflow-hidden rounded-2xl border border-accent-deep/25 bg-panel p-1.5 shadow-lifted">
                {RESUMES.map((r) => (
                  <a
                    key={r.href}
                    role="menuitem"
                    href={r.href}
                    download={r.file}
                    className="block rounded-xl px-3.5 py-2.5 transition-colors duration-200 hover:bg-accent-pale"
                  >
                    <span className="block text-[0.88rem] font-semibold text-ink">{r.title}</span>
                    <span className="block text-[0.72rem] text-muted">{r.sub}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 px-4 py-2 text-[0.82rem] font-medium text-accent-deep transition-all duration-300 hover:border-accent hover:bg-accent-pale"
          >
            <Mail size={15} /> Contact
          </a>
          <span aria-hidden className="mx-0.5 h-5 w-px bg-body/15" />
          <ThemeToggle />
        </div>
      </nav>
    </>
  );
}
