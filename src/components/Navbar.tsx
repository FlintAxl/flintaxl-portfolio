import type { Theme } from "../App";

export default function Navbar({
  theme,
  onToggleTheme,
}: {
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const links = [
    { label: "about", href: "#about" },
    { label: "experience", href: "#experience" },
    { label: "projects", href: "#projects" },
    { label: "certifications", href: "#certifications" },
  ];

  const isDark = theme === "dark";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4">
      <div className="mt-6 px-5 sm:px-6 py-3 rounded-full bg-white/80 dark:bg-black/60 backdrop-blur border border-neutral-200 dark:border-white/10 shadow-sm dark:shadow-none flex items-center gap-4 sm:gap-6 text-xs sm:text-sm">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-neutral-600 dark:text-neutral-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {l.label}
          </a>
        ))}

        <span
          className="h-4 w-px bg-neutral-300 dark:bg-white/15"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex items-center gap-1.5 text-neutral-700 dark:text-neutral-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
        >
          {isDark ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
          <span className="hidden sm:inline">
            {isDark ? "light" : "dark"}
          </span>
        </button>
      </div>
    </nav>
  );
}
