"use client";

import { useState, type FormEvent } from "react";
import { Briefcase, GitBranch, Code, Check, Copy, Mail, Send } from "lucide-react";
import profile from "@/data/profile.json";
import { Reveal } from "./Reveal";
import { SectionKicker } from "./SectionKicker";

const SOCIAL_ICONS = { briefcase: Briefcase, "git-branch": GitBranch, code: Code } as const;

// Formspree endpoint for the quick-message form below — free, no backend
// code required. Submissions are emailed to meghanagoli05@gmail.com.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xdeoqzry";

type FormStatus = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — link below still works
    }
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="bg-contrast px-6 pb-14 pt-24 sm:px-10 sm:pb-20 sm:pt-32 lg:px-20 lg:pb-24 lg:pt-40"
    >
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <SectionKicker>
            <span className="text-accent">Get in touch</span>
          </SectionKicker>
          <h2 className="font-serif text-[2.6rem] font-normal leading-[1.05] tracking-[-0.01em] text-on-contrast sm:text-[3.6rem] lg:text-[4.6rem]">
            Let&rsquo;s build something worth shipping.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[1.05rem] leading-relaxed text-on-contrast-muted">
            {profile.meta.careerGoal} Based in {profile.meta.location} — always open to a conversation.
          </p>
        </Reveal>

        <Reveal delayMs={120} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.contact.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-[0.95rem] font-semibold text-contrast transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Mail size={17} />
            {profile.contact.email}
          </a>
          <button
            onClick={copyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-[0.88rem] font-semibold text-on-contrast transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </Reveal>

        <Reveal delayMs={200} className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {profile.contact.socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.icon as keyof typeof SOCIAL_ICONS] ?? Briefcase;
            return (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.85rem] text-on-contrast-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <Icon size={15} />
                {s.label}
              </a>
            );
          })}
        </Reveal>

        <Reveal delayMs={260} className="mx-auto mt-16 max-w-lg border-t border-white/10 pt-12 text-left">
          <p className="text-center font-mono text-[0.7rem] font-bold uppercase tracking-[0.24em] text-accent">
            Or send a quick message
          </p>

          {status === "sent" ? (
            <p className="mt-6 rounded-2xl border border-accent/30 bg-accent/10 px-5 py-4 text-center text-[0.95rem] text-on-contrast">
              Thanks! Your message is on its way — she&rsquo;ll get back to you soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[0.92rem] text-on-contrast placeholder:text-on-contrast-faint outline-none transition-colors focus:border-accent"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your email"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[0.92rem] text-on-contrast placeholder:text-on-contrast-faint outline-none transition-colors focus:border-accent"
                />
              </div>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="What's on your mind?"
                className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[0.92rem] text-on-contrast placeholder:text-on-contrast-faint outline-none transition-colors focus:border-accent"
              />

              {status === "error" && (
                <p className="text-[0.85rem] text-[#E3A6A6]">
                  Something went wrong sending that — try emailing {profile.contact.email} directly instead.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-accent px-6 py-3 text-[0.9rem] font-semibold text-contrast transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Send size={15} />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
