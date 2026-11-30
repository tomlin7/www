export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  tech: string[];
  description: string;
  github?: string;
  href: string;
}

export interface RoleItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  href: string;
}

export interface SkeletonContent {
  author: {
    name: string;
    handle: string;
    title: string;
    subtitle: string;
    university: string;
    degree: string;
    period: string;
    status: string;
    shortBio: string;
    location: string;
  };
  currentRole: RoleItem;
  previousRoles: RoleItem[];
  featuredProjects: ProjectItem[];
  skills: {
    languages: string[];
    systems: string[];
    webAndDesktop: string[];
  };
  socials: Array<{ label: string; href: string; handle: string }>;
  navLinks: Array<{ label: string; href: string }>;
}

export const SKELETON_CONTENT: SkeletonContent = {
  author: {
    name: "Dheeraj",
    handle: "tomlin7",
    title: "Systems & Software Engineer",
    subtitle: "Distributed systems, kernels, and developer tooling",
    university: "Birla Institute of Technology, Mesra",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2023 – 2027",
    status: "Building Hiroshi OS & biscuit",
    shortBio:
      "Undergrad at BIT Mesra focused on distributed consensus, operating systems, and developer ergonomics. SDE intern at Valura.Ai.",
    location: "Bengaluru / Ranchi, India",
  },
  currentRole: {
    role: "SDE Intern, CTO's Office",
    company: "Valura.Ai",
    period: "Aug 2026 – Present",
    location: "Bengaluru",
    description:
      "Building internal AI gateway infrastructure, typed replay feeds, and test scaffolding for payment ledger workflows.",
    href: "/resume#professional-experience",
  },
  previousRoles: [
    {
      role: "Research Intern",
      company: "NIT Calicut",
      period: "May 2025 – Jul 2025",
      location: "Calicut",
      description:
        "Implemented spatial/temporal CNN-Transformer hybrids in PyTorch for raw EEG signal classification.",
      href: "/resume#research-experience",
    },
    {
      role: "SDE Intern",
      company: "OZI",
      period: "Nov 2024 – Feb 2025",
      location: "Gurgaon",
      description:
        "Built catalog, search, and deep-link APIs; tuned PostgreSQL indexing and caching.",
      href: "/resume#professional-experience",
    },
  ],
  featuredProjects: [
    {
      slug: "hiroshi-os",
      title: "Hiroshi OS",
      subtitle: "Durable AI execution engine",
      tech: ["Rust", "SQLite", "GPUIX"],
      description:
        "Durable AI execution engine with typed replay feeds, SQLite persistence, and process crash recovery.",
      github: "https://github.com/hiroshi-os/Hiroshi",
      href: "/projects/hiroshi-os",
    },
    {
      slug: "biscuit",
      title: "Biscuit",
      subtitle: "Extensible code editor",
      tech: ["Python", "Tree-sitter", "pytest"],
      description:
        "Lightweight, hackable code editor built with Tree-sitter AST navigation and plugin architecture.",
      github: "https://github.com/biscuit-editor/biscuit",
      href: "/projects/biscuit",
    },
    {
      slug: "quorumkv",
      title: "quorumkv",
      subtitle: "Raft consensus key-value store",
      tech: ["Go", "Raft", "WAL", "Porcupine"],
      description:
        "Consensus engine with quorum-confirmed ReadIndex reads; verified with Porcupine linearizability checker.",
      github: "https://github.com/hiroshi-os/quorumkv",
      href: "/projects",
    },
    {
      slug: "lsmstore",
      title: "lsmstore",
      subtitle: "LSM storage engine",
      tech: ["Go", "SSTable", "Compaction"],
      description:
        "Single-node storage engine with write-ahead log, MemTable skip-lists, bloom filters, and leveled compaction.",
      github: "https://github.com/hiroshi-os/lsmstore",
      href: "/projects",
    },
  ],
  skills: {
    languages: ["Rust", "Go", "C/C++", "Python", "TypeScript", "SQL"],
    systems: ["Raft Consensus", "LSM Trees", "WAL", "Linux / POSIX", "Docker", "PostgreSQL"],
    webAndDesktop: ["Next.js", "React", "GPUIX", "Tailwind CSS", "Web Audio API", "WebSockets"],
  },
  socials: [
    { label: "GitHub", href: "https://github.com/tomlin7", handle: "@tomlin7" },
    { label: "LinkedIn", href: "https://linkedin.com/in/initdhee", handle: "/in/initdhee" },
    { label: "X / Twitter", href: "https://x.com/tomfricks", handle: "@tomfricks" },
    { label: "Email", href: "mailto:hello@tomlin7.com", handle: "hello@tomlin7.com" },
  ],
  navLinks: [
    { label: "Projects", href: "/projects" },
    { label: "Resume", href: "/resume" },
    { label: "OSS", href: "/oss" },
    { label: "Gallery", href: "/gallery" },
    { label: "Journal", href: "/journal" },
    { label: "Terminal", href: "/terminal" },
  ],
};
