export type ProjectCategory =
  | "Cybersecurity"
  | "Systems & Infrastructure"
  | "Software & AI";

export type ProjectWriteupStep = {
  title: string;
  summary: string;
  command?: string;
  image?: string;
  imageCaption?: string;
  images?: { src: string; caption?: string }[];
};

export type Project = {
  id: number;
  title: string;
  date: string;
  image: string;
  status: "In-progress" | "Completed";
  featured?: boolean;
  description: string;
  highlights: string[];
  writeup?: ProjectWriteupStep[];
  tags: string[];
  category: ProjectCategory;
  codeUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
};

export const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Cybersecurity",
  "Systems & Infrastructure",
  "Software & AI",
];

export const projects: Project[] = [
  {
    id: 1,
    title: "pfSense Perimeter Firewall & Segmented Lab",
    date: "Nov 2026",
    image: "/projects/pfsense/lab-setup.jpg",
    status: "Completed",
    featured: true,
    description:
      "Virtualized network lab featuring a pfSense perimeter gateway isolating an internal LabLAN subnet with stateful egress filtering and Unbound DNS sinkholing.",
    highlights: [
      "Architected a virtualized network lab in VirtualBox featuring a pfSense 2.9.2 perimeter gateway isolating an internal LabLAN subnet and a linked-clone Kali Linux workstation (Kali-pfSense-Lab).",
      "Configured top-down stateful firewall rules blocking ICMP egress and HTTP (port 80) while preserving HTTPS (port 443); implemented Unbound DNS sinkholing (127.0.0.1) with port 53 enforcement and tested DNS-over-HTTPS (DoH) bypass techniques.",
      "Verified port states (open vs. filtered) via nmap -sS, curl, and nslookup, monitoring packet drops via pfSense Firewall System Logs.",
    ],
    writeup: [
      {
        title: "Lab Architecture & Network Segmentation",
        summary:
          "Architected a virtualized network lab in VirtualBox featuring a pfSense 2.9.2 perimeter gateway isolating an internal LabLAN subnet (192.168.1.1/24) from WAN (10.0.2.15/24) alongside a linked-clone Kali Linux workstation (Kali-pfSense-Lab).",
        image: "/projects/pfsense/lab-setup.jpg",
        imageCaption:
          "VirtualBox lab: Kali-pfSense-Lab accessing pfSense 2.9.2 WebGUI (LAN 192.168.1.1/24, WAN 10.0.2.15/24)",
      },
      {
        title: "Blocking Websites via Unbound DNS Resolver",
        summary:
          "Configured a custom Host Override in pfSense Unbound DNS Resolver to sinkhole target domains (www.google.com -> 127.0.0.1) with port 53 enforcement, and tested DNS-over-HTTPS (DoH) bypass techniques.",
        image: "/projects/pfsense/dns-sinkhole.jpg",
        imageCaption:
          "Unbound DNS Resolver Host Override sinkholing www.google.com to 127.0.0.1",
      },
      {
        title: "Firewall Port State Verification",
        summary:
          "Ran SYN stealth scans alongside curl and nslookup from the Kali workstation to confirm open vs. filtered port states against top-down stateful firewall rules.",
        command: "sudo nmap -sS -Pn -p 21,22,53,80,443,3389 192.168.1.1",
        image: "/projects/pfsense/nmap-verification.jpg",
        imageCaption:
          "SYN stealth scan confirming FTP (21), SSH (22), and RDP (3389) are filtered while DNS/HTTP/HTTPS remain open on LAN",
      },
      {
        title: "Blue Team / SOC Log Inspection",
        summary:
          "Confirmed the firewall generates actionable telemetry for blocked packets — verifying ICMP egress and HTTP (port 80) drops while preserving HTTPS (port 443) — in pfSense Firewall System Logs.",
      },
    ],
    tags: ["pfSense 2.9.2", "Kali Linux", "VirtualBox", "Unbound DNS", "Nmap"],
    category: "Cybersecurity",
  },
  {
    id: 2,
    title: "Enterprise Penetration Testing Capstone",
    date: "Nov 2026",
    image: "/projects/pentest/05-gobuster.jpg",
    status: "Completed",
    featured: true,
    description:
      "Simulated penetration test across controlled lab subnets (10.6.6.0/24 and 172.17.0.0/24) culminating in a full vulnerability and remediation report.",
    highlights: [
      "Conducted a simulated penetration test across controlled lab (10.6.6.0/24 and 172.17.0.0/24) subnets, delivering a full vulnerability and remediation report covering parameterized queries, web directory hardening, and SMB access restrictions.",
      "Exploited SQL injection to retrieve and crack database credentials for host login, uncovered exposed HTTP directory indexing, enumerated anonymous SMB shares, and analyzed SA.pcap captures in Wireshark.",
    ],
    writeup: [
      {
        title: "Challenge 1 — SQL Injection & Credential Compromise",
        summary:
          "Exploited an unsanitized SQL input in DVWA (10.6.6.100) to dump database user credentials, cracked Gordon Brown's unsalted MD5 hash (e99a18c428cb38d5f260853678922e03 -> abc123), authenticated via SSH to 172.17.0.2, and retrieved the Challenge 1 flag (4E9f12) from /home/gordonb/hkxisx.txt.",
        command: "1' UNION SELECT user, password FROM users#\nssh gordonb@172.17.0.2",
        images: [
          {
            src: "/projects/pentest/01-sqli-dump.jpg",
            caption:
              "UNION-based SQL injection dumping usernames and MD5 password hashes",
          },
          {
            src: "/projects/pentest/02-hash-crack.jpg",
            caption: "Cracking gordonb's unsalted MD5 hash to plaintext (abc123)",
          },
          {
            src: "/projects/pentest/03-ssh-login.jpg",
            caption:
              "SSH authentication to 172.17.0.2 using compromised gordonb credentials",
          },
          {
            src: "/projects/pentest/04-challenge1-flag.jpg",
            caption:
              "Retrieved Challenge 1 flag (4E9f12) from /home/gordonb/hkxisx.txt",
          },
        ],
      },
      {
        title: "Challenge 2 — Web Directory Enumeration & Exposed Indexing",
        summary:
          "Enumerated hidden web directories on 10.6.6.100 using Gobuster, identifying exposed directories (/config/, /docs/, /external/) with directory indexing enabled, and located the Challenge 2 flag (18xf9-4z) at /docs/user_form.html.",
        command:
          "gobuster dir -u http://10.6.6.100 -w /usr/share/wordlists/dirb/common.txt",
        images: [
          {
            src: "/projects/pentest/05-gobuster.jpg",
            caption:
              "Gobuster directory scan discovering /config, /docs, and /external",
          },
          {
            src: "/projects/pentest/06-challenge2-flag.png",
            caption:
              "Accessed 10.6.6.100/docs/user_form.html to capture Challenge 2 flag (18xf9-4z)",
          },
        ],
      },
      {
        title: "Challenge 3 — SMB Service Discovery & Anonymous Share Access",
        summary:
          "Scanned the 10.6.6.0/24 subnet for open SMB ports (139/445), discovered gravemind.vm (10.6.6.23), enumerated anonymous shares (homes, workfiles, print$, IPC$), and downloaded OTHER/taxes.txt from print$ to retrieve the Challenge 3 flag (A9!15wa2).",
        command:
          "sudo nmap -p 139,445 --open 10.6.6.0/24\nsmbclient //10.6.6.23/print$ -N\ncd OTHER && get taxes.txt && cat taxes.txt",
        images: [
          {
            src: "/projects/pentest/07-nmap-smb.jpg",
            caption:
              "Nmap scan identifying open SMB ports (139, 445) on 10.6.6.23",
          },
          {
            src: "/projects/pentest/08-challenge3-flag.png",
            caption:
              "Extracted taxes.txt via anonymous SMB share to capture Challenge 3 flag (A9!15wa2)",
          },
        ],
      },
      {
        title: "Challenge 4 — PCAP Traffic Analysis & Cleartext Exposure",
        summary:
          "Analyzed SA.pcap in Wireshark to identify target host 10.6.6.14 and exposed HTTP paths (/test/, /data/, /webservices/, /includes/, /passwords/). Browsed to 10.6.6.14/data/accounts.xml, uncovering cleartext employee credentials and the Challenge 4 flag (zz90014x).",
        command: "Wireshark display filter: http.request",
        images: [
          {
            src: "/projects/pentest/09-wireshark-pcap.jpg",
            caption:
              "Wireshark http.request filter revealing target 10.6.6.14 and exposed directories",
          },
          {
            src: "/projects/pentest/10-challenge4-xml.jpg",
            caption:
              "Cleartext credentials and Challenge 4 flag (zz90014x) exposed in /data/accounts.xml",
          },
        ],
      },
      {
        title: "Vulnerability Remediation Summary",
        summary:
          "Recommended parameterized queries / prepared statements and salted password hashing (bcrypt/Argon2) to eliminate SQLi and hash cracking; disabling web server directory indexing (Options -Indexes); disabling anonymous/guest SMB access with least-privilege ACLs and host firewalling; and enforcing HTTPS/TLS plus strict access controls so sensitive files like accounts.xml are never exposed or transmitted in cleartext.",
      },
    ],
    tags: [
      "Kali Linux",
      "Nmap",
      "Gobuster",
      "Wireshark",
      "SQLi",
      "SMBClient",
      "DVWA",
    ],
    category: "Cybersecurity",
  },
  {
    id: 3,
    title: "TomatoGuard (AI Plant Disease Detection)",
    date: "Mar 2026",
    image: "/projects/tomatoguard/demo-detection.jpg",
    status: "Completed",
    featured: true,
    description:
      "MobileNetV2 plant disease classifier (95% accuracy across 14 categories) paired with an Expo Go mobile app for camera diagnostics and treatment guidance.",
    highlights: [
      "Trained a MobileNetV2 image-classification model on 15,000+ images across 14 tomato disease categories achieving 95% evaluation accuracy.",
      "Built a full-stack mobile application featuring live camera diagnostics, AI-assisted treatment recommendations, and a community forum backed by MongoDB.",
    ],
    writeup: [
      {
        title: "MobileNetV2 Training & Evaluation",
        summary:
          "Trained a MobileNetV2 image-classification model in Python and TensorFlow on 15,000+ images across 14 tomato disease categories, achieving 95% evaluation accuracy while supporting plant-part recognition and localized disease spot detection.",
      },
      {
        title: "Mobile Scanning & Disease Spot Detection",
        summary:
          "Built a TypeScript + Expo Go mobile interface where users scan tomatoes to identify the plant part and disease with confidence scores, compare original vs. annotated disease spot bounding boxes, and review their past analysis history.",
        image: "/projects/tomatoguard/demo-detection.jpg",
        imageCaption:
          "User demo showing Anthracnose detection (100% confidence) with Original vs. Annotated spot detection",
      },
      {
        title: "AI Treatment Recommendations & Community Forum",
        summary:
          "Delivers structured disease descriptions, immediate action checklists, and prevention steps directly in the results screen, paired with a MongoDB-backed community forum for sharing diagnostics and advice.",
        image: "/projects/tomatoguard/treatment-ui.jpg",
        imageCaption:
          "Diagnostic breakdown showing confidence scores, spot bounding boxes, and actionable treatment recommendations",
      },
    ],
    tags: [
      "Python",
      "TensorFlow",
      "MobileNetV2",
      "TypeScript",
      "Expo Go",
      "MongoDB",
    ],
    category: "Software & AI",
  },
  {
    id: 4,
    title: "Windows Server & Active Directory Lab",
    date: "2026",
    image: "/projects/windows-lab/ad-users.png",
    status: "Completed",
    description:
      "End-to-end Windows Server domain administration lab covering Active Directory, DHCP, Group Policy, centralized File Services, and RAID storage.",
    highlights: [
      "Deployed a Windows Domain Controller with structured Organizational Units, user/workstation provisioning, and domain authentication.",
      "Configured DHCP scopes and workstation domain joining, enforced security baselines via Group Policy Management, and provisioned File Services with access permissions and RAID redundancy planning.",
    ],
    writeup: [
      {
        title: "Active Directory Domain Services & OUs",
        summary:
          "Deployed a Windows Server Domain Controller, structured Organizational Units (OUs), provisioned domain user and computer accounts, and verified domain authentication.",
        images: [
          {
            src: "/projects/windows-lab/ad-install.jpg",
            caption:
              "Active Directory Domain Services Installation Wizard on Windows Server",
          },
          {
            src: "/projects/windows-lab/ad-users.png",
            caption:
              "Active Directory Users and Computers managing the tupt.com domain",
          },
        ],
      },
      {
        title: "DHCP & Workstation Domain Joining",
        summary:
          "Configured DHCP scopes and lease management, and joined client workstations to the managed domain for centralized network addressing and administration.",
      },
      {
        title: "Group Policy & Centralized File Services",
        summary:
          "Enforced Group Policy security baselines across domain-joined workstations and users, and provisioned centralized File Services with NTFS/share permissions and backup workflows.",
        images: [
          {
            src: "/projects/windows-lab/gpo-case-study.jpg",
            caption:
              "Group Policy hardening: disabling LM hash storage, enforcing password/lockout policies, and restricting removable storage",
          },
          {
            src: "/projects/windows-lab/file-sharing.jpg",
            caption:
              "Provisioning SMB shared folders with NTFS permissions, 1GB quota templates, and file screening",
          },
        ],
      },
      {
        title: "RAID Storage & Multi-OS Lab Deployments",
        summary:
          "Documented RAID disk redundancy, capacity planning, and recovery procedures alongside Windows and Linux OS installations across virtualized environments — all recorded as video walkthroughs on the linked lab portal.",
      },
    ],
    tags: [
      "Windows Server",
      "Active Directory",
      "DHCP",
      "Group Policy",
      "File Services",
      "RAID",
    ],
    category: "Systems & Infrastructure",
    demoUrl: "https://flintaxlceletaria.wixstudio.com/operatingsystem",
    demoLabel: "Watch Video Demos",
  },
  {
    id: 5,
    title: "Linux Hardening & Network Traffic Analysis Labs",
    date: "2026",
    image: "/projects/linux-hardening/01-lynis-warnings.png",
    status: "Completed",
    description:
      "Defensive blue-team and database security labs covering Lynis Linux hardening, Wireshark packet analysis, incident triage, and MySQL assessment.",
    highlights: [
      "Audited and hardened Linux hosts using Lynis recommendations and documented post-incident system information gathering workflows.",
      "Captured and compared cleartext Telnet vs. encrypted SSH sessions in Wireshark and assessed MySQL authentication and configuration weaknesses in a controlled lab.",
    ],
    writeup: [
      {
        title: "Baseline Lynis Security Audit",
        summary:
          "Ran a baseline Lynis system audit on the Linux host, uncovering 2 security warnings — vulnerable packages (PKGS-7392) and an empty iptables ruleset (FIRE-4512) — along with 59 hardening suggestions.",
        command: "sudo ./lynis audit system",
        image: "/projects/linux-hardening/01-lynis-warnings.png",
        imageCaption:
          "Initial Lynis scan flagging PKGS-7392 (vulnerable packages) and FIRE-4512 (empty iptables ruleset)",
      },
      {
        title: "Firewall Activation & Package Patching",
        summary:
          "Resolved FIRE-4512 by enabling UFW (Uncomplicated Firewall) on system startup to populate active host firewall rules, and addressed PKGS-7392 by updating vulnerable system packages.",
        command:
          "sudo ufw status\nsudo ufw enable\nsudo apt update && sudo apt upgrade -y",
        image: "/projects/linux-hardening/02-ufw-enable.png",
        imageCaption:
          "Enabling UFW host firewall on startup to remediate FIRE-4512",
      },
      {
        title: "Post-Hardening Verification (0 Warnings)",
        summary:
          "Re-ran the Lynis audit to confirm remediation — eliminating all warnings (\"Great, no warnings\") and reducing open hardening suggestions from 59 down to 51.",
        image: "/projects/linux-hardening/03-lynis-clean.png",
        imageCaption:
          "Follow-up Lynis audit confirming 0 warnings and reduced suggestions (59 -> 51)",
      },
      {
        title: "Traffic Analysis, Incident Triage & Database Security",
        summary:
          "Complemented Linux host hardening with Wireshark captures comparing cleartext Telnet vs. encrypted SSH sessions, post-incident system information gathering workflows, and controlled MySQL authentication assessments.",
      },
    ],
    tags: ["Linux", "Lynis", "UFW", "Wireshark", "Incident Response", "MySQL"],
    category: "Cybersecurity",
  },
  {
    id: 6,
    title: "LAKBAY — Offline AI Travel Companion",
    date: "Oct 2026",
    image:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&q=80",
    status: "Completed",
    description:
      "Privacy-preserving, on-device AI travel companion built and pitched at AppBuildersPH Hackathon 2026 for connectivity-independent ASEAN travel.",
    highlights: [
      "Built and pitched at AppBuildersPH Hackathon 2026 (SM Makati) for ASEAN travelers needing reliable guidance without internet access.",
      "Leveraged privacy-preserving, on-device local AI processing to deliver connectivity-independent travel assistance.",
    ],
    tags: ["On-Device AI", "Mobile App", "Offline-First", "Hackathon"],
    category: "Software & AI",
  },
];
