const socials = [
  { label: "github", href: "https://github.com/FlintAxl" },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/flint-axl-celetaria-b79272216",
  },
  { label: "email", href: "mailto:flintaxl.celetaria@gmail.com" },
];

export default function About() {
  return (
    <section id="about" className="min-h-[75vh] flex items-center px-6 pt-28 pb-12">
      <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center">
          <img
            src="https://res.cloudinary.com/dphf7kz4i/image/upload/v1791265474/825658367_2350802642336922_1435841076191729536_n_hqfe4g.jpg"
            alt="Flint Axl Celetaria"
            className="w-64 h-64 md:w-80 md:h-80 rounded-2xl border border-neutral-200 dark:border-white/10 object-cover"
            style={{ imageRendering: "pixelated" }}
          />
        </div>

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-600/30 dark:border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            <span>Seeking Cybersecurity / IT Infrastructure Internship · Taguig City, PH</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Flint Axl Celetaria
          </h1>
          <p className="text-sm text-emerald-600 dark:text-emerald-400 mb-6">
            4th-Year BSIT Student · TUP – Taguig (Expected 2027)
          </p>

          <p className="text-neutral-800 dark:text-neutral-200 font-medium leading-relaxed mb-3">
            I like breaking things in labs and locking them down for real.
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
            4th-year BSIT student certified in Ethical Hacking &amp; Network
            Defense, working across pfSense, Kali Linux, Windows Server, and
            full-stack dev.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <a
              href="/Celetaria-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white dark:text-black text-sm font-semibold hover:bg-emerald-500 dark:hover:bg-emerald-400 transition-colors"
            >
              View Resume
            </a>
            <a
              href="mailto:flintaxl.celetaria@gmail.com"
              className="px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-white/15 text-sm text-neutral-800 dark:text-neutral-200 hover:border-emerald-600/50 dark:hover:border-emerald-400/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              Email Me
            </a>
          </div>

          <div className="flex gap-5 text-sm text-neutral-600 dark:text-neutral-400">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
