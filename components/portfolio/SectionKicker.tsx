import type { ReactNode } from "react";

export function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.3em] text-accent-deep">{children}</p>
  );
}
