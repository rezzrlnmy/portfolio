export interface ProjectImpact {
  label: string;
  value: string;
}

export interface ProjectLinks {
  github?: string;
  demo?: string;
  spec?: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: "ai" | "distributed" | "infra";
  featured: boolean;
  year: string;
  summary: string;
  role: string;
  impact: ProjectImpact[];
  stack: string[];
  architectureDiagram?: string;
  problem: string;
  solution: string;
  highlights: string[];
  links: ProjectLinks;
}

export interface Experience {
  period: string;
  role: string;
  organization: string;
  type: string;
  location: string;
  description: string;
  accomplishments: string[];
  technologies: string[];
}

export interface Philosophy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  axiom: string;
}

export interface TechnicalSkillGroup {
  category: string;
  description: string;
  items: {
    name: string;
    level: "Advanced" | "Production" | "Core";
    note: string;
  }[];
}

export interface TechnicalNote {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  keyTakeaway: string;
  content: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Gracious",
    title: "Backend & AI Systems Engineer",
    descriptor: "Specializing in Event-Driven Runtimes, Memory Primitives & AI-Accelerated Synthesis",
    availability: "Available for Strategic Backend Buildouts & AI Engagements",
    statusBadge: "ACTIVE / ACCEPTING SELECT ENGAGEMENTS",
    timezone: "UTC+7 (Seamless Global Remote Overlap)",
    location: "Remote Global",
    email: "rezzstck@gmail.com",
    telegramHandle: "@gracxq",
    telegram: "https://t.me/gracxq",
    github: "https://github.com/rezzylrn",
    metrics: [
      { label: "State Synchronization Tick", value: "< 18ms" },
      { label: "Concurrent Edge Sessions", value: "5,000+" },
      { label: "Memory Footprint Idle", value: "< 45MB" },
      { label: "AI Synthesis Velocity", value: "10x Iteration" },
    ],
    manifesto:
      "I bridge low-level event-driven state synchronizers with modern AI-accelerated systems engineering. Deep mechanical intuition for memory, sockets, and concurrent state coupled with rapid generative workflows delivers robust, high-performance software at exceptional velocity.",
  },

  skills: [
    {
      category: "Systems & Event-Driven Backend",
      description: "Rooted in high-concurrency game server engines, low-level memory allocation, and deterministic state loops.",
      items: [
        { name: "Pawn / C-like Runtimes", level: "Advanced", note: "Socket synchronization, memory arrays, event callbacks, tick governors" },
        { name: "Python & AsyncIO", level: "Production", note: "FastAPI, daemon services, background workers, Redis task queues" },
        { name: "WebSockets & Raw TCP", level: "Advanced", note: "State broadcast, zero-copy packet demuxing, heartbeat keep-alive" },
        { name: "Redis & In-Memory State", level: "Production", note: "Pub/Sub channels, session tracking, atomic locks, rate limiting" },
      ],
    },
    {
      category: "AI Synthesis & Agentic Workflows",
      description: "Mastery over generative development loops, prompt orchestration, and autonomous agent systems.",
      items: [
        { name: "AI-Augmented Architecture", level: "Advanced", note: "Rapid specification-to-code pipelines, AI pair programming, dynamic refactoring" },
        { name: "Agentic Runtimes & TUI", level: "Production", note: "Telegram Mini Apps, terminal agents, context management, tool calling" },
        { name: "Prompt & Context Engineering", level: "Advanced", note: "Deterministic schemas, few-shot conditioning, structured JSON enforcement" },
        { name: "Local Inference & Tool Calling", level: "Production", note: "Ollama, vLLM, vision analysis, OCR extraction integration" },
      ],
    },
    {
      category: "Persistence, Security & Transport",
      description: "Protecting network ingress and maintaining predictable data models under concurrency.",
      items: [
        { name: "Cryptographic Auth Protocols", level: "Advanced", note: "Dual HMAC-SHA256 & Ed25519 signature validation, replay attack mitigation" },
        { name: "PostgreSQL & SQLite", level: "Production", note: "Relational modeling, indexing strategies, atomic ACID transactions" },
        { name: "Linux Server Daemon Ops", level: "Advanced", note: "systemd unit files, process supervisors, shell automation, log rotation" },
        { name: "Docker & Containerization", level: "Production", note: "Multi-stage builds, minimal alpine footprints, networking bridges" },
      ],
    },
  ] as TechnicalSkillGroup[],

  philosophies: [
    {
      id: "mechanical-intuition",
      index: "AXIOM 01",
      title: "State Discipline Over Bloat",
      subtitle: "Know exactly where every byte lives in memory and over the wire.",
      description:
        "Building low-level game backends in Pawn teaches you one unshakeable truth: if you don't respect memory allocations and packet cycles, your server will lag and crash under load. We bring that exact same low-level rigor to modern web and AI backends.",
      axiom: "Clean state management beats endless layers of framework abstraction.",
    },
    {
      id: "ai-augmented-velocity",
      index: "AXIOM 02",
      title: "AI Synthesis with Architectural Taste",
      subtitle: "Leverage AI for 10x iteration speed without sacrificing code quality.",
      description:
        "Vibe coding without engineering fundamentals produces fragile toys. But combining deep systems intuition with relentless AI acceleration produces hardened, production-ready architectures in hours instead of months.",
      axiom: "The fastest engineer is the one who directs intelligent agents with architectural discipline.",
    },
    {
      id: "deterministic-security",
      index: "AXIOM 03",
      title: "Zero-Trust Ingress Verification",
      subtitle: "Every packet and token must prove its cryptographic integrity.",
      description:
        "Whether verifying Telegram Mini App authentication hashes or socket payload headers, security cannot be an afterthought. Dual HMAC-SHA256 and Ed25519 signatures guarantee every incoming message is legitimate before touching your business logic.",
      axiom: "Validate at the border; execute with confidence.",
    },
  ] as Philosophy[],

  experience: [
    {
      period: "2024 – PRESENT",
      role: "Independent Systems & AI Solutions Engineer",
      organization: "Autonomous Buildouts & Technical Contracts",
      type: "Contract / Independent",
      location: "Remote Global",
      description:
        "Architecting specialized backend services, real-time socket daemons, and AI-powered client interfaces for private clients and autonomous systems.",
      accomplishments: [
        "Built Hermes Telegram Agentic Mini App featuring local vision/OCR, agent background spawning, and Ed25519 auth.",
        "Engineered real-time state synchronization backends with deterministic tick-rate governors.",
        "Deployed containerized micro-daemons with sub-50ms response latency on Linux production hosts.",
      ],
      technologies: ["Python", "Pawn", "WebSockets", "Redis", "Docker", "Linux", "Next.js"],
    },
    {
      period: "2023 – 2024",
      role: "Backend & Game Server Systems Developer",
      organization: "High-Concurrency Multiplayer Systems",
      type: "Contract",
      location: "Remote",
      description:
        "Developed custom game server backends, database persistence adapters, and anti-abuse validation engines in Pawn and C-like environments.",
      accomplishments: [
        "Handled 5,000+ simultaneous player session connections with sub-20ms synchronization latencies.",
        "Optimized memory usage and prevented fragmentation across long-running daemon processes.",
      ],
      technologies: ["Pawn", "MySQL", "Socket Networking", "Linux systemd", "C-like Scripting"],
    },
  ] as Experience[],

  technicalNotes: [
    {
      id: "note-pawn-to-ai",
      title: "What 5,000 Concurrent Socket Sessions Taught Me About Systems Design",
      date: "OCT 2026",
      readTime: "4 min read",
      category: "Systems & Concurrency",
      summary:
        "Why low-level socket programming in Pawn and C-like runtimes is the ultimate training ground for building rock-solid modern backend and AI architectures.",
      keyTakeaway:
        "When every tick is measured in milliseconds, you learn to eliminate unnecessary abstractions and design deterministic memory lifecycles.",
      content: [
        "Game server engineering in Pawn forces you to confront the metal directly: fixed array bounds, event loops, tick rate stability, and zero tolerance for blocking I/O.",
        "When transitioning into modern backend and AI systems, these instincts translate directly into writing non-blocking asynchronous Python services, understanding Redis message streams, and building resilient AI agent pipelines that never lock the main thread.",
      ],
    },
    {
      id: "note-ed25519-auth",
      title: "Hardening Edge Ingress: Dual HMAC-SHA256 and Ed25519 Token Validation",
      date: "SEP 2026",
      readTime: "5 min read",
      category: "Security & Transport",
      summary:
        "Implementing defense-in-depth authentication for Telegram Mini Apps and edge gateways to prevent replay and forgery attacks.",
      keyTakeaway:
        "Always authenticate payload headers cryptographically before performing any deserialization or database lookups.",
      content: [
        "In modern edge architectures and Telegram Mini Apps, naive token validation exposes your server to replay attacks and forged session parameters.",
        "By enforcing a dual verification scheme—HMAC-SHA256 checking against the bot secret alongside Ed25519 asymmetric signature validation—the backend verifies the integrity of both the platform origin and the client payload before executing any state changes.",
      ],
    },
  ] as TechnicalNote[],
};
