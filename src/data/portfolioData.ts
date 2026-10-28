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
  category: "web" | "game" | "mobile" | "tools";
  featured: boolean;
  year: string;
  summary: string;
  role: string;
  /** Honest status, e.g. "In active development". Empty = not shown. */
  status?: string;
  impact: ProjectImpact[];
  stack: string[];
  architectureDiagram?: string;
  problem?: string;
  solution?: string;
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

export interface TechnicalSkillGroup {
  category: string;
  description: string;
  items: {
    name: string;
    level: "Advanced" | "Production" | "Core";
    note: string;
  }[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Reza Irawan Alamsyah",
    shortName: "rezz",
    title: "Developer & Founder",
    descriptor:
      "I like building apps, games, and tools — from my own programming language to AI that runs offline on a phone",
    availability: "Open to project collaboration",
    statusBadge: "OPEN TO COLLABORATION",
    timezone: "Asia/Jakarta (WIB)",
    location: "Banten, Indonesia",
    email: "rezzstck@gmail.com",
    telegramHandle: "@gracxq",
    telegram: "https://t.me/gracxq",
    github: "https://github.com/rezzylrn",
    website: "https://rln.web.id",
    metrics: [
      { label: "Years coding", value: "4+" },
      { label: "Projects shown", value: "11" },
      { label: "Languages used", value: "7" },
      { label: "Studio", value: "RakyatId" },
    ],
    manifesto:
      "A pharmaceutical chemistry vocational school student who spends more time coding than working in a lab. I build games with Godot, tools with Node.js, Python, and Go, and even my own programming language. Right now I'm focused on offline AI on Android and a server management panel. Founder of DarkSecretNetwork (IT services) and the RakyatId game studio.",
  },

  skills: [
    {
      category: "Languages & Tools",
      description:
        "Programming languages I use day to day for personal projects.",
      items: [
        { name: "JavaScript / TypeScript", level: "Advanced", note: "Node.js, Express.js, Discord bots, REST backends" },
        { name: "Python", level: "Production", note: "Automation, scraping, server scripts, daily tooling" },
        { name: "Go", level: "Production", note: "gapk compiler, GarudaPanel backend" },
        { name: "C / C++", level: "Production", note: "Native Android optimization, low-level programming" },
        { name: "PAWN", level: "Advanced", note: "SA-MP / open.mp game server scripting" },
        { name: "GDScript", level: "Production", note: "2D & 3D games with Godot 4" },
      ],
    },
    {
      category: "Game & Mobile",
      description:
        "Building games and mobile apps, from prototype to APK.",
      items: [
        { name: "Godot 4", level: "Advanced", note: "3D horror games, 2D fighting, 3D experiments" },
        { name: "Android Native", level: "Production", note: "Manual APK builds (aapt2, d8, apksigner), ML Kit" },
        { name: "Flutter & Kotlin Compose", level: "Core", note: "gapk compiler output targets" },
        { name: "On-device AI", level: "Core", note: "sherpa-onnx TTS, GGUF models via llama.cpp" },
      ],
    },
    {
      category: "Web & Backend",
      description: "Simple backends that work well and are cheap to host.",
      items: [
        { name: "Express.js", level: "Advanced", note: "REST APIs, online store, learning portal backend" },
        { name: "Next.js & React", level: "Production", note: "Portfolio website, learning portal, gapk site" },
        { name: "SQLite / better-sqlite3", level: "Production", note: "Local database for small to medium apps" },
        { name: "Linux & Deployment", level: "Advanced", note: "Server management, scripting, Vercel deploys" },
        { name: "PHP & HTMX", level: "Core", note: "Server-rendered GarudaPanel frontend" },
      ],
    },
  ] as TechnicalSkillGroup[],

  experience: [
    {
      period: "2025 - Present",
      role: "Independent Developer",
      organization: "gapk · Rlnova · GarudaPanel",
      type: "Personal projects",
      location: "Indonesia",
      description:
        "The main projects I build on my own: a programming language, offline AI, and a server management panel.",
      accomplishments: [
        "gapk v0.3.0 — a declarative Go-like language, public repo (MIT), live site",
        "Rlnova — an offline AI app for Android (TTS + GGUF model)",
        "GarudaPanel — a server management panel: Go backend, PHP frontend",
      ],
      technologies: ["Go", "Kotlin", "PHP", "Next.js", "llama.cpp"],
    },
    {
      period: "2024 - Present",
      role: "Founder",
      organization: "DarkSecretNetwork",
      type: "IT services",
      location: "Indonesia",
      description:
        "I founded DarkSecretNetwork, a small IT services outfit: building websites, tools, and Discord bots for people who need them.",
      accomplishments: [
        "Built and run the DarkSecretNetwork Store",
        "Discord bot for collecting update suggestions (DarkSecretAsistent#1491)",
        "Take requests for tools and Discord bots",
      ],
      technologies: ["Node.js", "Express.js", "Discord.js", "SQLite"],
    },
    {
      period: "2023 - Present",
      role: "Game Developer",
      organization: "RakyatId",
      type: "Game studio",
      location: "Indonesia",
      description:
        "My own small game studio, focused on Android games with Godot 4: 3D horror games, 2D fighting, and other experiments.",
      accomplishments: [
        "SEPI / PULANG — a first-person 3D horror game for Android",
        "Teror Malam — a Slender-style 3D horror game",
        "Konoha Fighter — a 2D fighting game",
        "Fixed SA-MP Mobile Launcher downloads: foreground service + resume (Build v29)",
      ],
      technologies: ["Godot 4", "GDScript", "Android", "C++"],
    },
    {
      period: "2023 - Present",
      role: "Vocational School Student",
      organization: "SMK Islam Bintang Cendekia",
      type: "School",
      location: "Banten, Indonesia",
      description:
        "Grade 11, pharmaceutical chemistry. Outside school hours, self-taught programming and personal projects.",
      accomplishments: [
        "Self-taught programming since middle school",
        "Built my own programming language (gapk)",
        "Combined school subjects with programming through SmartMedika and Anatomi Explode",
      ],
      technologies: ["JavaScript", "Python", "Go", "C", "C++", "PAWN"],
    },
  ] as Experience[],
};
