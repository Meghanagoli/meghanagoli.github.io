import profile from "@/data/profile.json";

export function Footer() {
  return (
    <footer className="bg-contrast px-6 py-8 sm:px-10 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[0.78rem] text-on-contrast-faint">
        <p>© {new Date().getFullYear()} {profile.meta.name}.</p>
        <a href="#top" className="transition-colors duration-300 hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
