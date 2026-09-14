"use client";

import { useEffect, useState } from "react";
import { Download, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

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
          <a
            href="/resume.pdf"
            download
            className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.82rem] tracking-wide text-muted transition-colors duration-300 hover:bg-accent-pale hover:text-accent-deep sm:inline-flex"
          >
            <Download size={15} /> Resume
          </a>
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
