type Cert = {
  title: string;
  issuer: string;
  date: string;
  icon: string;
  iconBg: string;
  verifyUrl: string;
};

const certifications: Cert[] = [
  {
    title: "Certified Cybersecurity Associate (CCA)",
    issuer: "Cyber 404 & Philippine Data Guardian",
    date: "Nov 2026",
    icon: "https://res.cloudinary.com/dphf7kz4i/image/upload/v1796223124/02c74277-e06c-4ab1-8dc6-4bd01575ffd6.png",
    iconBg: "bg-white",
    verifyUrl:
      "https://verification.cyber404.net/975f7b31-453f-44e5-915e-f3d05e143753",
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    date: "Nov 2026",
    icon: "https://res.cloudinary.com/dphf7kz4i/image/upload/v1791267861/f5847127-3851-41bf-809c-17bfb7bfb15e.png",
    iconBg: "bg-white",
    verifyUrl:
      "https://www.credly.com/badges/3ec91832-b691-40d1-b68e-9897be4af43d/public_url",
  },
  {
    title: "Network Defense",
    issuer: "Cisco Networking Academy",
    date: "Oct 2026",
    icon: "https://res.cloudinary.com/dphf7kz4i/image/upload/v1791267861/f5847127-3851-41bf-809c-17bfb7bfb15e.png",
    iconBg: "bg-white",
    verifyUrl:
      "https://www.credly.com/badges/e1da1676-3f21-4604-b8d7-606ce4a5669f/public_url",
  },
  {
    title: "Endpoint Security",
    issuer: "Cisco Networking Academy",
    date: "Oct 2026",
    icon: "https://res.cloudinary.com/dphf7kz4i/image/upload/v1791267861/f5847127-3851-41bf-809c-17bfb7bfb15e.png",
    iconBg: "bg-white",
    verifyUrl:
      "https://www.credly.com/badges/109ead7b-6e8d-492c-97a4-4251964f89d1/public_url",
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    date: "Sep 2026",
    icon: "https://res.cloudinary.com/dphf7kz4i/image/upload/v1791267861/f5847127-3851-41bf-809c-17bfb7bfb15e.png",
    iconBg: "bg-white",
    verifyUrl:
      "https://www.credly.com/badges/80f3a800-b7ae-4a92-aaf1-ec1cb48f3f2b/public_url",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "Sep 2026",
    icon: "https://res.cloudinary.com/dphf7kz4i/image/upload/v1791267861/f5847127-3851-41bf-809c-17bfb7bfb15e.png",
    iconBg: "bg-white",
    verifyUrl:
      "https://www.credly.com/badges/6d9d070e-cf48-4d60-af37-8b4f02fb0ffc/public_url",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "2026",
    icon: "https://res.cloudinary.com/dphf7kz4i/image/upload/v1791267861/f5847127-3851-41bf-809c-17bfb7bfb15e.png",
    iconBg: "bg-white",
    verifyUrl:
      "https://www.credly.com/badges/91247d47-1733-4274-9c64-06732054adcd/public_url",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">certifications</h2>
        <p className="text-neutral-600 dark:text-neutral-400 mb-12 max-w-2xl">
          Cybersecurity and networking credentials — each verifiable at its
          source.
        </p>

        <h3 className="text-xs tracking-widest uppercase text-neutral-500 mb-6">
          {certifications.length} certifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {certifications.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white/85 dark:bg-white/[0.02] backdrop-blur p-6 shadow-sm dark:shadow-none flex flex-col items-center text-center -rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-200"
            >
              <div
                className={`w-12 h-12 rounded-xl border border-neutral-200 dark:border-transparent flex items-center justify-center mb-4 ${c.iconBg}`}
              >
                <img src={c.icon} alt={c.issuer} className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-bold mb-2 leading-snug">{c.title}</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-500 uppercase tracking-wider mb-1">
                {c.issuer}
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400/80 mb-5">
                {c.date}
              </p>
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto text-xs text-neutral-600 dark:text-neutral-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
              >
                {"< verify >"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
