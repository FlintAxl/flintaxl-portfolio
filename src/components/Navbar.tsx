export default function Navbar() {
  const links = [
    { label: "about", href: "#about" },
    { label: "experience", href: "#experience" },
    { label: "projects", href: "#projects" },
    { label: "certifications", href: "#certifications" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center">
      <div className="mt-6 px-6 py-3 rounded-full bg-black/60 backdrop-blur border border-white/10 flex gap-6 text-sm">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-neutral-400 hover:text-emerald-400 transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
