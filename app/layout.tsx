import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted (rather than next/font/google) so the build never depends on a
// live fetch to fonts.gstatic.com — these are the same Google Fonts files,
// downloaded once and served from /public/fonts. Each is a variable font, so
// one file covers the whole declared weight range.
const serif = localFont({
  src: [
    { path: "../public/fonts/cormorant-garamond-normal.woff2", weight: "400 600", style: "normal" },
    { path: "../public/fonts/cormorant-garamond-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const sans = localFont({
  src: [{ path: "../public/fonts/manrope.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "../public/fonts/space-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/space-mono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meghana Goli",
  description:
    "Portfolio of Meghana Goli, a Software Engineer building full-stack web applications, REST APIs, and AI-driven products. Chat with her browser-based AI profile assistant.",
  metadataBase: undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F2F6" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1821" },
  ],
};

// Runs before paint so the stored theme choice (if any) applies immediately —
// otherwise the page would flash light before JS hydrates and corrects it.
const THEME_INIT_SCRIPT = `(function () {
  try {
    var stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      document.documentElement.setAttribute("data-theme", stored);
    }
  } catch (e) {}
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-bg font-sans text-body antialiased selection:bg-accent/25 selection:text-ink">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
