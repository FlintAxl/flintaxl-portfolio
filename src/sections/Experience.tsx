type ExperienceItem = {
  title: string;
  organization: string;
  date: string;
  description: string;
  tags: string[];
};

const experiences: ExperienceItem[] = [
  {
    title: "Packet Capture CTF 2026 — Competitor",
    organization: "Top 18% — Rank 26 / 150+ Teams",
    date: "Oct 2026",
    description:
      "Solved multi-domain Capture the Flag challenges across OSINT, web penetration testing, digital forensics, and Cisco networking, placing 26th out of 150+ competing teams.",
    tags: ["OSINT", "Web Pentesting", "Digital Forensics", "Cisco Networking"],
  },
  {
    title: "TESDA Data Analytics Level III",
    organization: "Northridge Institute of Business and Technology Inc.",
    date: "Oct – Nov 2026",
    description:
      "Extracted, cleaned, and modeled structured datasets from Kaggle using MS Access, Microsoft Excel, and SQL, building interactive Power BI dashboards to visualize trends and support operational reporting.",
    tags: ["Power BI", "SQL", "Microsoft Excel", "MS Access"],
  },
  {
    title: "AppBuildersPH Hackathon 2026 — Participant",
    organization: "SM Makati",
    date: "Oct 2026",
    description:
      "Built and pitched LAKBAY, an offline AI-powered travel companion for ASEAN travelers leveraging privacy-preserving, on-device local AI processing for connectivity-independent travel guidance.",
    tags: ["On-Device AI", "Mobile App", "Hackathon"],
  },
];

const skillGroups = [
  {
    label: "Cybersecurity & Networking",
    items: [
      "pfSense Firewall",
      "Nmap",
      "Wireshark",
      "Unbound DNS",
      "Ethical Hacking",
      "Vulnerability Assessment",
      "Network Defense",
      "Cisco Packet Tracer",
      "SQL Injection",
      "SMB Enumeration",
      "OSINT",
    ],
  },
  {
    label: "Systems & Administration",
    items: [
      "Kali Linux",
      "Linux",
      "Windows Server",
      "Active Directory",
      "Domain Controller",
      "DHCP",
      "Group Policy",
      "File Services",
      "RAID",
      "VirtualBox",
    ],
  },
  {
    label: "Programming & Databases",
    items: [
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "PHP",
      "Java",
      "C++",
      "MySQL",
      "SQLite",
      "MongoDB",
      "MS Access",
    ],
  },
  {
    label: "Data Analytics",
    items: ["Power BI", "Microsoft Excel", "Data Cleaning & Trend Analysis"],
  },
  {
    label: "Web, AI/ML & IoT",
    items: [
      "React.js",
      "Node.js",
      "Express.js",
      "TensorFlow",
      "MobileNetV2",
      "Raspberry Pi 5",
      "ESP32",
      "Git",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">experience</h2>
        <p className="text-neutral-600 dark:text-neutral-400 mb-12 max-w-2xl">
          Competitions, hands-on training, and hackathons across cybersecurity,
          data analytics, and applied AI.
        </p>

        <div className="relative border-l border-neutral-200 dark:border-white/10 pl-6 md:pl-8 space-y-8">
          {experiences.map((exp) => (
            <article
              key={exp.title}
              className="relative rounded-xl border border-neutral-200 dark:border-white/10 bg-white/80 dark:bg-black/40 backdrop-blur p-6 shadow-sm dark:shadow-none"
            >
              <span className="absolute -left-[31px] md:-left-[39px] top-7 w-3 h-3 rounded-full bg-emerald-600 dark:bg-emerald-400 ring-4 ring-slate-50 dark:ring-black" />
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                  {exp.title}
                </h3>
                <span className="text-xs text-emerald-600 dark:text-emerald-400">
                  {exp.date}
                </span>
              </div>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 mb-3">
                {exp.organization}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs rounded border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-neutral-200 dark:border-white/10">
          <h3 className="text-xs tracking-widest uppercase text-neutral-500 mb-4">
            education
          </h3>
          <div className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white/80 dark:bg-black/40 backdrop-blur p-6 shadow-sm dark:shadow-none flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold text-neutral-900 dark:text-white mb-1">
                Bachelor of Science in Information Technology
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Technological University of the Philippines – Taguig
              </p>
            </div>
            <span className="px-3 py-1 rounded-full border border-emerald-600/40 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-400 text-xs">
              Expected 2027
            </span>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-neutral-200 dark:border-white/10">
          <h3 className="text-xs tracking-widest uppercase text-neutral-500 mb-6">
            technical skills
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white/80 dark:bg-black/40 backdrop-blur p-4 shadow-sm dark:shadow-none"
              >
                <h4 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">
                  {group.label}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 text-xs rounded border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
