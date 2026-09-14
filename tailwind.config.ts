import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // theme-aware tokens — values swap between light/dark via CSS
        // variables defined in app/globals.css (see :root and [data-theme]).
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        "accent-deep": "rgb(var(--color-accent-deep) / <alpha-value>)",
        "accent-pale": "rgb(var(--color-accent-pale) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        body: "rgb(var(--color-body) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        // fixed tokens — an intentionally always-dark accent block (Contact,
        // Footer, the chat FAB) that doesn't change with the site theme.
        contrast: "rgb(var(--color-contrast) / <alpha-value>)",
        "on-contrast": "rgb(var(--color-on-contrast) / <alpha-value>)",
        "on-contrast-muted": "rgb(var(--color-on-contrast-muted) / <alpha-value>)",
        "on-contrast-faint": "rgb(var(--color-on-contrast-faint) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "160% 0" },
          "55%, 100%": { backgroundPosition: "-60% 0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulse2: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.25)" },
        },
      },
      animation: {
        floaty: "floaty 8s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        shimmer: "shimmer 4.5s ease-in-out infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(.22,1,.36,1) both",
        pulse2: "pulse2 1s ease-in-out infinite",
      },
      boxShadow: {
        soft: "0 34px 80px -52px rgba(0,0,0,0.55)",
        lifted: "0 44px 96px -54px rgba(0,0,0,0.65)",
      },
    },
  },
  plugins: [],
};

export default config;
