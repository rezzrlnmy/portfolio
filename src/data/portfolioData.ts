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
  /** Status jujur, mis. "Aktif dikembangkan". Kosong = tidak ditampilkan. */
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
    name: "Reja Irawan Alam Syah",
    shortName: "rezz",
    title: "Developer & Founder",
    descriptor:
      "Suka bikin aplikasi, game, dan tools — dari bahasa pemrograman sendiri sampai AI yang jalan offline di HP",
    availability: "Terbuka buat kolaborasi project",
    statusBadge: "TERBUKA UNTUK KOLABORASI",
    timezone: "Asia/Jakarta (WIB)",
    location: "Banten, Indonesia",
    email: "rezzstck@gmail.com",
    telegramHandle: "@gracxq",
    telegram: "https://t.me/gracxq",
    github: "https://github.com/rezzylrn",
    website: "https://rln.web.id",
    metrics: [
      { label: "Tahun ngoding", value: "4+" },
      { label: "Project ditampilkan", value: "11" },
      { label: "Bahasa dipakai", value: "7" },
      { label: "Studio", value: "RakyatId" },
    ],
    manifesto:
      "Siswa SMK kimia farmasi yang lebih banyak ngoding daripada ngoperasiin lab. Bikin game dengan Godot, tools dengan Node.js, Python, dan Go, sampai bikin bahasa pemrograman sendiri. Sekarang lagi fokus ke AI offline di Android dan panel manajemen server. Founder DarkSecretNetwork (jasa IT) dan studio game RakyatId.",
  },

  skills: [
    {
      category: "Bahasa & Tools",
      description:
        "Bahasa pemrograman yang dipakai sehari-hari untuk project pribadi.",
      items: [
        { name: "JavaScript / TypeScript", level: "Advanced", note: "Node.js, Express.js, bot Discord, backend REST" },
        { name: "Python", level: "Production", note: "Otomasi, scraping, script server, tooling harian" },
        { name: "Go", level: "Production", note: "Compiler gapk, backend GarudaPanel" },
        { name: "C / C++", level: "Production", note: "Optimasi native Android, low-level programming" },
        { name: "PAWN", level: "Advanced", note: "Scripting game server SA-MP / open.mp" },
        { name: "GDScript", level: "Production", note: "Game 2D & 3D dengan Godot 4" },
      ],
    },
    {
      category: "Game & Mobile",
      description:
        "Bikin game dan aplikasi mobile, dari prototipe sampai jadi APK.",
      items: [
        { name: "Godot 4", level: "Advanced", note: "Game horror 3D, fighting 2D, eksperimen 3D" },
        { name: "Android Native", level: "Production", note: "Build APK manual (aapt2, d8, apksigner), ML Kit" },
        { name: "Flutter & Kotlin Compose", level: "Core", note: "Target output compiler gapk" },
        { name: "On-device AI", level: "Core", note: "TTS sherpa-onnx, model GGUF via llama.cpp" },
      ],
    },
    {
      category: "Web & Backend",
      description: "Backend sederhana yang jalan dengan baik dan murah di-hosting.",
      items: [
        { name: "Express.js", level: "Advanced", note: "REST API, toko online, backend portal belajar" },
        { name: "Next.js & React", level: "Production", note: "Website portfolio, portal belajar, situs gapk" },
        { name: "SQLite / better-sqlite3", level: "Production", note: "Database lokal untuk app kecil-menengah" },
        { name: "Linux & Deployment", level: "Advanced", note: "Server management, scripting, deploy Vercel" },
        { name: "PHP & HTMX", level: "Core", note: "Frontend server-rendered GarudaPanel" },
      ],
    },
  ] as TechnicalSkillGroup[],

  experience: [
    {
      period: "2025 - Sekarang",
      role: "Independent Developer",
      organization: "gapk · Rlnova · GarudaPanel",
      type: "Project pribadi",
      location: "Indonesia",
      description:
        "Project-project utama yang dikerjakan sendiri: bahasa pemrograman, AI offline, dan panel manajemen server.",
      accomplishments: [
        "gapk v0.3.0 — bahasa deklaratif ala-Go, repo publik (MIT), situs live",
        "Rlnova — aplikasi AI offline untuk Android (TTS + model GGUF)",
        "GarudaPanel — panel manajemen server: backend Go, frontend PHP",
      ],
      technologies: ["Go", "Kotlin", "PHP", "Next.js", "llama.cpp"],
    },
    {
      period: "2024 - Sekarang",
      role: "Founder",
      organization: "DarkSecretNetwork",
      type: "Jasa IT",
      location: "Indonesia",
      description:
        "Mendirikan DarkSecretNetwork, jasa IT kecil-kecilan: bikinin website, tools, dan bot Discord buat yang butuh.",
      accomplishments: [
        "Bikin dan jalankan DarkSecretNetwork Store (tokonya)",
        "Bot Discord penampung saran update (DarkSecretAsistent#1491)",
        "Terima request bikin tools dan bot Discord",
      ],
      technologies: ["Node.js", "Express.js", "Discord.js", "SQLite"],
    },
    {
      period: "2023 - Sekarang",
      role: "Game Developer",
      organization: "RakyatId",
      type: "Studio game",
      location: "Indonesia",
      description:
        "Studio game kecil milik sendiri, fokus bikin game Android dengan Godot 4: game horror 3D, fighting 2D, dan eksperimen lainnya.",
      accomplishments: [
        "SEPI / PULANG — horror 3D first-person untuk Android",
        "Teror Malam — game horror 3D ala Slender",
        "Konoha Fighter — game fighting 2D",
        "Fix download SA-MP Mobile Launcher: foreground service + resume (Build v29)",
      ],
      technologies: ["Godot 4", "GDScript", "Android", "C++"],
    },
    {
      period: "2023 - Sekarang",
      role: "Siswa SMK",
      organization: "SMK Islam Bintang Cendekia",
      type: "Sekolah",
      location: "Banten, Indonesia",
      description:
        "Kelas 11, jurusan kimia farmasi. Di luar jam sekolah, self-taught belajar programming dan bikin project sendiri.",
      accomplishments: [
        "Belajar programming otodidak sejak SMP",
        "Bikin bahasa pemrograman sendiri (gapk)",
        "Gabungkan ilmu sekolah dengan programming lewat SmartMedika dan Anatomi Explode",
      ],
      technologies: ["JavaScript", "Python", "Go", "C", "C++", "PAWN"],
    },
  ] as Experience[],
};
