import { useEffect, useState } from "react";
import NetworkBackground from "./components/NetworkBackground";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";

export type Theme = "dark" | "light";

function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem("theme") === "light" ? "light" : "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="relative min-h-screen text-neutral-900 dark:text-white transition-colors duration-200">
      <NetworkBackground theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="relative z-10">
        <About />
        <Experience />
        <Projects />
        <Certifications />
      </main>
      <footer className="relative z-10 border-t border-neutral-200 dark:border-white/10 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-600 dark:text-neutral-500">
          <span>Flint Axl Celetaria · Taguig City, PH</span>
          <div className="flex flex-wrap gap-5">
            <a
              href="mailto:flintaxl.celetaria@gmail.com"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              flintaxl.celetaria@gmail.com
            </a>
            <a
              href="https://github.com/FlintAxl"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              github
            </a>
            <a
              href="https://www.linkedin.com/in/flint-axl-celetaria-b79272216"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              linkedin
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
