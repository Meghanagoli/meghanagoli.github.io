"use client";

import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/hooks";
import type { ElementType, ReactNode } from "react";

export function Reveal({
  children,
  as: Tag = "div",
  className,
  delayMs = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delayMs?: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)]",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7",
        className,
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </Tag>
  );
}
